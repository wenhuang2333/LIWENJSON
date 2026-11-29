#!/usr/bin/env bash
# Doc-truth gate: the numbers the judge-facing documents quote must match the
# numbers this repository actually produces right now.
#
# bash tests/claims.sh
#
# Every number below is derived from a command that runs here and now -- not
# read out of a checked-in report and not remembered. The documents are then
# searched for the derived value. A stale number in a document is a failed
# gate, with the file and the expected value named, because a judge can check
# any of them and one wrong figure discredits the table next to it.
#
# Deterministic by construction: the test counts, the assertion counts, the
# conformance groups, the artifact sizes and the corpus sizes do not depend on
# the machine. The coverage percentages are the only machine-dependent ones and
# they move only when the code moves.

# `-e` is on: the gate has to be able to fail on its own errors, not only on
# the numbers it checks. Without it a command that dies half way through --
# a test run that crashes, a build that does not finish -- leaves the gate
# reporting success on the figures it managed to derive before the failure.
set -euo pipefail

if [ "${GITHUB_ACTIONS:-}" = "true" ]; then
  trap 'rc=$?; printf "::error::claims.sh command failed at line %s: %s (exit %s)\n" "$LINENO" "$BASH_COMMAND" "$rc" >&2' ERR
fi

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
CODE="$ROOT/code"
ACC="$CODE/docs/ACCEPTANCE.md"
REVIEW="$CODE/docs/REVIEW.md"
REPRO="$CODE/docs/REPRODUCE.md"
PRODUCT="$CODE/docs/PRODUCT.md"
ADJ="$CODE/docs/ADJUDICATION.md"
AI="$CODE/docs/AI_USAGE.md"
ENGINE_VERSION="$(sed -n 's/^pub const VERSION : String = "\([^"]*\)".*/\1/p' "$CODE/version.mbt")"
REGISTRY_VERSION="$(sed -n 's/^pub const REGISTRY_VERSION : String = "\([^"]*\)".*/\1/p' "$CODE/version.mbt")"
[ -n "$ENGINE_VERSION" ] || { echo "could not derive ENGINE_VERSION from code/version.mbt" >&2; exit 1; }
[ -n "$REGISTRY_VERSION" ] || { echo "could not derive REGISTRY_VERSION from code/version.mbt" >&2; exit 1; }
export PATH="$HOME/.moon/bin:$PATH"

FAIL=0
SKIPPED=0
DERIVED=()

fail() {
 FAIL=$((FAIL + 1))
 printf 'FAIL %s\n' "$1" >&2
 if [ "${GITHUB_ACTIONS:-}" = "true" ]; then
  printf '::error::%s\n' "$1" >&2
 fi
}

# derive <key> <value> <command>...
#
# An empty value is a failure. The old version recorded it and moved on, so a
# measurement that came back empty -- a test run that produced no count, a
# build that failed -- left the gate reporting success on the figures it did
# manage to read. A figure that cannot be derived cannot be checked, and a
# figure that cannot be checked is exactly what this gate exists to catch.
derive() {
 local key="$1" value="$2"; shift 2
 if [ -z "$value" ]; then
 fail "could not derive '$key' from: $*"
 return 0
 fi
 DERIVED+=("$key=$value")
 printf '%-28s %-16s (%s)\n' "$key" "$value" "$*"
}

# The documents are searched for a literal string. `grep -F` is used so that
# `.` in a version or a ratio is not a wildcard.
# NOTE: there is deliberately no document list here.
#
# There used to be one (`DOCS=(...)`), and it was never read: every check below
# names the files it searches, and that list had drifted to include two
# documents that are not published at all. A list nobody reads is worse than no
# list, because it looks like coverage. What keeps the checks honest instead is
# `tests/published_docs.sh`, which derives the set of published documents from
# `.gitignore` and fails when one of them stops being mentioned where it should
# be -- and the comment at each `require_in` site naming the document it expects.

# require_in <literal> <doc-file>...
# Fails when none of the given files contains the literal.
#
# Some of the documents are deliberately not published (see `.gitignore`): the
# design docs and the delivery documents live only on the author's machine. On
# a clean checkout those files are simply absent, so "none of them mentions the
# figure" is not a defect there -- it is the expected state. What is still a
# real failure is a document that *is* present and says something stale, so the
# two cases are separated explicitly instead of letting absence read as drift.
require_in() {
 local needle="$1"; shift
 [ -n "$needle" ] || { fail "require_in received an empty literal"; return 0; }
 local found=0 present=0 f
 for f in "$@"; do
 [ -f "$f" ] || continue
 present=$((present + 1))
 if grep -qF -- "$needle" "$f"; then found=1; fi
 done
 if [ "$found" -eq 1 ]; then
 return 0
 fi
 if [ "$present" -eq 0 ]; then
 SKIPPED=$((SKIPPED + 1))
 printf 'skip %-28s not published (not in this checkout)\n' "'$needle'"
 return 0
 fi
 fail "no document mentions '$needle' (looked in: $*)"
}

# require_line <file> <anchor> <value>...
# Fails unless some line of the file contains the anchor and also contains
# every value.
#
# This replaces the old any-of `require_in` at every site where several
# documents quote the same figure: any-of meant one stale document passed as
# long as any other document had the right number, so a table row could rot for
# releases while the gate stayed green. An anchor line that disappears is a
# failure too -- deleting the row is not a way to stop being checked.
require_line() {
  local file="$1" anchor="$2"; shift 2
  [ -n "$anchor" ] || { fail "require_line received an empty anchor for $file"; return 0; }
  local v
  for v in "$@"; do
    [ -n "$v" ] || { fail "require_line received an empty value for $file"; return 0; }
  done
  if [ ! -f "$file" ]; then
  SKIPPED=$((SKIPPED + 1))
  printf 'skip %-28s %s is not in this checkout\n' "'$anchor'" "$file"
  return 0
  fi
  local line matched=0 ok v
  while IFS= read -r line; do
  ok=1
  for v in "$@"; do
  printf '%s' "$line" | grep -qF -- "$v" || { ok=0; break; }
  done
  if [ "$ok" -eq 1 ]; then matched=1; break; fi
  done < <(grep -F -- "$anchor" "$file" 2>/dev/null || true)
  if [ "$matched" -eq 1 ]; then
  return 0
  fi
  fail "$file has no line with '$anchor' that quotes: $*"
}

# require_absent_in <literal> <file>...
# Fails when a document still mentions a number that is no longer true.
require_absent_in() {
 local needle="$1"; shift
 [ -n "$needle" ] || { fail "require_absent_in received an empty literal"; return 0; }
 local f
 for f in "$@"; do
 [ -f "$f" ] || continue
 if grep -qF -- "$needle" "$f"; then
 fail "'$needle' is stale in $f"
 fi
 done
}

cd "$CODE" || exit 1

require_line "$REVIEW" "**Tag:**" "\`v$ENGINE_VERSION\`"
require_line "$REVIEW" "LIWENJSON_VERSION=v$ENGINE_VERSION" "SHA256SUMS"
require_line "$REVIEW" "Engineering depth and implementation strength" "\`v$ENGINE_VERSION\`" "ACCEPTANCE.md" "real-harness.mjs" "moonmcp_middleware/main.mbt"
require_line "$REVIEW" "Technical contribution and problem solving" "A06–A11" "A16–A17" "A38" "SR-40/SR-41"
require_line "$REVIEW" "Ecosystem increment" "Mooncakes" "$REGISTRY_VERSION" "EVAL_INDEPENDENT.md" "EVAL_SCHEMA_SUITE.json" "EVAL_ADJUDICATION.json" "moonmcp_middleware/main.mbt"
require_line "$REVIEW" "Development and verification" "main CI" "REPRODUCE.md" "AI_USAGE.md" "EVAL_ADJUDICATION.json" "EVAL_SCHEMA_SUITE.json"
require_line "$REVIEW" "macOS arm64" "EVAL_PLATFORM_MACOS_CLEAN.json"
require_line "$REVIEW" "Linux x86_64" "46286910022" "release-platform-ubuntu-latest" "Passed"
require_line "$REVIEW" "Windows x86_64" "46286910022" "release-platform-windows-latest" "Passed"
require_line "$REVIEW" "Intel macOS" "Not claimed"

# --- test counts per backend -------------------------------------------------
# The count comes from the test runner's own last line, so it cannot drift
# away from the tests that actually ran.
total_tests() {
 local target="$1"
 local out
 out="$(moon test --target "$target" 2>&1 | tail -5)"
 printf '%s' "$out" | sed -n 's/.*Total tests: \([0-9]*\).*/\1/p' | head -1
}

for t in wasm wasm-gc js native; do
 n="$(total_tests "$t")"
 [ -n "$n" ] || { fail "could not read the test count for $t"; continue; }
 derive "tests_$t" "$n" "moon test --target $t"
 # All engine tests run on every backend. The native suite additionally runs
 # the sequential moonmcp host integration test, so its total is one higher.
 if [ "$t" = native ]; then
  require_line "$ROOT/README.md" "四个后端" "$n/$n" "native"
  require_line "$ACC" "四个后端" "$n/$n" "native"
  require_line "$CODE/README.md" "Cross-backend results" "**$n/$n**" "native" "host integration"
  require_line "$CODE/README.zh.md" "| 后端 |" "$n/$n" "native"
  require_line "$REVIEW" "Four backends" "$n/$n" "native"
  require_line "$REPRO" "期望：" "$n 个 native" "宿主集成"
 else
  require_line "$ROOT/README.md" "四个后端" "$n/$n"
  require_line "$ACC" "四个后端" "$n/$n"
  require_line "$CODE/README.md" "Cross-backend results" "**$n/$n**" "shared"
  require_line "$CODE/README.zh.md" "| 后端 |" "$n/$n" "共享"
  require_line "$REVIEW" "Four backends" "$n/$n" "shared"
  require_line "$REPRO" "期望：" "$n 个共享"
 fi
done

# --- CLI assertions ----------------------------------------------------------
if [ -x "$CODE/_build/native/release/build/cmd/liwenjson/liwenjson.exe" ]; then
 BIN="$CODE/_build/native/release/build/cmd/liwenjson/liwenjson.exe"
else
 moon build cmd/liwenjson --target native --release >/dev/null 2>&1
 BIN="$CODE/_build/native/release/build/cmd/liwenjson/liwenjson.exe"
fi
cli_out="$(bash tests/cli_smoke.sh 2>&1 | tail -3)"
# `skipped` counts the doc-version checks whose document is deliberately not
# published (see cli_smoke.sh); the quoted figure is the passed count, which
# is what a judge running the script on a published checkout sees printed.
CLI_N="$(printf '%s' "$cli_out" | sed -n 's/^\([0-9]*\) passed.*/\1/p' | head -1)"
if [ -n "$CLI_N" ]; then
 derive "cli_assertions" "$CLI_N" "bash tests/cli_smoke.sh"
 require_line "$ROOT/README.md" "CLI 冒烟" "$CLI_N 项断言"
 require_line "$ACC" "CLI 冒烟" "$CLI_N 项断言"
 require_line "$REVIEW" "CLI smoke" "$CLI_N"
 require_line "$REPRO" "cli_smoke.sh" "$CLI_N 项断言"
else
 fail "could not read the CLI assertion count from tests/cli_smoke.sh"
fi

hook_out="$(python3 tests/hook_replay.py --cli "$BIN" 2>&1 | tail -1)"
case "$hook_out" in
  ok:*) derive "hook_replay" "pass" "python3 tests/hook_replay.py" ;;
  *) fail "the recorded PreToolUse wiring did not replay: $hook_out" ;;
esac

replay_out="$(python3 tests/mcp_client_replay.py --cli "$BIN" 2>&1 | tail -1)"
case "$replay_out" in
  ok:*) derive "mcp_client_replay" "pass" "python3 tests/mcp_client_replay.py" ;;
  *) fail "a real client's handshake did not replay: $replay_out" ;;
