#!/usr/bin/env python3
"""Regenerate, verify and run the supported official JSON Schema subset."""

from __future__ import annotations

import argparse
import datetime
import hashlib
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
CORPUS = os.path.join(HERE, "third_party", "json-schema-test-suite", "subset.json")
OUT = os.path.join(ROOT, "docs", "EVAL_SCHEMA_SUITE.json")
DEFAULT_CLI = os.path.join(
    ROOT, "_build", "native", "release", "build", "cmd", "liwenjson", "liwenjson.exe"
)
COMMIT = "e2a68a15cd490750fd6b95e604e4054d7d978d1f"
REPOSITORY = "https://github.com/json-schema-org/JSON-Schema-Test-Suite"
DIALECT = 2020
PATTERN = re.compile(r"^\^\[[A-Za-z0-9_-]+\](?:\{[0-9]+(?:,[0-9]+)?\})?\$$")
TYPES = {"null", "boolean", "object", "array", "number", "string", "integer", "any"}
SCHEMA_KEYS = {
    "type", "properties", "required", "items", "enum", "const", "minimum",
    "maximum", "exclusiveMinimum", "exclusiveMaximum", "minLength", "maxLength",
    "pattern", "additionalProperties",
}

SELECTIONS = [
    ("type.json", "integer type matches integers", ["an integer is an integer", "a float is not an integer"]),
    ("type.json", "number type matches numbers", ["an integer is a number", "a boolean is not a number"]),
    ("type.json", "string type matches strings", ["a string is a string", "1 is not a string"]),
    ("type.json", "object type matches objects", ["an object is an object", "an array is not an object"]),
    ("type.json", "array type matches arrays", ["an array is an array", "an object is not an array"]),
    ("type.json", "boolean type matches booleans", ["true is a boolean", "zero is not a boolean"]),
    ("type.json", "null type matches only the null object", ["null is null", "zero is not null"]),
    ("type.json", "type as array with one item", ["string is valid"]),
    ("type.json", "integer type matches integers (6)", ["a float with zero fractional part is an integer"]),
    ("enum.json", "simple enum validation", ["one of the enum is valid", "something else is invalid"]),
    ("const.json", "const validation", ["same value is valid", "another value is invalid"]),
    ("properties.json", "object properties validation", ["both properties present and valid is valid", "one property invalid is invalid"]),
    ("required.json", "required validation", ["present required property is valid", "non-present required property is invalid"]),
    ("items.json", "nested items", ["valid nested array", "nested array with invalid type", "not deep enough"]),
    ("additionalProperties.json", "additionalProperties are allowed by default", ["additional properties are allowed"]),
    ("optional/bignum.json", "integer", ["a bignum is an integer", "a negative bignum is an integer"]),
]

LOCAL = [
    ("numeric-inclusive", {"type": "number", "minimum": 0, "maximum": 1}, 0.5, True, "inclusive numeric bounds"),
    ("numeric-exclusive-minimum", {"type": "number", "minimum": 0, "maximum": 1, "exclusiveMinimum": 0, "exclusiveMaximum": 1}, 0, False, "exclusive numeric bounds"),
    ("numeric-exclusive-maximum", {"type": "number", "minimum": 0, "maximum": 1, "exclusiveMinimum": 0, "exclusiveMaximum": 1}, 1, False, "exclusive numeric bounds"),
    ("unicode-length", {"type": "string", "minLength": 1, "maxLength": 2}, "😀", True, "Unicode code-point length"),
    ("empty-string-length", {"type": "string", "minLength": 1, "maxLength": 2}, "", False, "minimum string length"),
    ("long-string-length", {"type": "string", "minLength": 1, "maxLength": 2}, "abc", False, "maximum string length"),
    ("anchored-character-class", {"type": "string", "pattern": "^[a-z]{2,4}$"}, "abc", True, "restricted anchored character-class pattern"),
    ("anchored-character-class-reject", {"type": "string", "pattern": "^[a-z]{2,4}$"}, "ab1", False, "restricted anchored character-class pattern"),
    ("closed-object", {"type": "object", "properties": {"a": {"type": "string"}}, "additionalProperties": False}, {"a": "x"}, True, "closed object"),
    ("closed-object-extra", {"type": "object", "properties": {"a": {"type": "string"}}, "additionalProperties": False}, {"a": "x", "b": 1}, False, "closed object"),
]


