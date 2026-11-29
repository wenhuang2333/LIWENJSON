#!/usr/bin/env python3
import argparse
import copy
import hashlib
import json
import math
import os
import platform
import re
import select
import statistics
import subprocess
import sys
import time
from collections import Counter
from pathlib import Path


CODE_DIR = Path(__file__).resolve().parents[1]
ROOT = CODE_DIR.parent
MOONMCP_VERSION = "0.2.2"
COLD_START_PROCESSES = 5
ITERATIONS = 5
STAGES = (
    "extractDeclarationMs",
    "gateMs",
    "authMs",
    "preNextBindingMs",
    "dispatchMs",
    "handlerBindingMs",
    "bodyMs",
    "postNextBindingMs",
)
ALL_STAGES = set(STAGES)
CASES = (
    {
        "name": "normal_authorized",
        "tool": "query_demo",
        "arguments": {"query": "MoonBit", "limit": 10},
        "expectedCode": "allowed",
        "expectedDispatched": True,
        "executedStages": ALL_STAGES,
    },
    {
        "name": "schema_conflict",
        "tool": "query_demo",
        "arguments": {"query": 123, "limit": 10},
        "expectedCode": "E070",
        "expectedDispatched": False,
        "executedStages": {"extractDeclarationMs", "gateMs"},
    },
    {
        "name": "no_arguments",
        "tool": "ping",
        "arguments": {},
        "expectedCode": "allowed",
        "expectedDispatched": True,
        "executedStages": ALL_STAGES,
    },
    {
        "name": "missing_declaration",
        "tool": "unregistered",
        "arguments": {},
        "expectedCode": "E070",
        "expectedDispatched": False,
        "executedStages": {"extractDeclarationMs"},
    },
)
CASE_BY_NAME = {case["name"]: case for case in CASES}


class PilotError(RuntimeError):
    pass


def require(condition, message):
    if not condition:
        raise PilotError(message)


def is_int(value):
    return type(value) is int


def same_id(left, right):
    return type(left) is type(right) and left == right


def message(request_id, method, params=None):
    value = {"jsonrpc": "2.0", "id": request_id, "method": method}
    if params is not None:
        value["params"] = params
    return value


def initialize(request_id):
    return message(
        request_id,
        "initialize",
        {
            "protocolVersion": "2025-06-18",
            "capabilities": {},
            "clientInfo": {"name": "liwenjson-pilot-probe", "version": "1"},
        },
    )


def tool_call(request_id, case):
    return message(
        request_id,
        "tools/call",
        {"name": case["tool"], "arguments": case["arguments"]},
    )


def finite_nonnegative(value, label):
    require(
        type(value) in (int, float) and math.isfinite(value) and value >= 0,
        f"{label} must be finite and nonnegative",
    )


def rate(numerator, denominator):
    require(is_int(numerator) and is_int(denominator), "rate counts must be integers")
    require(0 <= numerator <= denominator, "rate numerator must be within denominator")
    return {
        "numerator": numerator,
        "denominator": denominator,
        "value": None if denominator == 0 else numerator / denominator,
    }


def latency(values):
    require(values, "latency summary needs at least one value")
    for value in values:
        finite_nonnegative(value, "latency")
    ordered = sorted(values)
    return {
        "samples": len(ordered),
        "min": ordered[0],
        "median": statistics.median(ordered),
        "mean": statistics.fmean(ordered),
        "max": ordered[-1],
    }


def empty_latency():
    return {
        "samples": 0,
        "min": None,
        "median": None,
        "mean": None,
        "max": None,
    }


def latency_report(samples):
    result = {}
    for stage in STAGES:
        values = [sample["timingsMs"][stage] for sample in samples if sample["timingsMs"][stage] is not None]
        result[stage] = latency(values) if values else empty_latency()
    result["clientE2EMs"] = latency([sample["e2eMs"] for sample in samples]) if samples else empty_latency()
    return result


def unique_correctness_counts(samples, include_case):
    counts = Counter(
        (
            sample["case"] if include_case else None,
            sample["code"],
            sample["dispatchedThisCall"],
        )
        for sample in samples
        if sample["correct"]
    )
    result = []
    for (case_name, code, dispatched), count in sorted(counts.items(), key=lambda item: repr(item[0])):
        value = {"code": code, "dispatchedThisCall": dispatched, "count": count}
        if include_case:
            value = {"case": case_name, **value}
        result.append(value)
    return result