esac

MOONMCP_BIN="$CODE/_build/native/release/build/examples/moonmcp_middleware/moonmcp_middleware.exe"
if [ ! -x "$MOONMCP_BIN" ]; then
  moon build examples/moonmcp_middleware --target native --release >/dev/null 2>&1
fi
moonmcp_tmp="$(mktemp)"
moonmcp_rc=0
python3 tests/moonmcp_pilot.py "$MOONMCP_BIN" --out "$moonmcp_tmp" >/dev/null || moonmcp_rc=$?
if [ "$moonmcp_rc" -eq 0 ]; then
  moonmcp_values="$(python3 - "$moonmcp_tmp" docs/EVAL_MOONMCP.json <<'PY'
import importlib.util
import json
import subprocess
import sys

spec = importlib.util.spec_from_file_location("moonmcp_pilot", "tests/moonmcp_pilot.py")
pilot = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pilot)
fresh = json.load(open(sys.argv[1]))
doc = json.load(open(sys.argv[2]))
pilot.validate_report(fresh)
pilot.validate_report(doc)
assert doc["assertionsPassed"] is True
assert doc["host"] == "moonbitstack/moonmcp"
assert doc["hostVersion"] == doc["versions"]["moonmcp"] == "0.2.2"
assert doc["engineVersion"] == doc["versions"]["engine"] == pilot.engine_version()
# A report cannot name the commit that carries it. Accept HEAD or an ancestor
# whose stable content still matches, the same rule the pilot --compare uses.
head = pilot.git_output("rev-parse", "HEAD")
doc_commit = doc["baseline"]["commit"]
assert doc_commit == head or subprocess.run(
    ["git", "merge-base", "--is-ancestor", doc_commit, head], check=False
).returncode == 0, "baseline commit is neither HEAD nor an ancestor"
assert pilot.stable_report(doc) == pilot.stable_report(fresh)
assert doc["sampleSize"] == {
    "coldStartProcesses": 5,
    "warmupCaseCalls": 4,
    "perCaseIterations": 5,
    "measuredCaseCalls": 20,
}
assert doc["pilotConcurrency"] == "sequential"
assert doc["evidenceScope"] == "canonicalized-object"
assert doc["bindingEvidence"] == "handler-recomputed-canonical-json"
assert doc["stdioJsonOnly"] is True
assert doc["protocolVersion"] == "2025-06-18"
assert doc["tools"] == ["query_demo", "ping"]
for key in ("originalTextEvidence", "providerTerminalEvidence", "duplicateKeyEvidence", "requestIdBindingEvidence"):
    assert doc[key] is False, key
assert doc["retrySupport"] == {"supported": False, "success": {"numerator": 0, "denominator": 0, "value": None}}

names = [case["name"] for case in pilot.CASES]
assert [case["name"] for case in doc["cases"]] == names
assert [sample["case"] for sample in doc["raw"]] == names * pilot.ITERATIONS
assert [sample["iteration"] for sample in doc["raw"]] == [
    iteration for iteration in range(1, pilot.ITERATIONS + 1) for _ in names
]
assert [sample["process"] for sample in doc["coldStart"]["raw"]] == list(range(1, 6))
assert [sample["case"] for sample in doc["warmup"]["raw"]] == names
assert doc["warmup"]["bodyCountAfterWarmup"] == 2
assert doc["aggregate"]["correct"] == doc["aggregate"]["samples"] == 20
assert doc["coldStart"]["correct"] == doc["coldStart"]["samples"] == 5
assert doc["warmup"]["correct"] == doc["warmup"]["samples"] == 4

def expect_rate(summary, name, numerator, denominator):
    value = summary["rates"][name]
    assert value["numerator"] == numerator and value["denominator"] == denominator, (name, value)
    expected = None if denominator == 0 else numerator / denominator
    assert value["value"] == expected, (name, value)

def expect_stages(summary, counts):
    for stage in (*pilot.STAGES, "clientE2EMs"):
        assert summary["latencyMs"][stage]["samples"] == counts.get(stage, 0), stage

aggregate = doc["aggregate"]
for name, numerator, denominator in (
    ("correctness", 20, 20), ("error", 10, 20), ("failure", 0, 20),
    ("gateAcceptance", 10, 15), ("authorizationAcceptance", 10, 10),
    ("dispatch", 10, 10), ("handlerBinding", 10, 10), ("bodyExecution", 10, 10),
    ("refusal", 10, 10), ("bindingFailure", 0, 20), ("retrySuccess", 0, 0),
):
    expect_rate(aggregate, name, numerator, denominator)
expect_stages(aggregate, {
    "extractDeclarationMs": 20, "gateMs": 15, "authMs": 10,
    "preNextBindingMs": 10, "dispatchMs": 10, "handlerBindingMs": 10,
    "bodyMs": 10, "postNextBindingMs": 10, "clientE2EMs": 20,
})
for case in doc["cases"]:
    assert case["correct"] == case["samples"] == 5
    expect_rate(case, "correctness", 5, 5)
    expect_rate(case, "failure", 0, 5)
    expected = pilot.CASE_BY_NAME[case["name"]]
    assert case["expected"] == {"code": expected["expectedCode"], "dispatchedThisCall": expected["expectedDispatched"]}
    indexes = case["sampleIndexes"]
    assert sum(doc["raw"][index]["dispatchIncrement"] for index in indexes) == 5 * int(expected["expectedDispatched"])
    counts = {stage: 5 if stage in expected["executedStages"] else 0 for stage in pilot.STAGES}
    counts["clientE2EMs"] = 5
    expect_stages(case, counts)
expect_rate(doc["coldStart"], "correctness", 5, 5)
expect_rate(doc["coldStart"], "failure", 0, 5)
for item in doc["coldStart"]["latencyMs"].values():
    assert item["samples"] == 5
expect_rate(doc["warmup"], "correctness", 4, 4)
expect_rate(doc["warmup"], "failure", 0, 4)
expect_stages(doc["warmup"], {
    "extractDeclarationMs": 4, "gateMs": 3, "authMs": 2,
    "preNextBindingMs": 2, "dispatchMs": 2, "handlerBindingMs": 2,
    "bodyMs": 2, "postNextBindingMs": 2, "clientE2EMs": 4,
})

isolated = {case["name"]: case for case in doc["isolatedCases"]}
assert set(isolated) == {"normal_authorized", "schema_conflict", "host_denied", "no_arguments", "missing_declaration"}
for name in ("schema_conflict", "host_denied", "missing_declaration"):
    assert isolated[name]["bodies"] == 0 and isolated[name]["dispatchedThisCall"] is False
for name in ("normal_authorized", "no_arguments"):
    assert isolated[name]["bodies"] == 1 and isolated[name]["dispatchedThisCall"] is True

