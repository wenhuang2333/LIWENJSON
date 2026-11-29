#!/usr/bin/env python3
"""Verify an installed release binary on the host platform."""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import platform
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
CODE = HERE.parent


def run(command: list[str], *, env: dict[str, str] | None = None) -> None:
    print("+ " + " ".join(command), flush=True)
    subprocess.run(command, cwd=CODE, env=env, check=True)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--cli", required=True)
    parser.add_argument("--expected-version", required=True)
    parser.add_argument("--tag", required=True)
    parser.add_argument("--release-commit", required=True)
    parser.add_argument("--verification-commit", required=True)
    parser.add_argument("--out")
    args = parser.parse_args()
    cli = str(Path(args.cli).resolve())

    version = subprocess.run(
        [cli, "--version"], check=True, capture_output=True, text=True, encoding="utf-8",
    )
    actual = version.stdout.strip()
    expected = f"liwenjson {args.expected_version}"
    if actual != expected or version.stderr.strip():
        raise SystemExit(f"version/stdout mismatch: expected {expected!r}, got {actual!r}, stderr={version.stderr!r}")
    print(f"version: {actual}")

    env = dict(os.environ)
    env["PYTHONUTF8"] = "1"
    env["PYTHONIOENCODING"] = "utf-8"
    harness_files = {
        "code/tests/conformance/run_conformance.py",
        "code/tests/conformance/cases.jsonl",
        "code/tests/mcp_contract_check.py",
        "code/moon.mod",
        "README.md",
    }
    harness_sha256 = {}
    with tempfile.TemporaryDirectory(prefix="liwenjson-release-harness-") as tmp:
        harness = Path(tmp)
        for rel in sorted(harness_files):
            content = subprocess.run(
                ["git", "-C", str(CODE.parent), "show", f"{args.release_commit}:{rel}"],
                check=True, capture_output=True,
            ).stdout
            dest = harness / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(content)
            harness_sha256[rel] = hashlib.sha256(content).hexdigest()
        run([
            sys.executable,
            str(harness / "code/tests/conformance/run_conformance.py"),
            "--cli", cli,
        ], env=env)
        run([
            sys.executable,
            str(harness / "code/tests/mcp_contract_check.py"),
            cli, "--strict",
        ], env=env)

    digest = hashlib.sha256()
    with open(cli, "rb") as binary:
        for block in iter(lambda: binary.read(1024 * 1024), b""):
            digest.update(block)
    dirty = subprocess.run(
        ["git", "status", "--porcelain"], cwd=CODE.parent,
        capture_output=True, text=True,
    )
    verification_worktree_dirty = bool(dirty.stdout.strip()) if dirty.returncode == 0 else None
    if os.environ.get("GITHUB_ACTIONS") == "true":
        evidence_type = "github-actions-installed-release"
    elif verification_worktree_dirty is True:
        evidence_type = "local-dirty-harness"
    elif verification_worktree_dirty is False:
        evidence_type = "local-clean-harness"
    else:
        evidence_type = "unknown"

    report = {
        "evidenceType": evidence_type,
        "platform": sys.platform,
        "machine": platform.machine(),
        "osRelease": platform.release(),
        "releaseTag": args.tag,
        "releaseCommit": args.release_commit,
        "protocolHarnessCommit": args.release_commit,
        "protocolHarnessSha256": harness_sha256,
        "verificationCommit": args.verification_commit,
        "verificationWorktreeDirty": verification_worktree_dirty,
        "version": actual,
        "installedBinary": cli,
        "sha256": digest.hexdigest(),
        "protocolAndMcpConformance": True,
        "fourMcpToolsAndStructuredContent": True,
        "stdoutJsonOnly": True,
    }
    print(json.dumps(report, ensure_ascii=False, sort_keys=True))
    if args.out:
        Path(args.out).write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