def summarize(samples, include_case):
    executed = len(samples)
    gate_executed = sum(sample["timingsMs"]["gateMs"] is not None for sample in samples)
    auth_executed = sum(sample["timingsMs"]["authMs"] is not None for sample in samples)
    dispatch_executed = sum(sample["timingsMs"]["dispatchMs"] is not None for sample in samples)
    handler_executed = sum(sample["timingsMs"]["handlerBindingMs"] is not None for sample in samples)
    body_executed = sum(sample["timingsMs"]["bodyMs"] is not None for sample in samples)
    dispatched = sum(sample["dispatchedThisCall"] for sample in samples)
    errors = sum(sample["code"] != "allowed" for sample in samples)
    correct = sum(sample["correct"] for sample in samples)
    refusals = sum(sample["code"] != "allowed" and sample["autoRetry"] is False for sample in samples)
    binding_failures = sum(sample["bindingFailures"] for sample in samples)
    return {
        "samples": executed,
        "executed": executed,
        "rawLength": executed,
        "correct": correct,
        "rates": {
            "correctness": rate(correct, executed),
            "error": rate(errors, executed),
            "failure": rate(executed - correct, executed),
            "gateAcceptance": rate(sum(sample["code"] == "allowed" for sample in samples), gate_executed),
            "authorizationAcceptance": rate(
                sum(sample["code"] == "allowed" and sample["timingsMs"]["authMs"] is not None for sample in samples),
                auth_executed,
            ),
            "dispatch": rate(dispatched, dispatch_executed),
            "handlerBinding": rate(
                sum(sample["dispatchedThisCall"] and sample["timingsMs"]["handlerBindingMs"] is not None for sample in samples),
                handler_executed,
            ),
            "bodyExecution": rate(body_executed, dispatch_executed),
            "refusal": rate(refusals, errors),
            "bindingFailure": rate(binding_failures, executed),
            "retrySuccess": rate(0, 0),
        },
        "latencyMs": latency_report(samples),
        "uniqueCorrectnessCounts": unique_correctness_counts(samples, include_case),
    }


class StdioClient:
    def __init__(self, binary):
        self.process = subprocess.Popen(
            [str(binary), "--stdio"],
            cwd=CODE_DIR,
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            bufsize=0,
        )
        self.buffer = b""
        self.notifications = []
        self.closed = False

    def __enter__(self):
        return self

    def __exit__(self, exc_type, _exc, _traceback):
        if exc_type is not None:
            self.kill()
        else:
            self.close()

    def _readline(self, timeout=15.0):
        deadline = time.monotonic() + timeout
        while b"\n" not in self.buffer:
            remaining = deadline - time.monotonic()
            require(remaining > 0, "timed out waiting for moonmcp stdio reply")
            readable, _, _ = select.select([self.process.stdout], [], [], remaining)
            require(readable, "timed out waiting for moonmcp stdio reply")
            chunk = os.read(self.process.stdout.fileno(), 65536)
            if not chunk:
                stderr = self.process.stderr.read().decode("utf-8", "replace")
                raise PilotError(f"moonmcp closed stdout before replying (exit={self.process.poll()}): {stderr}")
            self.buffer += chunk
        line, self.buffer = self.buffer.split(b"\n", 1)
        require(line.strip(), "moonmcp emitted a blank protocol line")
        try:
            value = json.loads(line)
        except json.JSONDecodeError as error:
            raise PilotError(f"moonmcp emitted invalid JSON: {error}: {line!r}") from error
        require(isinstance(value, dict), "moonmcp protocol line must be an object")
        require(value.get("jsonrpc") == "2.0", "moonmcp reply is not JSON-RPC 2.0")
        return value

    def _matching_reply(self, request_id):
        while True:
            value = self._readline()
            if "id" not in value:
                require("method" in value, "idless moonmcp line is not a notification")
                self.notifications.append(value)
                continue
            require(same_id(value["id"], request_id), f"JSON-RPC id mismatch: expected {request_id!r}, got {value['id']!r}")
            return value

    def request(self, request):
        payload = json.dumps(request, sort_keys=True, separators=(",", ":")).encode("utf-8") + b"\n"
        started = time.perf_counter_ns()
        try:
            self.process.stdin.write(payload)
            self.process.stdin.flush()
        except BrokenPipeError as error:
            raise PilotError("moonmcp stdin closed before the request was written") from error
        reply = self._matching_reply(request["id"])
        finished = time.perf_counter_ns()
        return reply, finished - started

    def notify(self, notification):
        payload = json.dumps(notification, sort_keys=True, separators=(",", ":")).encode("utf-8") + b"\n"
        try:
            self.process.stdin.write(payload)
            self.process.stdin.flush()
        except BrokenPipeError as error:
            raise PilotError("moonmcp stdin closed before the notification was written") from error

    def close(self):
        if self.closed:
            return
        self.closed = True
        try:
            self.process.stdin.close()
        except BrokenPipeError:
            pass
        try:
            returncode = self.process.wait(timeout=10)
        except subprocess.TimeoutExpired as error:
            self.kill()
            raise PilotError("moonmcp did not exit after stdin closed") from error
        stdout = self.process.stdout.read()
        stderr = self.process.stderr.read().decode("utf-8", "replace")
        require(returncode == 0, f"moonmcp stdio exited {returncode}: {stderr}")
        require(not stderr, f"moonmcp wrote non-protocol stderr: {stderr}")
        require(not stdout.strip(), f"moonmcp wrote unexpected trailing stdout: {stdout!r}")
        self.process.stdout.close()
        self.process.stderr.close()

    def kill(self):
        if self.closed:
            return
        self.closed = True
        if self.process.poll() is None:
            self.process.kill()
        self.process.wait(timeout=10)
        for stream in (self.process.stdin, self.process.stdout, self.process.stderr):
            stream.close()