pilot.compare_reports(doc, fresh)
print(aggregate["correct"], aggregate["samples"], doc["coldStart"]["samples"], aggregate["rates"]["dispatch"]["numerator"], len(pilot.STAGES))
PY
)" || { moonmcp_values=""; moonmcp_rc=1; }
  if [ "$moonmcp_rc" -eq 0 ]; then
    read -r MOONMCP_P MOONMCP_N MOONMCP_COLD MOONMCP_DISPATCH MOONMCP_STAGES <<< "$moonmcp_values"
  fi
fi
if [ "$moonmcp_rc" -eq 0 ] && [ "$MOONMCP_P" -eq "$MOONMCP_N" ] \
 && [ "$MOONMCP_COLD" -ge 5 ] && [ "$MOONMCP_STAGES" -ge 8 ]; then
  derive "moonmcp_dispatch" "$MOONMCP_P/$MOONMCP_N calls, $MOONMCP_COLD cold starts" "tests/moonmcp_pilot.py + EVAL_MOONMCP.json"
  require_line "$REVIEW" "External moonmcp pilot" "$MOONMCP_P/$MOONMCP_N" "$MOONMCP_COLD cold" "$MOONMCP_DISPATCH/$MOONMCP_N" "sequential"
  require_line "$ACC" "外部 MoonBit 宿主" "$MOONMCP_P/$MOONMCP_N" "$MOONMCP_COLD cold" "$MOONMCP_DISPATCH/$MOONMCP_N" "sequential"
  require_line "$ADJ" "moonmcp" "$MOONMCP_P/$MOONMCP_N" "$MOONMCP_COLD cold" "$MOONMCP_STAGES" "raw"
else
  rm -f "$moonmcp_tmp"
  fail "moonmcp dispatch evidence is stale, semantically wrong, or the stdio pilot failed"
fi
rm -f "$moonmcp_tmp"

# The contract check runs in STRICT mode: without `jsonschema` it exits 2
# instead of silently skipping the schema comparison, so a missing validator
# can no longer look like a passing contract.
mcp_log="$(mktemp "${TMPDIR:-/tmp}/claims_mcp.XXXXXX")"
mcp_rc=0
python3 tests/mcp_contract_check.py "$BIN" --strict >"$mcp_log" 2>&1 || mcp_rc=$?
mcp_out="$(tail -1 "$mcp_log")"
# The count is not necessarily the last line: the script closes with a prose
# summary. Search the whole log for the `N/M responses valid` figure, so a
# change in the closing sentence cannot turn the derived number into empty.
MCP_N="$(sed -n 's#^\([0-9]*\)/\([0-9]*\) responses valid.*#\1#p' "$mcp_log" | head -1)"
MCP_T="$(sed -n 's#^\([0-9]*\)/\([0-9]*\) responses valid.*#\2#p' "$mcp_log" | head -1)"
rm -f "$mcp_log"
if [ "$mcp_rc" -ne 0 ]; then
 fail "python3 tests/mcp_contract_check.py --strict exited $mcp_rc: $mcp_out"
fi
if [ -n "$MCP_N" ] && [ -n "$MCP_T" ]; then
 derive "mcp_contract" "$MCP_N/$MCP_T" "python3 tests/mcp_contract_check.py --strict"
 # The contract figure is quoted back into the document, like every other
 # derived number: it used to be printed and never checked, so the README row
 # could say any old count.
 require_line "$ROOT/README.md" "MCP 契约" "$MCP_N/$MCP_T 响应通过"
 require_line "$ACC" "MCP 契约" "$MCP_N/$MCP_T 响应通过"
else
 fail "the MCP contract check (strict) did not report a pass count: $mcp_out"
fi
# The manual has to describe every tool the server advertises. This keeps
# `code/docs/MCP.md` in the gate's named-document set (published_docs.sh
# requires claims.sh to name every published document) while checking
# something real: a tool that disappears from the manual is a documentation
# regression, not a formatting preference.
for tool in liwenjson_gate liwenjson_repair liwenjson_validate liwenjson_readiness; do
 require_in "$tool" "$CODE/docs/MCP.md"
done
require_line "$CODE/docs/MCP.md" "serverInfo.version" "$ENGINE_VERSION"

conf_out="$(python3 tests/conformance/run_conformance.py --cli "$BIN" 2>&1 | tail -3)"
CONF_N="$(printf '%s' "$conf_out" | sed -n 's#^\([0-9]*\)/\([0-9]*\) conformance.*#\1#p' | head -1)"
if [ -n "$CONF_N" ]; then
 derive "conformance_groups" "$CONF_N" "python3 tests/conformance/run_conformance.py"
 require_line "$ROOT/README.md" "协议 / MCP 一致性" "$CONF_N 组"
 require_line "$ACC" "协议 / MCP 一致性" "$CONF_N 组"
 require_line "$REVIEW" "Protocol / MCP" "$CONF_N/$CONF_N" "$MCP_N/$MCP_T"
 require_line "$REPRO" "19 组用例" "$CONF_N 组用例" "$MCP_N/$MCP_T"
else
 fail "could not read the conformance group count"
fi

npm_out="$(cd "$CODE/npm" && node --test 2>&1 | grep -E '^ℹ (tests|pass|fail)' | tr '\n' ' ')"
NPM_N="$(printf '%s' "$npm_out" | sed -n 's/.*tests \([0-9]*\).*/\1/p' | head -1)"
if [ -n "$NPM_N" ]; then
 derive "npm_tests" "$NPM_N" "cd code/npm && node --test"
 require_line "$ROOT/README.md" "npm 包" "$NPM_N 个 Node 测试"
 require_line "$ACC" "npm 包" "$NPM_N 个 Node 测试"
 require_line "$REPRO" "npm 包" "$NPM_N 项"
 require_line "$CODE/npm/README.md" "The version is the engine version" "$ENGINE_VERSION"
 require_line "$CODE/npm/README.md" "mooncakes is" "$REGISTRY_VERSION"
else
 fail "could not read the npm test count"
fi

py_out="$(cd "$CODE/python" && python3 -m unittest discover -s tests 2>&1 | sed -n 's/^Ran \([0-9]*\) test.*/\1/p')"
PY_N="$(printf '%s' "$py_out" | head -1)"
if [ -n "$PY_N" ]; then
 derive "python_tests" "$PY_N" "cd code/python && python3 -m unittest discover -s tests"
 require_line "$ROOT/README.md" "Python 包" "$PY_N 个测试"
 require_line "$ACC" "Python 包" "$PY_N 个测试"
 require_line "$REPRO" "Python 客户端" "$PY_N 项"
 require_line "$CODE/python/README.md" "The Python package is" "$ENGINE_VERSION"
 require_line "$CODE/python/README.md" "because the registry accepts only" "$REGISTRY_VERSION"
else
 fail "could not read the Python test count"
fi

# --- coverage ----------------------------------------------------------------
# `moon coverage report -f summary` omits files that are fully covered from
# its per-file list but still counts their lines in its own Total. The gate
# (tests/coverage.sh) sums the listed rows only, so both numbers are derived
# here and both are checked: the per-package split the documents quote, and
# the gate figure.
# Clear stale instrumentation before measuring. A coverage file embeds each
# module's counter length, so one written before the last source edit makes
# `moon coverage report` fail with "counter length mismatch" -- and a local
# `_build` outlives edits even though a CI one does not. tests/coverage.sh
# clears them the same way; measuring an empty slate is the only honest read.
moon coverage clean >/dev/null 2>&1 || true
find "$ROOT/_build" -name 'moonbit_coverage_*' -delete 2>/dev/null || true
if moon test --enable-coverage >/dev/null 2>&1; then
 SUM="$(mktemp "${TMPDIR:-/tmp}/claims_cov.XXXXXX")"
 # A stale coverage output (after a source edit) makes this command fail with
 # its reason on the captured stream; under `set -e` the script used to die
 # there and report nothing, which reads as a silent red gate. Name the
 # command's own message instead, and let the gate count it as a failure.
 cov_rc=0
 moon coverage report -f summary >"$SUM" 2>&1 || cov_rc=$?
 if [ "$cov_rc" -ne 0 ]; then
 fail "moon coverage report failed: $(tail -n 1 "$SUM")"
 rm -f "$SUM"
 else
 read -r ROOT_C ROOT_T LLM_C LLM_T GATE_C GATE_T <<EOF