def canonical(value) -> str:
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def sha256_bytes(raw: bytes) -> str:
    return hashlib.sha256(raw).hexdigest()


def compatible(value, dialect: int) -> bool:
    if value is None:
        return True
    valid = True
    for term in value.split(","):
        operator = "<=" if term.startswith("<=") else "=" if term.startswith("=") else ""
        version = int(term[len(operator):])
        if operator == "<=":
            valid = dialect <= version
        elif operator == "=":
            valid = dialect == version
        else:
            valid = dialect >= version
        if dialect <= version:
            break
    return valid


def validate_schema(schema, path: str = "$") -> None:
    if not isinstance(schema, dict):
        raise ValueError(f"{path}: schema must be an object")
    unknown = set(schema) - SCHEMA_KEYS
    if unknown:
        raise ValueError(f"{path}: unsupported keywords {sorted(unknown)}")
    if "type" in schema:
        declared = schema["type"]
        choices = declared if isinstance(declared, list) else [declared]
        if not choices or any(not isinstance(item, str) or item not in TYPES for item in choices):
            raise ValueError(f"{path}.type: unsupported type declaration")
        if isinstance(declared, list) and len(choices) != 1:
            raise ValueError(f"{path}.type: only a single-element type array is supported")
    if "properties" in schema:
        if not isinstance(schema["properties"], dict):
            raise ValueError(f"{path}.properties: expected an object")
        for name, child in schema["properties"].items():
            validate_schema(child, f"{path}.properties[{name!r}]")
    if "required" in schema:
        if not isinstance(schema["required"], list) or any(not isinstance(item, str) for item in schema["required"]):
            raise ValueError(f"{path}.required: expected an array of strings")
    if "items" in schema:
        validate_schema(schema["items"], f"{path}.items")
    if "additionalProperties" in schema and not isinstance(schema["additionalProperties"], bool):
        raise ValueError(f"{path}.additionalProperties: only booleans are supported")
    if "enum" in schema and not isinstance(schema["enum"], list):
        raise ValueError(f"{path}.enum: expected an array")
    for key in ("minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum"):
        if key in schema and (isinstance(schema[key], bool) or not isinstance(schema[key], (int, float))):
            raise ValueError(f"{path}.{key}: expected a number")
    for key in ("minLength", "maxLength"):
        if key in schema and (isinstance(schema[key], bool) or not isinstance(schema[key], int) or schema[key] < 0):
            raise ValueError(f"{path}.{key}: expected a non-negative integer")
    if "pattern" in schema and (not isinstance(schema["pattern"], str) or not PATTERN.fullmatch(schema["pattern"])):
        raise ValueError(f"{path}.pattern: outside the restricted anchored character-class subset")


def build(upstream: str) -> dict:
    cases = []
    sources = {}
    for file_name, group_name, test_names in SELECTIONS:
        relative = f"validation/tests/{file_name}"
        raw = open(os.path.join(upstream, relative), "rb").read()
        file_hash = sha256_bytes(raw)
        sources[relative] = file_hash
        document = json.loads(raw)
        groups = [group for group in document["tests"] if group["description"] == group_name]
        if len(groups) != 1:
            raise ValueError(f"{relative}: expected one group named {group_name!r}, found {len(groups)}")
        group_index = document["tests"].index(groups[0])
        group = groups[0]
        if not compatible(group.get("compatibility"), DIALECT):
            raise ValueError(f"{relative}: group {group_name!r} is not compatible with {DIALECT}")
        for test_name in test_names:
            tests = [test for test in group["tests"] if test["description"] == test_name]
            if len(tests) != 1:
                raise ValueError(f"{relative}/{group_name}: expected one test named {test_name!r}")
            test_index = group["tests"].index(tests[0])
            test = tests[0]
            cases.append({
                "id": f"O{len(cases) + 1:02d}",
                "origin": "official",
                "description": f"{group_name}: {test_name}",
                "source": {
                    "repository": REPOSITORY,
                    "commit": COMMIT,
                    "file": relative,
                    "fileSha256": file_hash,
                    "pointer": f"/tests/{group_index}/tests/{test_index}",
                    "compatibility": group.get("compatibility"),
                },
                "schema": group["schema"],
                "data": test["data"],
                "valid": test["valid"],
            })
    for name, schema, data, valid, reason in LOCAL:
        cases.append({
            "id": f"L{len(cases) - 29:02d}",
            "origin": "local",
            "description": name,
            "rationale": reason,
            "schema": schema,
            "data": data,
            "valid": valid,
        })
    payload = {
        "upstream": {
            "repository": REPOSITORY,
            "commit": COMMIT,
            "dialect": "draft2020-12",
            "license": "MIT",
            "copyright": "Copyright (c) 2012 Julian Berman",
        },
        "counts": {"official": 30, "local": 10, "total": 40},
        "sourceFilesSha256": sources,
        "cases": cases,
    }
    payload["subsetSha256"] = sha256_bytes(canonical(payload).encode("utf-8"))
    validate_subset(payload)
    return payload