def validate_initialize(request, reply, engine_version):
    require(same_id(reply.get("id"), request["id"]), "initialize reply id mismatch")
    require("result" in reply and "error" not in reply, "initialize returned an error")
    result = reply["result"]
    require(result["protocolVersion"] == "2025-06-18", "unexpected negotiated protocol version")
    require(result["serverInfo"]["name"] == "liwenjson-moonmcp-pilot", "unexpected server name")
    require(result["serverInfo"]["version"] == engine_version, "server engine version mismatch")


def validate_tools(request, reply):
    require(same_id(reply.get("id"), request["id"]), "tools/list reply id mismatch")
    require("result" in reply and "error" not in reply, "tools/list returned an error")
    names = [tool["name"] for tool in reply["result"]["tools"]]
    require(names == ["query_demo", "ping"], f"unexpected tool list: {names}")
    return names


def validate_timings(timings, executed_stages, label):
    require(isinstance(timings, dict) and set(timings) == set(STAGES), f"{label}: timing keys are incomplete")
    for stage in STAGES:
        value = timings[stage]
        if stage in executed_stages:
            require(value is not None, f"{label}: executed stage {stage} is null")
            finite_nonnegative(value, f"{label}:{stage}")
        else:
            require(value is None, f"{label}: unexecuted stage {stage} is not null")


def evidence_from_reply(reply, case_name, label):
    case = CASE_BY_NAME[case_name]
    require("result" in reply or "error" in reply, f"{label}: reply has neither result nor error")
    require(not ("result" in reply and "error" in reply), f"{label}: reply has both result and error")
    if "result" in reply:
        result = reply["result"]
        require(isinstance(result, dict), f"{label}: result is not an object")
        require(result.get("isError") is not True, f"{label}: unexpected tool error: {result}")
        evidence = result.get("structuredContent")
        code = "allowed"
        auto_retry = None
    else:
        error = reply["error"]
        require(isinstance(error, dict), f"{label}: error is not an object")
        evidence = error.get("data")
        require(isinstance(evidence, dict), f"{label}: error.data is not an object")
        code = evidence.get("code")
        auto_retry = evidence.get("autoRetry")
        require(isinstance(code, str) and code, f"{label}: refusal code is missing")
        require(auto_retry is False, f"{label}: moonmcp refusal must not claim retry support")
    require(isinstance(evidence, dict), f"{label}: evidence is not an object")
    require(evidence.get("evidenceScope") == "canonicalized-object", f"{label}: wrong evidence scope")
    require(type(evidence.get("dispatchedThisCall")) is bool, f"{label}: dispatchedThisCall is not boolean")
    require(is_int(evidence.get("bodyCount")) and evidence["bodyCount"] >= 0, f"{label}: invalid bodyCount")
    require(is_int(evidence.get("bindingFailures")) and evidence["bindingFailures"] >= 0, f"{label}: invalid bindingFailures")
    timings = evidence.get("timingsMs")
    validate_timings(timings, case["executedStages"], label)
    return evidence, code, auto_retry


def make_sample(case, iteration, request, reply, e2e_ns, body_before, measured):
    label = f"{case['name']} iteration {iteration}"
    require(same_id(reply.get("id"), request["id"]), f"{label}: reply id mismatch")
    evidence, code, auto_retry = evidence_from_reply(reply, case["name"], label)
    body_after = evidence["bodyCount"]
    dispatched = evidence["dispatchedThisCall"]
    require(body_after >= body_before, f"{label}: body count decreased")
    increment = body_after - body_before
    require(increment in (0, 1), f"{label}: dispatch increment is not 0 or 1")
    require(increment == int(dispatched), f"{label}: dispatchedThisCall differs from cumulative delta")
    require(evidence["bindingFailures"] == 0, f"{label}: binding failure observed")
    finite_nonnegative(e2e_ns, f"{label}: e2eNs")
    correct = code == case["expectedCode"] and dispatched == case["expectedDispatched"] and increment == int(case["expectedDispatched"])
    return {
        "case": case["name"],
        "iteration": iteration,
        "measured": measured,
        "requestId": request["id"],
        "request": request,
        "reply": reply,
        "e2eNs": e2e_ns,
        "e2eMs": e2e_ns / 1_000_000,
        "code": code,
        "autoRetry": auto_retry,
        "bodyCountBefore": body_before,
        "bodyCountAfter": body_after,
        "dispatchIncrement": increment,
        "dispatchedThisCall": dispatched,
        "bindingFailures": evidence["bindingFailures"],
        "timingsMs": evidence["timingsMs"],
        "correct": correct,
    }