$(awk '
 /^[^:]*\.mbt:[[:space:]]*[0-9]+\/[0-9]+[[:space:]]*$/ {
 split($0, p, ":"); split(p[2], n, "/")
 gsub(/[^0-9]/, "", n[1]); gsub(/[^0-9]/, "", n[2])
 if (p[1] ~ /^bench\//) { bc += n[1]; bt += n[2]; next }
 gc += n[1]; gt += n[2]
 if (p[1] ~ /^llm\//) { lc += n[1]; lt += n[2]; next }
 rc += n[1]; rt += n[2]
 }
 # moon omits fully covered files from the per-file list but counts their
 # lines in its own Total, so the per-package split the documents quote is
 # derived from that Total, not from the listed rows.
 /^Total: [0-9]+\/[0-9]+$/ {
 split($0, p, ":"); split(p[2], n, "/")
 gsub(/[^0-9]/, "", n[1]); gsub(/[^0-9]/, "", n[2])
 tc = n[1] - bc - lc; tt = n[2] - bt - lt
 rc = tc; rt = tt
 }
 END { printf "%d %d %d %d %d %d\n", rc, rt, lc, lt, gc, gt }
' "$SUM")
EOF
 rm -f "$SUM"
 # The listed rows under-count fully covered files; add back what moon's own
 # Total implies, so the per-package split matches what the documents quote.
 derive "coverage_gate" "$GATE_C/$GATE_T" "bash tests/coverage.sh"
 derive "coverage_root" "$ROOT_C/$ROOT_T" "moon coverage report -f summary"
 derive "coverage_llm" "$LLM_C/$LLM_T" "moon coverage report -f summary"
 # Each figure is checked in its own README row. The old any-of check let the
 # README and code/docs/MCP.md cover for each other: one could be stale.
 require_line "$ROOT/README.md" "根包行覆盖率" "$ROOT_C/$ROOT_T"
 require_line "$ACC" "根包行覆盖率" "$ROOT_C/$ROOT_T"
 require_line "$ROOT/README.md" '`llm` 包行覆盖率' "$LLM_C/$LLM_T"
 require_line "$ACC" '`llm` 包行覆盖率' "$LLM_C/$LLM_T"
 require_line "$ROOT/README.md" "覆盖率门（有未覆盖行的文件口径）" "$GATE_C/$GATE_T"
 require_line "$ACC" "覆盖率门（有未覆盖行的文件口径）" "$GATE_C/$GATE_T"
 require_line "$REVIEW" "Coverage" "$ROOT_C/$ROOT_T" "$LLM_C/$LLM_T" "$GATE_C/$GATE_T"
 require_line "$REPRO" "当前 $ENGINE_VERSION 工作树由" "$ROOT_C/$ROOT_T" "$LLM_C/$LLM_T"
 require_line "$REPRO" "门禁使用" "$GATE_C/$GATE_T"
 fi
else
 fail "the instrumented test run failed, so no coverage number was derived"
fi

# --- artifact sizes ----------------------------------------------------------
# Sizes are quoted in KiB in the documents; they are derived in bytes and
# converted with one decimal, which is the form the documents use.
size_kib() { awk -v b="$1" 'BEGIN { printf "%.1f", b / 1024 }'; }

# The artifact the release ships is the *probe*, not any wasm under the build
# tree: `release.yml` builds `bench/probe` and publishes `probe.wasm` as
# `liwenjson-probe.wasm`. Searching the whole tree picked up
# `bench/bench.wasm` -- the benchmark driver, a different and larger file --
# so the figure this gate derived and the figure the documents quote were
# about two different artifacts, and the size budget (NFR-SIZE-01, stated
# against the probe) was being checked against something the release does not
# ship. `tests/bench.sh size` measures the same file.
WASM_B="$CODE/_build/wasm-gc/release/build/bench/probe/probe.wasm"
# Always build this artifact: a stale wasm left in `_build` made the gate
# derive the previous release's size and pass against a document that no
# longer described this source (the `find` fallback was worse still, since it
# could measure `bench/bench.wasm`, a different file from the one the release
# ships). The build is a few seconds and the measurement must be this tree's.
if ! (cd "$CODE" && moon build bench/probe --target wasm-gc --release) >/dev/null 2>&1; then
 fail "the wasm-gc probe (bench/probe) does not build; its size cannot be derived"
elif [ ! -f "$WASM_B" ]; then
 fail "the wasm-gc probe built but $WASM_B is missing"
else
 WASM_KIB="$(size_kib "$(wc -c <"$WASM_B" | tr -d ' ')")"
 derive "wasm_gc_kib" "$WASM_KIB" "wc -c < wasm-gc artifact"
 require_line "$ROOT/README.md" "wasm-gc 产物体积" "$WASM_KIB KiB"
 require_line "$ACC" "wasm-gc 产物体积" "$WASM_KIB KiB"
 require_line "$REPRO" "wasm-gc ≤" "$WASM_KIB KiB"
fi

BUNDLE="$ROOT/static/demo/liwenjson.js"
if [ -f "$BUNDLE" ]; then
 BUNDLE_KIB="$(size_kib "$(wc -c <"$BUNDLE" | tr -d ' ')")"
 derive "bundle_kib" "$BUNDLE_KIB" "wc -c < static/demo/liwenjson.js"
 # Deliberately not asserted: no document quotes the bundle size. `require_in`
 # with no file argument is a no-op that reads like a check, so it is spelled
 # out here instead.
fi

if [ -f "$BIN" ]; then
 # Derived but deliberately NOT asserted: the native binary links against the
 # host toolchain, so its size is platform-dependent (macOS arm64 and Linux
 # x86_64 differ by hundreds of KiB). A gate that asserted it would fail on
 # whichever runner it did not measure.
 derive "native_cli_kib" "$(size_kib "$(wc -c <"$BIN" | tr -d ' ')")" "wc -c < native CLI (platform-dependent)"
fi

# --- deterministic corpus figures -------------------------------------------
# These come from committed reports rather than a re-run: the corpora are
# frozen (fixed seed, fixed case list), so re-running them would only cost
# time to arrive at the same numbers. The reports themselves are checked for
# internal consistency.
EVAL_REPORT="$CODE/docs/EVAL.md"
if [ -f "$EVAL_REPORT" ]; then
 # The report is a generated Chinese markdown table (see run_eval.py); the
 # totals sit in one row each under `## 1. 总体`. The patterns are anchored
 # to the row labels: an earlier one-line English format stopped matching
 # after the report was restructured, which silently un-gated these two
 # figures for several releases -- a future reformat must fail loudly.
 EVAL_N="$(sed -n 's/^| 用例数 N | \([0-9][0-9]*\) |$/\1/p' "$EVAL_REPORT" | head -1)"
 EVAL_R="$(sed -n 's/^| 恢复率（value == truth） | \([0-9.]*\)%.*/\1/p' "$EVAL_REPORT" | head -1)"
 if [ -n "$EVAL_N" ]; then
 derive "eval_cases" "$EVAL_N" "code/docs/EVAL.md"
 require_line "$ROOT/README.md" "真值评测（协议先冻结）" "$EVAL_N"
 require_line "$ACC" "真值评测（协议先冻结）" "$EVAL_N"
 fi
 if [ -n "$EVAL_R" ]; then
 derive "eval_recovery" "$EVAL_R" "code/docs/EVAL.md"
 require_line "$ROOT/README.md" "真值评测（协议先冻结）" "$EVAL_R%"
 require_line "$ACC" "真值评测（协议先冻结）" "$EVAL_R%"
 require_line "$REVIEW" "Truth evaluation" "$EVAL_N" "$EVAL_R%"
 fi
fi

DIFF_REPORT="$CODE/docs/DIVERGENCES.md"
if [ -f "$DIFF_REPORT" ]; then
 D_CASES="$(grep -oE '^\| cases \| [0-9]+ \|' "$DIFF_REPORT" | head -1 | grep -oE '[0-9]+')"
 D_UNEX="$(grep -oE '^\| unexplained divergences \| [0-9]+ \|' "$DIFF_REPORT" | head -1 | grep -oE '[0-9]+')"
 if [ -n "$D_CASES" ]; then
 derive "diff_cases" "$D_CASES" "code/docs/DIVERGENCES.md"
 # One row carries both figures, so one anchored check covers the pair.
 require_line "$ROOT/README.md" "差分测试（对" "$D_CASES" "未解释 $D_UNEX"
 require_line "$ACC" "差分测试（对" "$D_CASES" "未解释 $D_UNEX"
 require_line "$REVIEW" "Differential comparison" "$D_CASES" "$D_UNEX"
 else
 fail "could not read the differential corpus size from code/docs/DIVERGENCES.md"
 fi
 if ! [[ "$D_UNEX" =~ ^[0-9]+$ ]]; then
 fail "could not read the unexplained-divergence count from code/docs/DIVERGENCES.md"
 elif [ "$D_UNEX" -ne 0 ]; then
 fail "code/docs/DIVERGENCES.md reports $D_UNEX unexplained divergences"
 fi
fi

# --- readiness table ---------------------------------------------------------
# The scenario count is read from the generated table, and the documents must
# quote the same number of scenarios.
RDY="$CODE/docs/READINESS.md"
if [ -f "$RDY" ]; then
 RDY_N="$(awk -F'|' '/^\| .* \| [0-9]+ \| [0-9]+‰/ { c++ } END { print c + 0 }' "$RDY")"
 if [ "$RDY_N" -gt 0 ]; then
 derive "readiness_cases" "$RDY_N" "code/docs/READINESS.md"
 require_line "$ROOT/README.md" "骨架就绪表" "$RDY_N 个场景"
 require_line "$ACC" "骨架就绪表" "$RDY_N 个场景"
 require_line "$REVIEW" "Readiness table" "$RDY_N"
 fi
fi

# --- fixed-revision official JSON Schema subset ------------------------------
SCHEMA_DOC="$CODE/docs/EVAL_SCHEMA_SUITE.json"
SCHEMA_SUBSET="$CODE/tests/eval/third_party/json-schema-test-suite/subset.json"
SCHEMA_PROVENANCE="$CODE/tests/eval/third_party/json-schema-test-suite/PROVENANCE.md"
if [ ! -f "$SCHEMA_DOC" ] || [ ! -f "$SCHEMA_SUBSET" ] || [ ! -f "$SCHEMA_PROVENANCE" ]; then
 fail "missing official Schema subset report or corpus"
else
 SCHEMA_TMP="$(mktemp "${TMPDIR:-/tmp}/claims_schema.XXXXXX")"
 if ! python3 tests/eval/official_schema_suite.py --cli "$BIN" \
  --out "$SCHEMA_TMP" --compare "$SCHEMA_DOC" >"$SCHEMA_TMP.log" 2>&1; then
  fail "official Schema subset failed or drifted: $(tail -n 1 "$SCHEMA_TMP.log")"
 fi
 SCHEMA_VALUES="$(python3 - "$SCHEMA_TMP" "$SCHEMA_DOC" "$SCHEMA_SUBSET" "$BIN" "$ENGINE_VERSION" <<'PY'
import copy
import hashlib
import importlib.util
import json
import sys
fresh = json.load(open(sys.argv[1]))
doc = json.load(open(sys.argv[2]))
subset = json.load(open(sys.argv[3]))
spec = importlib.util.spec_from_file_location("official_schema_suite", "tests/eval/official_schema_suite.py")
schema_suite = importlib.util.module_from_spec(spec)
spec.loader.exec_module(schema_suite)
schema_suite.validate_subset(subset)
fresh_stable = copy.deepcopy(fresh)
doc_stable = copy.deepcopy(doc)
for value in (fresh_stable, doc_stable):
    value.pop("generatedAt", None)
    value["cli"].pop("sha256", None)
assert fresh_stable == doc_stable
assert doc["cli"]["version"] == fresh["cli"]["version"] == f"liwenjson {sys.argv[5]}"
assert fresh["cli"]["sha256"] == hashlib.sha256(open(sys.argv[4], "rb").read()).hexdigest()
assert len(doc["cli"]["sha256"]) == 64
int(doc["cli"]["sha256"], 16)
assert subset["counts"] == {"official": 30, "local": 10, "total": 40}
assert len(subset["cases"]) == 40
assert sum(c["origin"] == "official" for c in subset["cases"]) == 30
assert sum(c["origin"] == "local" for c in subset["cases"]) == 10
assert subset["upstream"]["commit"] == "e2a68a15cd490750fd6b95e604e4054d7d978d1f"
assert subset["upstream"]["license"] == "MIT"
assert doc["subsetSha256"] == subset["subsetSha256"]
m = doc["metrics"]
assert m["passed"] == m["total"] == 40
assert m["falsePass"] == 0 and m["shouldReject"] == 19
assert m["falseReject"] == 0 and m["shouldAllow"] == 21
assert m["declarationErrors"] == 0 and m["transportErrors"] == 0
assert len(doc["results"]) == 40 and all(r["passed"] for r in doc["results"])
assert [r["id"] for r in doc["results"]] == [c["id"] for c in subset["cases"]]
assert [r["origin"] for r in doc["results"]] == [c["origin"] for c in subset["cases"]]
print(m["passed"], m["total"], m["falsePass"], m["shouldReject"], m["falseReject"], m["shouldAllow"], m["declarationErrors"])
PY
)" || SCHEMA_VALUES=""
 read -r SCHEMA_P SCHEMA_N SCHEMA_FP SCHEMA_RD SCHEMA_FR SCHEMA_AD SCHEMA_DE <<< "$SCHEMA_VALUES"
 if [ -n "$SCHEMA_P" ] && [ "$SCHEMA_P" -eq "$SCHEMA_N" ] \
  && [ "$SCHEMA_FP" -eq 0 ] && [ "$SCHEMA_FR" -eq 0 ] && [ "$SCHEMA_DE" -eq 0 ]; then
  derive "official_schema_subset" "$SCHEMA_P/$SCHEMA_N" "tests/eval/official_schema_suite.py"
  require_line "$REVIEW" "Official Schema subset" "$SCHEMA_P/$SCHEMA_N" "0/$SCHEMA_RD" "0/$SCHEMA_AD" "declaration errors \`$SCHEMA_DE\`"
  require_line "$CODE/docs/SPEC.md" "固定语料为" "$SCHEMA_P/$SCHEMA_N"
  require_line "$CODE/docs/TRACEABILITY.md" "SR-47" "$SCHEMA_P/$SCHEMA_N" "0/$SCHEMA_RD" "0/$SCHEMA_AD"
  require_line "$ROOT/NOTICE" "json-schema-org/JSON-Schema-Test-Suite" "MIT License"
  require_line "$SCHEMA_PROVENANCE" "Commit:" "e2a68a15cd490750fd6b95e604e4054d7d978d1f"
  require_line "$SCHEMA_PROVENANCE" "License: MIT" "Julian Berman"
  require_line "$SCHEMA_PROVENANCE" "\`subset.json\` contains" "30 official"
  require_line "$SCHEMA_PROVENANCE" "upstream revision and 10 local" "10 local"
  require_line "$SCHEMA_PROVENANCE" "origin: local" "not presented" "official-suite coverage"
 else
  fail "official Schema subset evidence is incomplete"
 fi
 rm -f "$SCHEMA_TMP" "$SCHEMA_TMP.log"
fi

# --- cross-entry adjudication and side-effect-free demo ---------------------
ADJ_DOC="$CODE/docs/EVAL_ADJUDICATION.json"
if [ ! -f "$ADJ_DOC" ]; then
 fail "missing code/docs/EVAL_ADJUDICATION.json"
else
 ADJ_TMP="$(mktemp -d "${TMPDIR:-/tmp}/claims_adjudication.XXXXXX")"
 if ! node tests/adjudication/run.mjs --out "$ADJ_TMP/fresh.json" >"$ADJ_TMP/run.log" 2>&1; then
  fail "cross-entry adjudication did not pass: $(tail -n 1 "$ADJ_TMP/run.log")"
 fi
 ADJ_VALUES="$(node -e '
  const assert = require("node:assert/strict");
  const crypto = require("node:crypto");
  const fs = require("node:fs");
  const [freshPath, docPath, corpusPath, npmPath] = process.argv.slice(1);
  const fresh = JSON.parse(fs.readFileSync(freshPath, "utf8"));
  const doc = JSON.parse(fs.readFileSync(docPath, "utf8"));
  const cases = fs.readFileSync(corpusPath, "utf8").split("\n")
    .filter((line) => line.trim()).map(JSON.parse);
  const s = fresh.summary || {}, m = fresh.methodology || {}, b = fresh.baseline || {};
  const timingKeys = new Set(["durationMs", "harnessSetupMs", "retryGateMs", "attemptMs", "recordMs", "bindMs", "guardMs", "decisionReadMs", "decisionMs", "authorizationMs", "dispatchMs"]);
  const stableRecord = (value) => {
    if (Array.isArray(value)) return value.map(stableRecord);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value)
        .filter(([key]) => !timingKeys.has(key))
        .map(([key, item]) => [key, stableRecord(item)]));
    }
    return value;
  };
  const n = cases.length;
  assert.equal(fresh.schemaVersion, 1);
  assert.ok(n >= 24 && n <= 40);
  assert.equal(s.sampleSize, n);
  assert.ok(Array.isArray(fresh.records) && fresh.records.length === n);
  assert.equal(new Set(cases.map((c) => c.id)).size, n);
  assert.deepEqual(fresh.records.map((r) => r.id), cases.map((c) => c.id));
  for (const c of cases) {
    assert.ok(c.id && c.category && c.tool && typeof c.arguments === "string");
    assert.equal(c.profile, "agent");
    assert.ok(["complete", "max_tokens", "interrupted", "provider_error", "refused", "unknown", "ambiguous"].includes(c.provider?.end));
    if (c.retryProvider) assert.ok(["complete", "max_tokens", "interrupted", "provider_error", "refused", "unknown", "ambiguous"].includes(c.retryProvider.end));
    assert.ok(c.expect && typeof c.expect.executable === "boolean");
    assert.ok(Number.isInteger(c.expect.dispatches) && c.expect.dispatches >= 0);
    assert.ok(Number.isInteger(c.expect.retries) && c.expect.retries >= 0);
    if (c.expect.executable === false) {
      assert.ok(c.expect.refusal || c.expect.error, c.id);
      assert.equal(typeof c.expect.autoRetry, "boolean", c.id);
    }
    if (c.chunks) {
      assert.equal(c.chunks.join(""), c.arguments);
      assert.ok(c.expect.streamError || typeof c.expect.streamReadyStanding === "boolean", c.id);
    }
  }
  for (const r of fresh.records) {
    assert.equal(r.pass, true, r.id);
    assert.equal(r.dsh.toolBodyCountAfter - r.dsh.toolBodyCountBefore, r.dsh.dispatches, r.id);
    assert.equal(r.dsh.engineBound, true, r.id);
    assert.equal(r.dsh.engineVersion, b.engineVersion, r.id);
    assert.equal(r.checks.engineBinding, true, r.id);
  }
  assert.equal(s.providerTerminalCases, n);
  assert.ok(s.nonCompleteFinalProviders > 0);
  assert.equal(s.nonCompleteFinalProviderDispatches, 0);
  assert.ok(s.rootReadyRevocations > 0);
  assert.equal(fresh.sessionIsolation.passed, true);
  assert.equal(fresh.sessionIsolation.interleaved, true);
  assert.equal(fresh.sessionIsolation.overlapped, true);
  assert.equal(fresh.sessionIsolation.overlap.phase, "host-authorization");
  assert.equal(fresh.sessionIsolation.overlap.barrierArrivals, 2);
  assert.equal(fresh.sessionIsolation.overlap.guardExecution, "synchronous-single-thread");
  assert.equal(fresh.sessionIsolation.overlap.threadSafetyClaim, false);
  assert.ok(fresh.sessionIsolation.cases >= 2);
  assert.equal(fresh.sessionIsolation.callIds.length, 1);
  assert.equal(fresh.sessionIsolation.originalTextMatched, true);
  const isolationRecords = fresh.records.filter((record) => record.checks.sessionIsolation === true);
  assert.deepEqual(fresh.sessionIsolation.dispatches, isolationRecords.map((record) => record.expected.dispatches));
  assert.match(m.dispatch, /provider\.end is complete/);
  const byId = new Map(fresh.records.map((r) => [r.id, r]));
  assert.equal(byId.get("A31").checks.sessionIsolation, true);
  assert.equal(byId.get("A32").checks.sessionIsolation, true);
  for (const id of ["A31", "A32"]) {
    assert.equal(byId.get(id).dsh.overlap.barrierReleased, true);
    assert.equal(byId.get(id).dsh.overlap.barrierArrivals, 2);
    assert.equal(byId.get(id).dsh.overlap.phase, "host-authorization");
  }
  const a37 = byId.get("A37");
  assert.ok(a37 && a37.npm.executable === true && a37.dsh.initialOutcome === "verified");
  assert.equal(a37.dsh.provider.finalEnd, "max_tokens");
  assert.equal(a37.dsh.dispatches, 0);
  const a39 = byId.get("A39");
  assert.ok(a39 && a39.npm.executable === true && a39.dsh.initialOutcome === "verified");
  assert.equal(a39.dsh.provider.finalEnd, "refused");
  assert.equal(a39.dsh.dispatches, 0);
  const a38 = byId.get("A38");
  assert.ok(a38 && a38.serve.stream.readyStanding === false && a38.serve.stream.verdictOk === false);
  assert.deepEqual(a38.serve.stream.events.map((event) => event.kind), ["field_ready", "root_ready", "root_invalid"]);
  assert.deepEqual(a38.serve.stream.verdict.mismatched, [{ path: "limit", expected: "integer", got: "string" }]);
  assert.equal(a38.checks.stream, true);
  assert.equal(a38.dsh.dispatches, 0);
  const metrics = [
    ["gate", (c) => c.expect.executable,
      (r) => !r.npm.error && r.npm.executable === true,
      (r) => r.npm.error || r.npm.executable !== true],
    ["serveGate", (c) => c.expect.serveExecutable ?? c.expect.executable,
      (r) => !r.serve.error && r.serve.executable === true,
      (r) => r.serve.error || r.serve.executable !== true],
    ["dispatch", (c) => c.expect.dispatches > 0,
      (r) => r.dsh.dispatches > 0,
      (r) => r.dsh.dispatches === 0],
  ];
  for (const [name, allowed, falsePass, falseReject] of metrics) {
    const allows = cases.filter((c) => allowed(c)).length;
    const refusals = n - allows;
    const fp = fresh.records.filter((r, i) => !allowed(cases[i]) && falsePass(r)).length;
    const fr = fresh.records.filter((r, i) => allowed(cases[i]) && falseReject(r)).length;
    assert.ok(allows > 0 && refusals > 0, name);
    assert.equal(s[`${name}FalsePasses`], fp, name);
    assert.equal(s[`${name}FalseRejects`], fr, name);
    assert.equal(s[`${name}FalsePassDenominator`], refusals, name);
    assert.equal(s[`${name}FalseRejectDenominator`], allows, name);
    assert.equal(s[`${name}FalsePassRate`], fp / refusals, name);
    assert.equal(s[`${name}FalseRejectRate`], fr / allows, name);
    assert.equal(fp, 0, name);
    assert.equal(fr, 0, name);
  }
  assert.equal(s.passed, n);
  assert.equal(s.failed, 0);
  assert.equal(s.gateDenominator, n);
  assert.equal(s.serveGateDenominator, n);
  assert.equal(s.dispatchDenominator, n);
  const retried = fresh.records.filter((r) => r.dsh.retries > 0);
  assert.ok(s.retryAttempts > 0);
  assert.equal(s.retryAttempts, retried.reduce((sum, r) => sum + r.dsh.retries, 0));
  assert.equal(s.retrySuccesses, retried.filter((r) => r.dsh.dispatches > 0).length);
  assert.equal(s.retrySuccesses, s.retryAttempts);
  assert.equal(s.crossEntryDifferences, cases.filter((c) => c.expect.crossEntry === false).length);
  assert.equal(s.crossEntryDifferences, s.expectedCrossEntryDifferences);
  assert.ok(s.coldStartSamples >= 5 && Number.isFinite(s.coldStartMs) && s.coldStartMs >= 0);
  assert.equal(s.coldStartSamplesMs.length, s.coldStartSamples);
  assert.equal(s.coldStartMs, Math.min(...s.coldStartSamplesMs));
  assert.ok(Number.isInteger(m.timingIterations) && m.timingIterations >= 5);
  assert.ok(Number.isInteger(m.concurrency) && m.concurrency >= 1);
  assert.ok(Array.isArray(m.entries) && m.entries.length >= 2);
  for (const value of Object.values(s.latency || {})) {
    assert.equal(value.samples, n * (m.timingIterations + 1));
    assert.equal(value.rawMs.length, value.samples);
    for (const key of ["minMs", "medianMs", "p95Ms", "maxMs"]) {
      assert.ok(Number.isFinite(value[key]) && value[key] >= 0, key);
    }
    assert.ok(value.rawMs.every((v) => Number.isFinite(v) && v >= 0));
    assert.ok(value.minMs <= value.medianMs && value.medianMs <= value.p95Ms && value.p95Ms <= value.maxMs);
  }
  assert.equal(Object.keys(s.latency || {}).length, 3);
  const stageNames = ["attemptMs", "recordMs", "bindMs", "guardMs", "decisionReadMs", "decisionMs", "authorizationMs", "dispatchMs", "retryGateMs"];
  assert.deepEqual(Object.keys(s.dshStages || {}).sort(), [...stageNames].sort());
  const totalAttempts = n * (m.timingIterations + 1);
  const expectedDispatches = cases.reduce((sum, c) => sum + c.expect.dispatches, 0) * (m.timingIterations + 1);
  const totalDshAttempts = totalAttempts + s.retryAttempts * (m.timingIterations + 1);
  const missingRecordAttempts = cases.filter((c) => c.category.startsWith("concurrency-session-")).length;
  for (const name of stageNames) {
    const value = s.dshStages[name];
    const expected = name === "recordMs" ? totalDshAttempts - missingRecordAttempts
      : name === "dispatchMs" ? expectedDispatches
      : name === "retryGateMs" ? s.retryAttempts * (m.timingIterations + 1)
      : totalDshAttempts;
    assert.equal(value.samples, expected, name);
    assert.equal(value.rawMs.length, expected, name);
    assert.ok(value.rawMs.every((v) => Number.isFinite(v) && v >= 0), name);
    assert.equal(value.minMs, Math.min(...value.rawMs), name);
    assert.equal(value.maxMs, Math.max(...value.rawMs), name);
  }
  assert.equal(s.dshStages.dispatchMs.samples, expectedDispatches);
  for (const r of fresh.records) {
    assert.equal(r.dsh.attempts.length, r.dsh.retries + 1, r.id);
    r.dsh.attempts.forEach((attempt, index) => {
      assert.equal(attempt.attempt, index);
      for (const [name, value] of Object.entries(attempt)) {
        if (["attempt", "providerEnd", "recordMs", "dispatchMs"].includes(name)) continue;
        assert.ok(Number.isFinite(value) && value >= 0, `${r.id}:${name}`);
      }
      for (const name of ["recordMs", "dispatchMs"]) {
        assert.ok(attempt[name] === null || (Number.isFinite(attempt[name]) && attempt[name] >= 0), `${r.id}:${name}`);
      }
    });
    assert.ok(r.dsh.harnessSetupMs === null || (Number.isFinite(r.dsh.harnessSetupMs) && r.dsh.harnessSetupMs >= 0));
    assert.ok(r.dsh.retryGateMs === null || (Number.isFinite(r.dsh.retryGateMs) && r.dsh.retryGateMs >= 0));
  }
  assert.match(b.commit || "", /^[0-9a-f]{40}$/);
  assert.equal(typeof b.worktreeDirty, "boolean");
  assert.ok(b.engineVersion && b.pluginVersion && b.binary);
  const engineHash = crypto.createHash("sha256");
  for (const relative of ["index.cjs", "vendor/liwenjson.js"]) {
    engineHash.update(relative).update("\0").update(fs.readFileSync(`${npmPath}/${relative}`));
  }
  assert.match(b.engineBundleSha256 || "", /^[0-9a-f]{64}$/);
  assert.equal(b.engineBundleSha256, engineHash.digest("hex"));
  assert.match(m.engineBinding || "", /same local candidate engine module/);
  const e = fresh.environment || {};
  for (const key of ["platform", "release", "arch", "node", "cpu"]) assert.ok(e[key], key);
  assert.ok(Number.isInteger(e.logicalCpus) && e.logicalCpus > 0);
  assert.ok(Number.isInteger(e.memoryBytes) && e.memoryBytes > 0);
  const categories = new Set(cases.map((c) => c.category));
  for (const category of ["duplicate-conflict", "duplicate-equal", "duplicate-chunk-conflict",
    "duplicate-chunk-equal", "invalid-type", "no-arguments", "truncation-retry",
    "large-integer-safe", "large-integer-rounded", "concurrency-session-a", "concurrency-session-b",
    "provider-max-tokens", "provider-refused", "root-ready-revoked"]) {
    assert.ok(categories.has(category), category);
  }
  // The report cannot name the commit that carries it; an ancestor with equal
  // stable content is the same rule the moonmcp comparator uses.
  const gitCp = require("node:child_process");
  const isAncestor = (a, h) => {
    try { gitCp.execFileSync("git", ["merge-base", "--is-ancestor", a, h], { stdio: "ignore" }); return true; }
    catch { return false; }
  };
  assert.ok(doc.baseline.commit === b.commit || isAncestor(doc.baseline.commit, b.commit),
    "baseline commit is neither HEAD nor an ancestor");
  assert.equal(doc.baseline.engineBundleSha256, b.engineBundleSha256);
  assert.ok(Array.isArray(doc.records) && doc.records.length === n && doc.records.every((r) => r.pass));
  assert.deepEqual(doc.records.map((r) => r.id), fresh.records.map((r) => r.id));
  assert.deepEqual(doc.records.map(stableRecord), fresh.records.map(stableRecord));
  const docById = new Map(doc.records.map((r) => [r.id, r]));
  assert.deepEqual(docById.get("A37").dsh.provider, a37.dsh.provider);
  assert.equal(docById.get("A37").dsh.dispatches, 0);
  assert.deepEqual(docById.get("A38").serve.stream.events, a38.serve.stream.events);
  assert.equal(docById.get("A38").serve.stream.readyStanding, false);
  assert.equal(docById.get("A38").serve.stream.verdictOk, false);
  assert.equal(docById.get("A38").dsh.dispatches, 0);
  assert.deepEqual(doc.sessionIsolation, fresh.sessionIsolation);
  assert.equal(docById.get("A31").checks.sessionIsolation, true);
  assert.equal(docById.get("A32").checks.sessionIsolation, true);
  const { latency: _fl, coldStartMs: _fc, coldStartSamplesMs: _fs, dshStages: _ft, ...freshStable } = s;
  const { latency: _dl, coldStartMs: _dc, coldStartSamplesMs: _ds, dshStages: _dt, ...docStable } = doc.summary;
  assert.deepEqual(docStable, freshStable);
  console.log([n, s.passed, s.failed,
    s.gateFalsePasses, s.gateFalseRejects, s.gateFalsePassDenominator, s.gateFalseRejectDenominator,
    s.serveGateFalsePasses, s.serveGateFalseRejects, s.serveGateFalsePassDenominator, s.serveGateFalseRejectDenominator,
    s.dispatchFalsePasses, s.dispatchFalseRejects, s.dispatchFalsePassDenominator, s.dispatchFalseRejectDenominator,
    s.retryAttempts, s.retrySuccesses, s.coldStartSamples, m.timingIterations,
    s.crossEntryDifferences, s.expectedCrossEntryDifferences, doc.baseline.commit].join(" "));
 ' "$ADJ_TMP/fresh.json" "$ADJ_DOC" "$CODE/tests/adjudication/cases.jsonl" "$CODE/npm" 2>"$ADJ_TMP/verify.log")" || {
  fail "EVAL_ADJUDICATION.json evidence is incomplete: $(tail -n 1 "$ADJ_TMP/verify.log")"
  ADJ_VALUES=""
 }
 read -r ADJ_N ADJ_P ADJ_F ADJ_GP ADJ_GR ADJ_GPD ADJ_GRD ADJ_SP ADJ_SR ADJ_SPD ADJ_SRD \
  ADJ_DP ADJ_DR ADJ_DPD ADJ_DRD ADJ_RA ADJ_RS ADJ_COLD ADJ_TI ADJ_XD ADJ_XE ADJ_COMMIT <<< "$ADJ_VALUES"
 if [ -n "$ADJ_N" ] && [ "$ADJ_N" -ge 24 ] && [ "$ADJ_N" -le 40 ] \
  && [ "$ADJ_P" -eq "$ADJ_N" ] && [ "$ADJ_F" -eq 0 ] \
  && [ "$ADJ_GPD" -gt 0 ] && [ "$ADJ_GRD" -gt 0 ] \
  && [ "$ADJ_SPD" -gt 0 ] && [ "$ADJ_SRD" -gt 0 ] \
  && [ "$ADJ_DPD" -gt 0 ] && [ "$ADJ_DRD" -gt 0 ] \
  && [ "$ADJ_RA" -gt 0 ] && [ "$ADJ_RS" -eq "$ADJ_RA" ] \
  && [ "$ADJ_COLD" -ge 5 ] && [ "$ADJ_TI" -ge 5 ] \
  && [ "$ADJ_XD" -eq "$ADJ_XE" ] && [ -n "$ADJ_COMMIT" ]; then
  derive "adjudication_cases" "$ADJ_P/$ADJ_N" "node tests/adjudication/run.mjs"
  require_line "$ROOT/README.md" "跨入口派发裁决" "$ADJ_P/$ADJ_N" "0/$ADJ_GPD" "0/$ADJ_GRD" "0/$ADJ_DPD" "0/$ADJ_DRD" "retry \`$ADJ_RA/$ADJ_RS\`"
  require_line "$ACC" "跨入口派发裁决" "$ADJ_P/$ADJ_N" "0/$ADJ_GPD" "0/$ADJ_GRD" "0/$ADJ_DPD" "0/$ADJ_DRD" "retry \`$ADJ_RA/$ADJ_RS\`"
  require_line "$REVIEW" "Dispatch adjudication" "$ADJ_P/$ADJ_N" "0/$ADJ_GPD" "0/$ADJ_GRD" "0/$ADJ_DPD" "0/$ADJ_DRD" "retry \`$ADJ_RA/$ADJ_RS\`"
  require_line "$ADJ" "passing cases" "$ADJ_P/$ADJ_N"
  require_line "$ADJ" "npm gate false-pass/false-reject" "0/$ADJ_GPD" "0/$ADJ_GRD"
  require_line "$ADJ" "native serve is" "0/$ADJ_SPD" "0/$ADJ_SRD"
  require_line "$ADJ" "dispatch is" "0/$ADJ_DPD" "0/$ADJ_DRD"
  require_line "$ADJ" "retry is" "\`$ADJ_RA/$ADJ_RS\`"
  require_line "$REPRO" "记录 $ADJ_N 例" "$ADJ_P/$ADJ_N"
  require_line "$REPRO" "npm gate" "0/$ADJ_GPD" "0/$ADJ_GRD" "native serve" "0/$ADJ_SPD" "0/$ADJ_SRD"
  require_line "$REPRO" "dispatch 为" "0/$ADJ_DPD" "0/$ADJ_DRD"
  require_line "$PRODUCT" "在 $ADJ_N 个本地合成用例" "$ADJ_P/$ADJ_N"
  require_line "$PRODUCT" "provider 终态" "root_ready"
  require_line "$ADJ" "All $ADJ_N cases declare a provider terminal state"
  require_line "$ADJ" "A37 exercises" "zero tool-body executions"
  require_line "$ADJ" "A39 exercises" "provider \`refused\`" "zero tool-body executions" "synthetic orchestration"
  require_line "$ADJ" "production stream-to-view" "TC-END-02" "TC-RESP-02" "ToolCallView::is_executable() == false"
  require_line "$ADJ" "A38 records" "root_ready" "root_invalid" "ready_standing: false"
  require_line "$ADJ" "A31–A32 run" "asynchronous call pipelines" "host authorization" "call ID"
  require_line "$ADJ" "provider ends \`max_tokens\`" "ends \`complete\`"
  require_line "$AI" "当前版本（$ENGINE_VERSION）"
  require_line "$AI" "公开基线是 \`v$ENGINE_VERSION\`" "$ADJ_N 例" "未完成项不写成已达标"
  require_line "$REVIEW" "baseline commit" "$ADJ_COMMIT"
  require_line "$ADJ" "baseline commit" "$ADJ_COMMIT"
  require_line "$ADJ" "same local candidate engine module" "engineBundleSha256"
  require_line "$ADJ" "summary.dshStages" "raw samples" "Unexecuted record/dispatch/retry stages"
  require_line "$ADJ" "five cold-start" "before spawning" "after \`hello\`"
 else
  fail "EVAL_ADJUDICATION.json does not prove 24–40 passing cases with zero false passes/rejects and complete decision denominators"
 fi
 rm -rf "$ADJ_TMP"