def validate_subset(subset: dict) -> None:
    declared_hash = subset.get("subsetSha256")
    body = {key: value for key, value in subset.items() if key != "subsetSha256"}
    if not declared_hash or declared_hash != sha256_bytes(canonical(body).encode("utf-8")):
        raise ValueError("subsetSha256 does not match the subset content")
    if subset.get("counts") != {"official": 30, "local": 10, "total": 40}:
        raise ValueError("the frozen subset must contain 30 official and 10 local cases")
    if len(subset.get("cases", [])) != 40:
        raise ValueError("the frozen subset must contain 40 cases")
    ids = set()
    for case in subset["cases"]:
        if case["id"] in ids:
            raise ValueError(f"duplicate case id {case['id']}")
        ids.add(case["id"])
        validate_schema(case["schema"], f"{case['id']}.schema")
        if not isinstance(case["valid"], bool):
            raise ValueError(f"{case['id']}.valid must be boolean")
        if case["origin"] == "official":
            source = case["source"]
            if source["commit"] != COMMIT or source["repository"] != REPOSITORY:
                raise ValueError(f"{case['id']}: wrong upstream identity")
            if subset["sourceFilesSha256"].get(source["file"]) != source["fileSha256"]:
                raise ValueError(f"{case['id']}: source file hash is not registered")
        elif case["origin"] != "local":
            raise ValueError(f"{case['id']}: unknown origin")


def verify_against_upstream(subset: dict, upstream: str) -> None:
    for relative, expected in subset["sourceFilesSha256"].items():
        raw = open(os.path.join(upstream, relative), "rb").read()
        if sha256_bytes(raw) != expected:
            raise ValueError(f"{relative}: upstream file hash changed")
    rebuilt = build(upstream)
    if rebuilt != subset:
        raise ValueError("committed subset differs from the fixed upstream selection")


def gate_verdict(cli: str, case: dict) -> dict:
    request = {
        "jsonrpc": "2.0",
        "id": case["id"],
        "method": "analyze",
        "params": {"text": canonical(case["data"]), "schema_json": case["schema"]},
    }
    try:
        proc = subprocess.run(
            [cli, "serve"], input=canonical(request), capture_output=True,
            text=True, timeout=30,
        )
    except subprocess.TimeoutExpired:
        return {"ok": False, "errorCode": "TIMEOUT", "executable": False}
    if proc.returncode != 0 or not proc.stdout.strip():
        return {"ok": False, "errorCode": "TRANSPORT", "executable": False, "stderr": proc.stderr[:300]}
    try:
        response = json.loads(proc.stdout.splitlines()[0])
    except Exception:
        return {"ok": False, "errorCode": "RESPONSE", "executable": False}
    if response.get("ok") is False:
        return {
            "ok": False,
            "errorCode": (response.get("error") or {}).get("code", "?"),
            "executable": False,
        }
    result = response["result"]
    return {
        "ok": True,
        "executable": bool(result.get("executable")),
        "errorCode": (result.get("error") or {}).get("code"),
        "refusalKind": (result.get("refusal") or {}).get("kind"),
        "autoRetry": (result.get("refusal") or {}).get("auto_retry"),
        "decision": result.get("decision"),
        "exactness": result.get("exactness"),
        "ambiguous": result.get("ambiguous"),
    }