def run_cold_starts(binary, engine_version):
    raw = []
    for process_index in range(1, COLD_START_PROCESSES + 1):
        spawn_started = time.perf_counter_ns()
        with StdioClient(binary) as client:
            request = initialize(1)
            reply, initialize_ns = client.request(request)
            spawn_finished = time.perf_counter_ns()
        validate_initialize(request, reply, engine_version)
        raw.append(
            {
                "process": process_index,
                "request": request,
                "reply": reply,
                "spawnToInitializeNs": spawn_finished - spawn_started,
                "spawnToInitializeMs": (spawn_finished - spawn_started) / 1_000_000,
                "initializeE2eNs": initialize_ns,
                "initializeE2eMs": initialize_ns / 1_000_000,
                "correct": True,
            }
        )
    summary = {
        "samples": len(raw),
        "executed": len(raw),
        "rawLength": len(raw),
        "correct": len(raw),
        "rates": {
            "correctness": rate(len(raw), len(raw)),
            "error": rate(0, len(raw)),
            "failure": rate(0, len(raw)),
            "retrySuccess": rate(0, 0),
        },
        "uniqueCorrectnessCounts": [
            {"code": "allowed", "dispatchedThisCall": False, "count": len(raw)}
        ],
    }
    summary["raw"] = raw
    summary["latencyMs"] = {
        "spawnToInitializeMs": latency([sample["spawnToInitializeMs"] for sample in raw]),
        "initializeE2eMs": latency([sample["initializeE2eMs"] for sample in raw]),
    }
    return summary


def run_warm_pilot(binary, engine_version):
    measured = []
    warmup = []
    with StdioClient(binary) as client:
        init_request = initialize(1)
        init_reply, _ = client.request(init_request)
        validate_initialize(init_request, init_reply, engine_version)
        client.notify({"jsonrpc": "2.0", "method": "notifications/initialized"})
        list_request = message(2, "tools/list")
        list_reply, _ = client.request(list_request)
        tools = validate_tools(list_request, list_reply)
        next_id = 3
        body_count = 0
        for case in CASES:
            request = tool_call(next_id, case)
            next_id += 1
            reply, e2e_ns = client.request(request)
            sample = make_sample(case, 0, request, reply, e2e_ns, body_count, measured=False)
            warmup.append(sample)
            body_count = sample["bodyCountAfter"]
        body_after_warmup = body_count
        for iteration in range(1, ITERATIONS + 1):
            for case in CASES:
                request = tool_call(next_id, case)
                next_id += 1
                reply, e2e_ns = client.request(request)
                sample = make_sample(case, iteration, request, reply, e2e_ns, body_count, measured=True)
                measured.append(sample)
                body_count = sample["bodyCountAfter"]
    require(all(sample["correct"] for sample in warmup), "warmup case failed")
    require(all(sample["correct"] for sample in measured), "measured case failed")
    return init_reply["result"]["protocolVersion"], tools, init_request, init_reply, list_request, list_reply, warmup, body_after_warmup, measured


