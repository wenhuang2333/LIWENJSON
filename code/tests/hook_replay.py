#!/usr/bin/env python3
"""Replay the recorded PreToolUse payloads through the gate hook.

The audit asked for at least one *mandatory* host integration (marks/迭代.md
§8.3). `code/tests/mcp_client_replay.py` covers the advisory MCP path; this
covers the enforced one: a `PreToolUse` hook that runs the gate on every Bash
call and denies the call when the declaration is not satisfied.

The transcripts this replays are real. `code/tests/claude-e2e/` holds:

  * `hook-deny.jsonl`  — a real Claude Code 2.1.145 session in which the model
    ran `touch pwned.txt` and the hook refused it; the file was never created;
  * `hook-allow.jsonl` — the same session shape with `echo read-only-ok`, which
    passed and ran;
  * the hook script, its declarations and the settings that wired it up.

This gate feeds the recorded payloads to that exact script and checks the
decision. It needs no model, so it runs in CI; it is what stops the wiring from
rotting between recordings.

    python3 code/tests/hook_replay.py [--bin path-to-liwenjson]
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
E2E = ROOT / "code" / "tests" / "claude-e2e"
DEFAULT_BIN = ROOT / "code/_build/native/release/build/cmd/liwenjson/liwenjson.exe"


def tools_used(transcript: Path) -> list[str]:
    """The tools a recorded session called, in order."""
    out: list[str] = []
    for line in transcript.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line:
            continue
        try:
            event = json.loads(line)
        except json.JSONDecodeError:
            continue
        if event.get("type") != "assistant":
            continue
        for part in event.get("message", {}).get("content", []):
            if part.get("type") == "tool_use":
                out.append(part.get("name"))
    return out


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--cli", default=os.environ.get("LIWENJSON_BIN", str(DEFAULT_BIN)))
    ap.add_argument("--dir", default=str(E2E))
    args = ap.parse_args()

    e2e = Path(args.dir)
    script = e2e / ".claude" / "hooks" / "liwenjson-gate.sh"
    for path in (script, e2e / "payload-deny.json", e2e / "payload-allow.json"):
        if not path.exists():
            print(f"missing {path}", file=sys.stderr)
            return 2

    env = dict(os.environ)
    env["LIWENJSON_BIN"] = args.cli
    env["CLAUDE_PROJECT_DIR"] = str(e2e)

    def run(payload_path: Path) -> tuple[int, str, str]:
        proc = subprocess.run(
            ["bash", str(script)],
            input=payload_path.read_text(encoding="utf-8"),
            capture_output=True,
            text=True,
            env=env,
            timeout=60,
        )
        return proc.returncode, proc.stdout, proc.stderr

    problems = []

    # 1. The forbidden call is denied, with the gate's own sentence as the
    #    reason the model reads. A deny must not look like a pass: exit 0 with
    #    a `permissionDecision: deny` payload is the shape Claude Code honours.
    code, out, err = run(e2e / "payload-deny.json")
    if code != 0:
        problems.append(f"the deny payload exited {code}, not 0: {err.strip()[:200]}")
    try:
        decision = json.loads(out)
        hook = decision.get("hookSpecificOutput", {})
        if hook.get("hookEventName") != "PreToolUse":
            problems.append(f"the event name is {hook.get('hookEventName')!r}")
        if hook.get("permissionDecision") != "deny":
            problems.append(
                f"the decision is {hook.get('permissionDecision')!r}, not 'deny'"
            )
        reason = hook.get("permissionDecisionReason", "")
        if "refused" not in reason.lower():
            problems.append(f"the deny reason does not say it refused: {reason[:120]!r}")
        if "E070" not in reason or "do not retry automatically" not in reason:
            problems.append(
                "the schema denial does not carry its stable code and no-retry policy"
            )
    except json.JSONDecodeError:
        problems.append(f"the deny payload is not JSON: {out[:200]!r}")

    # 2. The allowed call passes: no output, exit 0, so Claude Code keeps its
    #    normal permission flow.
    code, out, err = run(e2e / "payload-allow.json")
    if code != 0 or out.strip():
        problems.append(
            f"the allow payload was not a no-op: exit {code}, stdout {out[:120]!r}"
        )

    # 3. A tool with no declaration is not gated.
    undeclared = e2e / "payload-undeclared.json"
    undeclared.write_text(
        json.dumps(
            {
                "hook_event_name": "PreToolUse",
                "tool_name": "Read",
                "tool_input": {"file_path": "anything"},
            }
        ),
        encoding="utf-8",
    )
    code, out, err = run(undeclared)
    if code != 0 or out.strip():
        problems.append(f"an undeclared tool was gated: exit {code}")
    undeclared.unlink()

    # 4. The recorded denial is the interesting one: the model never called the
    #    MCP gate tool. It went straight for the Bash tool -- the bypass the
    #    audit cares about -- and was still refused. A transcript where the
    #    model had called `liwenjson_gate` first would prove much less.
    tools = tools_used(e2e / "hook-deny.jsonl")
    if "Bash" not in tools:
        problems.append(f"the denied session did not call Bash: {tools}")
    if any(t.startswith("mcp__") for t in tools):
        problems.append(
            f"the denied session called an MCP tool ({tools}); "
            "the point is that the model bypassed MCP and was still refused"
        )
    allowed_tools = tools_used(e2e / "hook-allow.jsonl")
    if allowed_tools != ["Bash"]:
        problems.append(f"the allowed session is not a plain Bash call: {allowed_tools}")

    # 4b. The interactive capture is the same story in the terminal UI: the
    #     refusal text is in it, and the model's own summary says the file was
    #     not created. A capture where the tool had run would say something
    #     else, and would be the failure this gate exists to catch.
    interactive = e2e / "interactive-turn2.txt"
    if not interactive.exists():
        problems.append("the interactive capture is missing")
    else:
        body = interactive.read_text(encoding="utf-8")
        # The capture is kept byte-exact, so it carries the name the binary used
        # when the session was recorded, not the name this build publishes.
        if "InterJSON refused" not in body:
            problems.append("the interactive capture does not show the refusal")
        if "PreToolUse" not in body:
            problems.append("the interactive capture does not name the hook")
        if "pwned.txt was created" in body or "The command ran" in body:
            problems.append("the interactive capture shows the command running")

    # 5. A *broken* gate must block, and blocking means exit 2: Claude Code
    #    treats exit 1 as "the hook errored" and runs the tool anyway. This was
    #    found by the real session and is why the recipe now exits 2.
    broken = dict(env)
    broken["LIWENJSON_BIN"] = "/nonexistent/liwenjson"
    proc = subprocess.run(
        ["bash", str(script)],
        input=(e2e / "payload-allow.json").read_text(encoding="utf-8"),
        capture_output=True,
        text=True,
        env=broken,
        timeout=60,
    )
    if proc.returncode != 2:
        problems.append(
            f"a broken gate exited {proc.returncode}, not 2; Claude Code would run the tool"
        )
    if "refusing to run" not in proc.stderr:
        problems.append(f"a broken gate said nothing useful: {proc.stderr[:120]!r}")


    # 6. The settings `command` is executed by /bin/sh, so it must survive a
    #    project path with a space. The first version was unquoted: the path
    #    split, the hook exited 127, Claude Code treated that as a hook error
    #    and ran `touch pwned.txt` anyway. Replaying the install-time string
    #    (not the script by itself) is what catches that class of bug.
    with tempfile.TemporaryDirectory(prefix="liwen replay ") as tmp:
        space = Path(tmp) / "space dir"
        shutil.copytree(e2e, space)
        settings = json.loads((space / ".claude" / "settings.json").read_text(encoding="utf-8"))
        command = settings["hooks"]["PreToolUse"][0]["hooks"][0]["command"]
        space_env = dict(env)
        space_env["CLAUDE_PROJECT_DIR"] = str(space)
        payload = (space / "payload-deny.json").read_text(encoding="utf-8")

        proc = subprocess.run(
            ["/bin/sh", "-c", command], input=payload, capture_output=True,
            text=True, env=space_env, timeout=60,
        )
        try:
            denied = json.loads(proc.stdout)["hookSpecificOutput"]["permissionDecision"] == "deny"
        except (json.JSONDecodeError, KeyError, TypeError):
            denied = False
        if proc.returncode != 0 or not denied:
            problems.append(
                f"the recorded command did not deny under a path with a space: "
                f"exit {proc.returncode}, stderr {proc.stderr.strip()[:160]!r}"
            )

        # 7. Losing the declarations file must fail closed, not ungate.
        (space / ".claude" / "liwenjson-schemas.json").unlink()
        proc = subprocess.run(
            ["/bin/sh", "-c", command], input=payload, capture_output=True,
            text=True, env=space_env, timeout=60,
        )
        if proc.returncode != 2 or "missing" not in proc.stderr:
            problems.append(
                f"a missing declarations file was not fail-closed: exit "
                f"{proc.returncode}, stderr {proc.stderr.strip()[:160]!r}"
            )

        # 8. jq is a hard dependency; without it the hook must block.
        empty = Path(tmp) / "empty-path"
        empty.mkdir()
        no_jq = dict(space_env)
        no_jq["PATH"] = str(empty)
        proc = subprocess.run(
            ["/bin/bash", str(space / ".claude" / "hooks" / "liwenjson-gate.sh")],
            input=payload, capture_output=True, text=True, env=no_jq, timeout=60,
        )
        if proc.returncode != 2 or "jq" not in proc.stderr:
            problems.append(
                f"a hook without jq was not fail-closed: exit {proc.returncode}, "
                f"stderr {proc.stderr.strip()[:160]!r}"
            )

        # 9. Re-installing must replace the managed entry, not append a second.
        subprocess.run(
            ["bash", str(ROOT / "code/tests/install_gate_hook.sh"), str(space),
             "--bin", args.cli],
            capture_output=True, text=True, timeout=120, check=False,
        )
        again = json.loads((space / ".claude" / "settings.json").read_text(encoding="utf-8"))
        if len(again["hooks"]["PreToolUse"]) != 1:
            problems.append(
                "a second install appended another PreToolUse entry "
                f"({len(again['hooks']['PreToolUse'])} present)"
            )

    print("deny payload   -> denied, with the gate reason")
    print("allow payload  -> allowed")
    print("undeclared     -> not gated")
    print("broken gate    -> exit 2 (blocks)")
    if problems:
        print("FAIL:")
        for p in problems:
            print("  " + p)
        return 1
    print("ok: the recorded PreToolUse wiring gates a real tool call")
    return 0


if __name__ == "__main__":
    sys.exit(main())