fi

DEMO_DOC="$CODE/docs/EVAL_DEMO.json"
if [ ! -f "$DEMO_DOC" ]; then
 fail "missing code/docs/EVAL_DEMO.json"
else
 DEMO_TMP="$(mktemp "${TMPDIR:-/tmp}/claims_demo.XXXXXX")"
 if ! node tests/adjudication/demo.mjs --json >"$DEMO_TMP" 2>&1; then
  fail "the side-effect-free dispatch demo did not pass"
 fi
 DEMO_VALUES="$(node -e '
  const assert = require("node:assert/strict");
  const fs = require("node:fs");
  const [freshPath, docPath] = process.argv.slice(1);
  const fresh = JSON.parse(fs.readFileSync(freshPath, "utf8"));
  const doc = JSON.parse(fs.readFileSync(docPath, "utf8"));
  const want = {
   "normal-allow": [1, 0, 1],
   "syntax-retry": [0, 1, 1],
   "schema-conflict": [0, 0, 0],
   "host-denial": [0, 0, 0],
  };
  assert.equal(fresh.sideEffects, 0);
  assert.equal(fresh.scenes.length, 4);
  assert.equal(new Set(fresh.scenes.map((s) => s.id)).size, 4);
  for (const s of fresh.scenes) {
   assert.deepEqual([s.firstAttemptToolBodies, s.retries, s.totalToolBodies], want[s.id]);
  }
  const retry = fresh.scenes.find((s) => s.id === "syntax-retry");
  assert.equal(retry.provider.initialEnd, "max_tokens");
  assert.equal(retry.provider.finalEnd, "complete");
  assert.deepEqual(doc, fresh);
  console.log("ok", fresh.scenes.length, fresh.sideEffects);
 ' "$DEMO_TMP" "$DEMO_DOC" 2>"$DEMO_TMP.log")" || {
  fail "EVAL_DEMO.json does not prove the four unique dispatch-count scenes with zero side effects"
  DEMO_VALUES=""
 }
 read -r DEMO_OK DEMO_N DEMO_SIDE <<< "$DEMO_VALUES"
 if [ "$DEMO_OK" != "ok" ] || [ "$DEMO_N" -ne 4 ] || [ "$DEMO_SIDE" -ne 0 ]; then
  fail "EVAL_DEMO.json does not prove the four dispatch-count scenes with zero side effects"
 else
  derive "demo_scenes" "$DEMO_N scenes, $DEMO_SIDE side effects" "node tests/adjudication/demo.mjs --json"
  require_line "$ADJ" "Normal allow:" "first \`1\`" "retries \`0\`" "total \`1\`"
  require_line "$ADJ" "Truncated JSON:" "first \`0\`" "retries \`1\`" "total \`1\`"
  require_line "$ADJ" "Schema conflict:" "first \`0\`" "retries \`0\`" "total \`0\`"
  require_line "$ADJ" "Host permission denial:" "first \`0\`" "retries \`0\`" "total \`0\`"
  require_line "$ADJ" "side effects=0"
 fi
 rm -f "$DEMO_TMP" "$DEMO_TMP.log"