def run_isolated_demo(binary, engine_version):
    completed = subprocess.run(
        [str(binary), "--json"],
        cwd=CODE_DIR,
        text=True,
        capture_output=True,
        timeout=30,
        check=False,
    )
    require(completed.returncode == 0, f"isolated moonmcp demo failed: {completed.returncode}: {completed.stderr}")
    require(not completed.stderr, f"isolated moonmcp demo wrote stderr: {completed.stderr}")
    lines = [line for line in completed.stdout.splitlines() if line.strip()]
    require(lines, "isolated moonmcp demo produced no JSON")
    demo = json.loads(lines[-1])
    require(demo["schema"] == "liwenjson.moonmcp-evidence.v1", "unexpected demo schema")
    require(demo["moonmcp"] == MOONMCP_VERSION, "unexpected demo moonmcp version")
    require(demo["engine"] == engine_version, "unexpected demo engine version")
    require(demo["evidenceScope"] == "canonicalized-object", "unexpected demo evidence scope")
    require(demo["originalTextEvidence"] is False, "demo claims original-text evidence")
    require(demo["providerTerminalEvidence"] is False, "demo claims provider-terminal evidence")
    require(demo["duplicateKeyEvidence"] is False, "demo claims duplicate-key evidence")
    expected = {
        "normal_authorized": ("allowed", 1, 0, 1, 0, True, ALL_STAGES),
        "schema_conflict": ("E070", 0, 1, 0, 0, False, {"extractDeclarationMs", "gateMs"}),
        "host_denied": ("HOST_DENIED", 0, 1, 0, 0, False, {"extractDeclarationMs", "gateMs", "authMs"}),
        "no_arguments": ("allowed", 1, 0, 1, 0, True, ALL_STAGES),
        "missing_declaration": ("E070", 0, 1, 0, 0, False, {"extractDeclarationMs"}),
    }
    require(len(demo["cases"]) == len(expected), "unexpected isolated case count")
    require({case["name"] for case in demo["cases"]} == set(expected), "unexpected isolated case names")
    for case in demo["cases"]:
        code, forwarded, refused, bodies, failures, dispatched, stages = expected[case["name"]]
        actual = (case["code"], case["forwarded"], case["refused"], case["bodies"], case["bindingFailures"])
        require(actual == (code, forwarded, refused, bodies, failures), f"isolated case mismatch: {case['name']}: {actual}")
        require(case["dispatchedThisCall"] is dispatched, f"isolated dispatch mismatch: {case['name']}")
        validate_timings(case["timingsMs"], stages, f"isolated {case['name']}")
    return demo["cases"]


def git_output(*arguments):
    completed = subprocess.run(
        ["git", "-C", str(ROOT), *arguments],
        text=True,
        capture_output=True,
        check=False,
    )
    require(completed.returncode == 0, f"git {' '.join(arguments)} failed: {completed.stderr}")
    return completed.stdout.rstrip("\n")


def command_output(*arguments):
    completed = subprocess.run(arguments, text=True, capture_output=True, check=False)
    require(completed.returncode == 0, f"{' '.join(arguments)} failed: {completed.stderr}")
    return completed.stdout.strip()


def engine_version():
    source = (CODE_DIR / "version.mbt").read_text(encoding="utf-8")
    match = re.search(r'pub const VERSION\s*:\s*String\s*=\s*"([^"]+)"', source)
    require(match is not None, "cannot read engine VERSION from code/version.mbt")
    return match.group(1)


def sysctl(name):
    if platform.system() != "Darwin":
        return None
    completed = subprocess.run(["sysctl", "-n", name], text=True, capture_output=True, check=False)
    return completed.stdout.strip() if completed.returncode == 0 else None


def environment_report():
    return {
        "platform": platform.platform(),
        "system": platform.system(),
        "release": platform.release(),
        "python": platform.python_version(),
        "cpuCount": os.cpu_count(),
        "hardwareModel": sysctl("hw.model"),
        "cpuBrand": sysctl("machdep.cpu.brand_string"),
    }


def validate_rate(value, label):
    require(isinstance(value, dict) and set(value) == {"numerator", "denominator", "value"}, f"{label}: malformed rate")
    numerator, denominator = value["numerator"], value["denominator"]
    require(is_int(numerator) and is_int(denominator), f"{label}: counts must be integers")
    require(0 <= numerator <= denominator, f"{label}: numerator outside denominator")
    if denominator == 0:
        require(value["value"] is None, f"{label}: zero denominator must have null value")
    else:
        require(type(value["value"]) in (int, float) and math.isfinite(value["value"]), f"{label}: invalid rate value")
        require(0 <= value["value"] <= 1, f"{label}: rate outside [0,1]")
        require(math.isclose(value["value"], numerator / denominator, rel_tol=0, abs_tol=1e-15), f"{label}: rate mismatch")


def validate_latency_summary(summary, label):
    require(isinstance(summary, dict), f"{label}: latency summary is not an object")
    for name, item in summary.items():
        require(isinstance(item, dict) and set(item) == {"samples", "min", "median", "mean", "max"}, f"{label}:{name}: malformed latency")
        require(is_int(item["samples"]) and item["samples"] >= 0, f"{label}:{name}: invalid sample count")
        if item["samples"] == 0:
            require(all(item[key] is None for key in ("min", "median", "mean", "max")), f"{label}:{name}: empty latency is not null")
        else:
            for key in ("min", "median", "mean", "max"):
                finite_nonnegative(item[key], f"{label}:{name}:{key}")
            require(item["min"] <= item["median"] <= item["max"], f"{label}:{name}: invalid median bounds")
            require(item["min"] <= item["mean"] <= item["max"], f"{label}:{name}: invalid mean bounds")