def run(cli: str, subset: dict) -> dict:
    results = []
    for case in subset["cases"]:
        verdict = gate_verdict(cli, case)
        passed = verdict["ok"] and verdict["executable"] is case["valid"]
        results.append({
            "id": case["id"],
            "origin": case["origin"],
            "description": case["description"],
            "expectedExecutable": case["valid"],
            **verdict,
            "passed": passed,
        })
    valid = [row for row in results if row["expectedExecutable"]]
    invalid = [row for row in results if not row["expectedExecutable"]]
    false_pass = sum(1 for row in invalid if row["executable"])
    false_reject = sum(1 for row in valid if not row["executable"])
    declaration_errors = sum(1 for row in results if not row["ok"] and row.get("errorCode") == "E070")
    version = subprocess.run([cli, "--version"], capture_output=True, text=True, check=True).stdout.strip()
    return {
        "schemaVersion": 1,
        "generatedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "cli": {"version": version, "sha256": sha256_bytes(open(cli, "rb").read())},
        "upstream": subset["upstream"],
        "subsetSha256": subset["subsetSha256"],
        "counts": subset["counts"],
        "metrics": {
            "passed": sum(1 for row in results if row["passed"]),
            "total": len(results),
            "falsePass": false_pass,
            "shouldReject": len(invalid),
            "falseReject": false_reject,
            "shouldAllow": len(valid),
            "expectedSchemaRejections": declaration_errors,
            "declarationErrors": sum(1 for row in results if not row["ok"] and row.get("errorCode") == "E070"),
            "transportErrors": sum(1 for row in results if not row["ok"]),
        },
        "results": results,
    }


def stable_report(report: dict) -> dict:
    stable = dict(report)
    stable.pop("generatedAt", None)
    stable["cli"] = {"version": report["cli"]["version"]}
    return stable


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--upstream", help="fixed upstream checkout used to regenerate and verify")
    parser.add_argument("--regenerate", action="store_true", help="write subset.json from --upstream")
    parser.add_argument("--cli", default=DEFAULT_CLI)
    parser.add_argument("--out", default=OUT)
    parser.add_argument("--compare", metavar="REPORT", help="compare a fresh report with a committed one")
    args = parser.parse_args()

    if args.regenerate:
        if not args.upstream:
            parser.error("--regenerate requires --upstream")
        subset = build(args.upstream)
        with open(CORPUS, "w", encoding="utf-8") as handle:
            handle.write(json.dumps(subset, ensure_ascii=False, indent=2) + "\n")
        print(f"wrote {CORPUS}: 30 official + 10 local cases")
        return 0

    with open(CORPUS, encoding="utf-8") as handle:
        subset = json.load(handle)
    validate_subset(subset)
    if args.upstream:
        verify_against_upstream(subset, args.upstream)
        print("official schema subset: upstream bytes and selection verified")
        return 0

    if not os.path.isfile(args.cli):
        raise SystemExit(f"liwenjson binary not found at {args.cli}")
    report = run(args.cli, subset)
    with open(args.out, "w", encoding="utf-8") as handle:
        handle.write(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    metrics = report["metrics"]
    print(
        f"official JSON Schema subset: {metrics['passed']}/{metrics['total']} passed; "
        f"false-pass {metrics['falsePass']}/{metrics['shouldReject']}; "
        f"false-reject {metrics['falseReject']}/{metrics['shouldAllow']}; "
        f"declaration errors {metrics['declarationErrors']}"
    )
    if args.compare:
        with open(args.compare, encoding="utf-8") as handle:
            expected = json.load(handle)
        if stable_report(expected) != stable_report(report):
            print("official schema subset report differs from the committed evidence", file=sys.stderr)
            return 1
        print("official schema subset report: committed evidence matches")
    return 0 if metrics["passed"] == metrics["total"] else 1


if __name__ == "__main__":
    sys.exit(main())