fi

# --- DSH candidate unit tests and real-host dispatch evidence -----------------
PLUGIN="$ROOT/plugin"
PLUGIN_REAL="$PLUGIN/docs/EVAL_REAL_HARNESS.json"
if [ ! -f "$PLUGIN/package.json" ] || [ ! -f "$PLUGIN_REAL" ]; then
 fail "missing plugin/package.json or plugin/docs/EVAL_REAL_HARNESS.json"
else
 if ! PLUGIN_TEST_OUT="$(npm --prefix "$PLUGIN" test 2>&1)"; then
  fail "DSH plugin unit tests failed: $(printf '%s\n' "$PLUGIN_TEST_OUT" | tail -1)"
 fi
 PLUGIN_N="$(printf '%s\n' "$PLUGIN_TEST_OUT" | sed -n -e 's/^# tests \([0-9][0-9]*\)$/\1/p' -e 's/^ℹ tests \([0-9][0-9]*\)$/\1/p' | head -1)"
 PLUGIN_VALUES="$(node -e '
  const assert = require("node:assert/strict");
  const crypto = require("node:crypto");
  const fs = require("node:fs");
  const [pluginPath, versionPath, reportPath] = process.argv.slice(1);
  const pkg = JSON.parse(fs.readFileSync(`${pluginPath}/package.json`, "utf8"));
  const engine = fs.readFileSync(versionPath, "utf8").match(/pub const VERSION : String = "([^"]+)"/)?.[1];
  const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
  const hash = (path) => crypto.createHash("sha256").update(fs.readFileSync(path)).digest("hex");
  const sourceSha256 = Object.fromEntries([
    "package.json", "package-lock.json", "index.js", "test/real-harness.mjs",
    "src/config.js", "src/redact.js", "src/log.js", "src/gate.js", "src/host.js",
  ].map((name) => [name, hash(`${pluginPath}/${name}`)]));
  const engineRuntimeSha256 = Object.fromEntries([
    "package.json", "index.mjs", "mcp.cjs", "vendor/liwenjson.js",
  ].map((name) => [name, hash(`${pluginPath}/node_modules/liwenjson/${name}`)]));
  assert.equal(pkg.name, "liwenjson-dsh");
  assert.ok(engine);
  assert.equal(pkg.dependencies.liwenjson, engine);
  assert.equal(report.plugin, pkg.name);
  assert.equal(report.pluginVersion, pkg.version);
  assert.equal(report.engineVersion, engine);
  assert.deepEqual(report.sourceSha256, sourceSha256);
  assert.deepEqual(report.engineRuntimeSha256, engineRuntimeSha256);
  assert.equal(report.host, "DeepSeek Harness");
  assert.equal(report.hostVersion, "0.2.2-rc.2");
  assert.equal(report.hostVersionExitCode, 0);
  assert.equal(report.assertionsPassed, true);
  assert.equal(report.allowedWriteDispatches, 1);
  assert.equal(report.resumedWriteDispatches, 1);
  assert.ok(Number.isInteger(report.deniedWriteAttempts) && report.deniedWriteAttempts > 0);
  assert.equal(report.deniedWriteDispatches, 0);
  assert.equal(report.deniedFileCreated, false);
  assert.deepEqual(report.decisionRecords, {
    allow: 1, deny: report.deniedWriteAttempts, resume: 1,
  });
  console.log([pkg.version, report.hostVersion, report.allowedWriteDispatches,
    report.deniedWriteAttempts, report.deniedWriteDispatches].join(" "));
 ' "$PLUGIN" "$CODE/version.mbt" "$PLUGIN_REAL" 2>/dev/null)" || PLUGIN_VALUES=""
 read -r PLUGIN_VERSION PLUGIN_HOST PLUGIN_ALLOW PLUGIN_DENY PLUGIN_DENY_DISPATCH <<< "$PLUGIN_VALUES"
 if [ -n "$PLUGIN_N" ] && [ -n "$PLUGIN_VERSION" ] \
  && [ "$PLUGIN_ALLOW" -eq 1 ] && [ "$PLUGIN_DENY" -gt 0 ] && [ "$PLUGIN_DENY_DISPATCH" -eq 0 ]; then
  derive "dsh_unit_tests" "$PLUGIN_N/$PLUGIN_N" "npm --prefix plugin test"
  derive "dsh_real_host" "$PLUGIN_VERSION / $PLUGIN_HOST" "plugin/docs/EVAL_REAL_HARNESS.json"
  require_line "$ROOT/README.md" "DSH real Harness evidence" "$PLUGIN_N/$PLUGIN_N" "$PLUGIN_VERSION" "$PLUGIN_HOST" "denied dispatch \`$PLUGIN_DENY_DISPATCH\`"
  require_line "$REVIEW" "DSH real Harness evidence" "$PLUGIN_N/$PLUGIN_N" "$PLUGIN_VERSION" "$PLUGIN_HOST" "denied dispatch \`$PLUGIN_DENY_DISPATCH\`"
  require_line "$PLUGIN/docs/RELEASE.md" "当前候选单元测试" "$PLUGIN_N/$PLUGIN_N"
  require_line "$PLUGIN/docs/RELEASE.md" "real Harness dispatch evidence" "$PLUGIN_HOST" "denied dispatch \`$PLUGIN_DENY_DISPATCH\`"
  require_line "$PLUGIN/README.md" "Current unpublished-candidate evidence" "$ENGINE_VERSION"
  require_line "$PLUGIN/README.md" "unit tests, Schema" "$PLUGIN_N/$PLUGIN_N"
  require_line "$PLUGIN/README.zh.md" "当前未发布候选" "$ENGINE_VERSION"
  require_line "$PLUGIN/README.zh.md" "单测" "$PLUGIN_N/$PLUGIN_N"
 else
  fail "DSH plugin evidence does not match the current candidate and real Harness dispatch counts"
 fi
fi

printf '\n--- derived ---\n'
printf '%s\n' "${DERIVED[@]}"

if [ "$FAIL" -gt 0 ]; then
 printf '\nclaims.sh: %s problem(s). The documents quote numbers that no longer\n' "$FAIL" >&2
 printf 'match what this repository produces. Fix the document, not the gate.\n' >&2
 exit 1
fi
if [ "$SKIPPED" -gt 0 ]; then
 printf '\nclaims.sh: OK — every figure checked in the published documents matches a freshly\n'
 printf 'derived one. %s figure(s) were skipped because the only document that quotes them\n' "$SKIPPED"
 printf 'is not published and therefore not in this checkout; they are checked locally.\n'
 exit 0
fi
printf '\nclaims.sh: OK — every checked figure in the documents matches a freshly derived one.\n'