def validate_sample(sample, case_name):
    case = CASE_BY_NAME[case_name]
    require(sample["case"] == case_name, "sample case mismatch")
    require(sample["request"]["method"] == "tools/call", "sample request is not tools/call")
    require(same_id(sample["request"].get("id"), sample["requestId"]), "sample request id mismatch")
    require(sample["request"]["params"] == {"name": case["tool"], "arguments": case["arguments"]}, "sample request changed")
    require(same_id(sample["reply"].get("id"), sample["requestId"]), "sample JSON-RPC id mismatch")
    evidence, code, auto_retry = evidence_from_reply(sample["reply"], case_name, "report validation")
    require(code == sample["code"] and auto_retry == sample["autoRetry"], "sample code mismatch")
    require(evidence["dispatchedThisCall"] == sample["dispatchedThisCall"], "sample dispatch flag mismatch")
    require(evidence["bodyCount"] == sample["bodyCountAfter"], "sample body count mismatch")
    require(evidence["bindingFailures"] == sample["bindingFailures"] == 0, "sample binding failure")
    require(sample["timingsMs"] == evidence["timingsMs"], "sample timings differ from reply")
    require(sample["dispatchIncrement"] == sample["bodyCountAfter"] - sample["bodyCountBefore"], "sample dispatch increment mismatch")
    require(sample["dispatchIncrement"] in (0, 1) and sample["dispatchIncrement"] == int(sample["dispatchedThisCall"]), "sample per-call dispatch mismatch")
    finite_nonnegative(sample["e2eNs"], "sample e2eNs")
    finite_nonnegative(sample["e2eMs"], "sample e2eMs")
    require(math.isclose(sample["e2eMs"], sample["e2eNs"] / 1_000_000, rel_tol=0, abs_tol=1e-15), "sample e2e unit mismatch")


def validate_report(report):
    raw = report["raw"]
    aggregate = report["aggregate"]
    require(len(raw) == aggregate["samples"] == aggregate["executed"] == aggregate["rawLength"] == len(CASES) * ITERATIONS, "aggregate sample/raw/executed counts differ")
    require(len({sample["requestId"] for sample in raw}) == len(raw), "measured JSON-RPC ids are not unique")
    previous_body = report["warmup"]["bodyCountAfterWarmup"]
    for sample in raw:
        validate_sample(sample, sample["case"])
        require(sample["measured"] is True, "measured raw contains a warmup sample")
        require(sample["bodyCountBefore"] == previous_body, "body counts are not monotonic across raw sample order")
        previous_body = sample["bodyCountAfter"]
    for case in report["cases"]:
        indexes = case["sampleIndexes"]
        require(len(indexes) == case["samples"] == case["executed"] == case["rawLength"] == ITERATIONS, f"{case['name']}: sample/raw/executed counts differ")
        require(all(raw[index]["case"] == case["name"] for index in indexes), f"{case['name']}: sample index points at another case")
        require([raw[index]["iteration"] for index in indexes] == list(range(1, ITERATIONS + 1)), f"{case['name']}: iteration sequence is incomplete")
        require(sum(item["count"] for item in case["uniqueCorrectnessCounts"]) == case["correct"], f"{case['name']}: unique correctness counts do not sum to correct total")
        require(case["rates"]["retrySuccess"] == {"numerator": 0, "denominator": 0, "value": None}, f"{case['name']}: retry success must be null 0-of-0")
        for value in case["rates"].values():
            validate_rate(value, f"{case['name']} rate")
        validate_latency_summary(case["latencyMs"], f"{case['name']} latency")
    for value in aggregate["rates"].values():
        validate_rate(value, "aggregate rate")
    validate_latency_summary(aggregate["latencyMs"], "aggregate latency")
    retry = aggregate["rates"]["retrySuccess"]
    require(retry == {"numerator": 0, "denominator": 0, "value": None}, "retry success must be null 0-of-0")
    require(sum(item["count"] for item in aggregate["uniqueCorrectnessCounts"]) == aggregate["correct"], "unique correctness counts do not sum to correct total")
    for name in ("coldStart", "warmup"):
        section = report[name]
        require(len(section["raw"]) == section["samples"] == section["executed"] == section["rawLength"], f"{name}: sample/raw/executed counts differ")
        require(section["rates"]["retrySuccess"] == {"numerator": 0, "denominator": 0, "value": None}, f"{name}: retry success must be null 0-of-0")
        for value in section["rates"].values():
            validate_rate(value, f"{name} rate")
    require(len(report["coldStart"]["raw"]) == COLD_START_PROCESSES, "wrong cold-start process count")
    for sample in report["coldStart"]["raw"]:
        require(sample["correct"] is True, "cold-start initialize was incorrect")
        require(sample["request"]["method"] == "initialize", "cold-start first request is not initialize")
        require(same_id(sample["reply"].get("id"), sample["request"]["id"]), "cold-start JSON-RPC id mismatch")
        finite_nonnegative(sample["spawnToInitializeNs"], "cold-start spawn ns")
        finite_nonnegative(sample["spawnToInitializeMs"], "cold-start spawn ms")
        finite_nonnegative(sample["initializeE2eNs"], "cold-start initialize ns")
        finite_nonnegative(sample["initializeE2eMs"], "cold-start initialize ms")
    validate_latency_summary(report["coldStart"]["latencyMs"], "cold-start latency")
    warmup = report["warmup"]
    require(len(warmup["raw"]) == len(CASES), "wrong warmup case count")
    warmup_body = 0
    for sample in warmup["raw"]:
        validate_sample(sample, sample["case"])
        require(sample["measured"] is False, "warmup raw contains a measured sample")
        require(sample["bodyCountBefore"] == warmup_body, "warmup body counts are not monotonic")
        warmup_body = sample["bodyCountAfter"]
    require(warmup_body == warmup["bodyCountAfterWarmup"], "warmup final body count mismatch")
    require(sum(item["count"] for item in warmup["uniqueCorrectnessCounts"]) == warmup["correct"], "warmup unique correctness counts do not sum to correct total")
    validate_latency_summary(warmup["latencyMs"], "warmup latency")
    all_warm_ids = [report["handshake"]["initialize"]["id"], report["handshake"]["toolsList"]["id"]]
    all_warm_ids += [sample["requestId"] for sample in warmup["raw"]] + [sample["requestId"] for sample in raw]
    require(len(set(all_warm_ids)) == len(all_warm_ids), "warm-session JSON-RPC ids are not unique")


def stable_report(report):
    stable = copy.deepcopy(report)
    stable.pop("environment", None)
    stable["baseline"].pop("commit", None)
    stable["baseline"].pop("dirty", None)
    stable["baseline"].pop("dirtyStatus", None)
    stable["binary"].pop("path", None)
    stable["binary"].pop("sha256", None)

    def normalize(node):
        if isinstance(node, dict):
            for key in list(node):
                if key in {
                    "e2eNs", "e2eMs", "spawnToInitializeNs", "spawnToInitializeMs",
                    "initializeE2eNs", "initializeE2eMs",
                }:
                    node.pop(key)
                elif key == "latencyMs":
                    node[key] = {
                        name: {"samples": item["samples"]}
                        for name, item in node[key].items()
                    }
                elif key == "timingsMs":
                    node[key] = sorted(name for name, value in node[key].items() if value is not None)
                else:
                    normalize(node[key])
        elif isinstance(node, list):
            for item in node:
                normalize(item)

    normalize(stable)
    return stable


def first_difference(left, right, path="$"):
    if type(left) is not type(right):
        return f"{path}: types differ"
    if isinstance(left, dict):
        if set(left) != set(right):
            only_left = sorted(set(left) - set(right))
            only_right = sorted(set(right) - set(left))
            return f"{path}: keys differ (left-only={only_left}, right-only={only_right})"
        for key in sorted(left):
            difference = first_difference(left[key], right[key], f"{path}.{key}")
            if difference:
                return difference
        return None
    if isinstance(left, list):
        if len(left) != len(right):
            return f"{path}: lengths differ ({len(left)} != {len(right)})"
        for index, (left_item, right_item) in enumerate(zip(left, right)):
            difference = first_difference(left_item, right_item, f"{path}[{index}]")
            if difference:
                return difference
        return None
    return None if left == right else f"{path}: values differ"


def compare_reports(committed, fresh):
    for label, report in (("committed", committed), ("fresh", fresh)):
        validate_report(report)
        require(report.get("assertionsPassed") is True, f"{label} report did not pass its assertions")
    committed_commit = committed["baseline"]["commit"]
    fresh_commit = fresh["baseline"]["commit"]
    if committed_commit != fresh_commit:
        ancestor = subprocess.run(
            ["git", "-C", str(ROOT), "merge-base", "--is-ancestor", committed_commit, fresh_commit],
            capture_output=True,
            check=False,
        )
        require(
            ancestor.returncode == 0,
            f"baseline commit changed from {committed_commit} to unrelated {fresh_commit}",
        )
    difference = first_difference(stable_report(committed), stable_report(fresh))
    require(difference is None, f"stable moonmcp evidence differs: {difference}")


def build_report(binary):
    version = engine_version()
    cold = run_cold_starts(binary, version)
    protocol, tools, init_request, init_reply, list_request, list_reply, warmup, body_after_warmup, raw = run_warm_pilot(binary, version)
    isolated = run_isolated_demo(binary, version)
    cases = []
    for case in CASES:
        indexes = [index for index, sample in enumerate(raw) if sample["case"] == case["name"]]
        summary = summarize([raw[index] for index in indexes], include_case=False)
        summary["name"] = case["name"]
        summary["expected"] = {"code": case["expectedCode"], "dispatchedThisCall": case["expectedDispatched"]}
        summary["sampleIndexes"] = indexes
        cases.append(summary)
    warmup_summary = summarize(warmup, include_case=False)
    warmup_summary["raw"] = warmup
    warmup_summary["bodyCountAfterWarmup"] = body_after_warmup
    aggregate = summarize(raw, include_case=True)
    commit = git_output("rev-parse", "HEAD")
    dirty_status = git_output("status", "--porcelain", "--untracked-files=normal")
    digest = hashlib.sha256()
    with binary.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    report = {
        "schema": "liwenjson.moonmcp-evidence.v1",
        "host": "moonbitstack/moonmcp",
        "hostVersion": MOONMCP_VERSION,
        "engineVersion": version,
        "versions": {
            "engine": version,
            "moonmcp": MOONMCP_VERSION,
            "moon": command_output("moon", "version"),
            "moonc": command_output("moonc", "-v"),
        },
        "baseline": {"commit": commit, "dirty": bool(dirty_status), "dirtyStatus": dirty_status},
        "binary": {"path": str(binary), "sha256": digest.hexdigest()},
        "environment": environment_report(),
        "sampleSize": {
            "coldStartProcesses": COLD_START_PROCESSES,
            "warmupCaseCalls": len(CASES),
            "perCaseIterations": ITERATIONS,
            "measuredCaseCalls": len(raw),
        },
        "methodology": {
            "transport": "newline-delimited JSON-RPC 2.0 over stdio",
            "execution": "sequential",
            "requestPattern": "write and flush one request, then wait for its matching JSON-RPC id before the next request",
            "iterationsPerCase": ITERATIONS,
            "warmup": "one warm process; initialize, notifications/initialized, tools/list, then one unmeasured call per case",
            "coldStartDefinition": "perf_counter_ns immediately before Popen through the matching initialize reply; five fresh processes with no prior request",
            "serverClock": "@env.now() wall-clock milliseconds since Unix epoch",
            "clientClock": "time.perf_counter_ns(), reported as milliseconds",
            "e2eDefinition": "immediately before stdin write/flush through the complete matching reply line",
            "retry": "moonmcp 0.2.2 has no retry path; no retries are attempted or borrowed from DSH",
        },
        "evidenceScope": "canonicalized-object",
        "bindingEvidence": "handler-recomputed-canonical-json",
        "pilotConcurrency": "sequential",
        "originalTextEvidence": False,
        "providerTerminalEvidence": False,
        "duplicateKeyEvidence": False,
        "requestIdBindingEvidence": False,
        "stdioJsonOnly": True,
        "protocolVersion": protocol,
        "tools": tools,
        "handshake": {"initialize": init_request, "initializeReply": init_reply, "toolsList": list_request, "toolsListReply": list_reply},
        "coldStart": cold,
        "warmup": warmup_summary,
        "cases": cases,
        "raw": raw,
        "aggregate": aggregate,
        "isolatedCases": isolated,
        "retrySupport": {"supported": False, "success": rate(0, 0)},
        "limits": [
            "moonmcp 0.2.2 exposes parsed canonical arguments to layers and handlers",
            "raw provider text, duplicate-key history and provider terminal state are unavailable",
            "moonmcp 0.2.2 exposes no host request-id binding channel; JSON-RPC id matching here is client-side protocol validation only",
            "the shared checked value is safe only for this sequential pilot",
            "@env.now() has millisecond resolution and is a wall clock, so sub-millisecond stages may be 0 and clock adjustments are not monotonic",
            "moonmcp 0.2.2 has no retry path; retry success is null with a 0-of-0 denominator",
        ],
        "assertionsPassed": False,
    }
    validate_report(report)
    report["assertionsPassed"] = True
    return report


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("binary", type=Path)
    parser.add_argument("--out", type=Path)
    parser.add_argument("--compare", type=Path, metavar="COMMITTED_REPORT")
    args = parser.parse_args()
    binary = args.binary.resolve()
    require(binary.is_file(), f"binary does not exist: {binary}")
    try:
        report = build_report(binary)
        if args.out:
            args.out.write_text(json.dumps(report, indent=2, ensure_ascii=False, sort_keys=True) + "\n", encoding="utf-8")
        if args.compare:
            committed = json.loads(args.compare.read_text(encoding="utf-8"))
            compare_reports(committed, report)
    except (PilotError, KeyError, TypeError, ValueError, OSError, subprocess.SubprocessError) as error:
        raise SystemExit(f"moonmcp pilot failed: {error}") from error
    print(
        f"ok: {COLD_START_PROCESSES} cold starts, {len(CASES)} warmup calls, "
        f"{len(report['raw'])} sequential measured calls; stage timings, ids, dispatch deltas, and rates validated"
    )


if __name__ == "__main__":
    main()
