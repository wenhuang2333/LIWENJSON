#!/bin/bash
# TC-C-01 command line smoke test (D11). Every case asserts the exit code and,
# where it matters, the exact output. Run from anywhere:
#
#   bash code/tests/cli_smoke.sh [<liwenjson executable>]
#
# The default executable path is the release native build.
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
FIX="$ROOT/llm/fixtures"
BIN="${1:-$ROOT/_build/native/release/build/cmd/liwenjson/liwenjson.exe}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

pass=0
fail=0
skipped=0

# check_has <name> <expected exit> <needle> <out|err> -- <args...>
# Like `check`, but asserts that one substring appears on the chosen stream,
# which is what `explain` needs: its block is long by design.
check_has() {
  local name="$1" want_rc="$2" needle="$3" stream="$4"
  shift 4
  if [ "$#" -gt 0 ] && [ "$1" = "--" ]; then shift; fi
  local out err rc
  out="$(printf '%s' "$STDIN" | "$BIN" "$@" 2>"$TMP/err")"
  rc=$?
  err="$(cat "$TMP/err")"
  local hay="$out"
  [ "$stream" = err ] && hay="$err"
  if [ "$rc" = "$want_rc" ] && printf '%s' "$hay" | grep -qF -- "$needle"; then
    pass=$((pass + 1))
    printf 'ok   %-34s rc=%s\n' "$name" "$rc"
  else
    fail=$((fail + 1))
    printf 'FAIL %-34s rc=%s (want %s)\n     out=%s\n     err=%s\n' \
      "$name" "$rc" "$want_rc" "$out" "$err"
  fi
}

# check <name> <expected exit> <expected stdout> <expected stderr substring> -- <args...>
# stdin is $STDIN.
check() {
  local name="$1" want_rc="$2" want_out="$3" want_err="$4"
  shift 4
  if [ "$#" -gt 0 ] && [ "$1" = "--" ]; then shift; fi
  local out err rc
  out="$(printf '%s' "$STDIN" | "$BIN" "$@" 2>"$TMP/err")"
  rc=$?
  err="$(cat "$TMP/err")"
  local ok=1
  [ "$rc" = "$want_rc" ] || ok=0
  if [ -n "$want_out" ] && [ "$out" != "$want_out" ]; then ok=0; fi
  if [ -n "$want_err" ] && ! printf '%s' "$err" | grep -qF -- "$want_err"; then ok=0; fi
  if [ "$ok" = 1 ]; then
    pass=$((pass + 1))
    printf 'ok   %-34s rc=%s\n' "$name" "$rc"
  else
    fail=$((fail + 1))
    printf 'FAIL %-34s rc=%s (want %s)\n     stdout=%s\n     stderr=%s\n' \
      "$name" "$rc" "$want_rc" "$out" "$err"
  fi
}

[ -x "$BIN" ] || { echo "error: $BIN not found (build it first)" >&2; exit 2; }

STDIN="{'a':1,}" check "single quotes + trailing comma" 0 '{"a":1}' "" --
STDIN="{'a':1,}" check "report records" 0 '{"a":1}' "R003 1:2 quote normalized to double quote" -- --report
STDIN="{'a':1,}" check "--report" 0 '{"a":1}' "R005 1:7 extra comma removed" -- --report
STDIN='{"a":{"b":[1,2' check "truncated input" 0 '{"a":{"b":[1,2]}}' "" --
STDIN='{"a":1}' check "--check on valid input" 0 '' "" -- --check
STDIN='{"a":1,}' check "--check on flawed input" 1 '' "" -- --check
STDIN='{"a":1,}' check "--strict rejects repairs" 5 '' "E010" -- --strict
STDIN='' check "empty input" 3 '' "E001" --
STDIN='hello world' check "no JSON value" 3 '' "E002" --
STDIN='{"a":1}' check "unknown option" 2 '' "未知选项" -- --bogus
# The command forms the documents use must actually work. `serve --stdio`
# was printed all over the release notes while the CLI rejected it, and
# `liwenjson repair` was read as a filename; both are now real, and these
# cases keep them real.
STDIN='{"id":1,"method":"hello"}' check_has "serve speaks the protocol" 0 '"protocol":1' out -- serve
STDIN='{"id":1,"method":"hello"}' check_has "serve --stdio alias" 0 '"protocol":1' out -- serve --stdio
STDIN='{"a":1,}' check "repair subcommand" 0 '{"a":1}' "" -- repair
STDIN='{"a":1}' check "--stdio needs serve" 2 '' "只对" -- --stdio
STDIN='{"a":1}' check "--help exit code" 0 '' "" -- --help
STDIN='{"a":1} {"b":2}' check "multi-root default" 0 '{"a":1}' "R016" -- --report
STDIN='{"a":1} {"b":2}' check "--multi-root array" 0 '[{"a":1},{"b":2}]' "" -- --multi-root array
STDIN='Here you go: {"a":1}' check "prose rejected by default" 3 '' "E002" --
STDIN='Here you go: {"a":1}' check "--skip-prose" 0 '{"a":1}' "R021 1:1 leading prose skipped" -- --skip-prose --report
STDIN="'ok'" check "skip-prose recovers a repaired scalar root" 0 '"ok"' "" -- --skip-prose
STDIN='42 is the answer' check "skip-prose still refuses scalar-prefixed prose" 3 '' "E002" -- --skip-prose
STDIN='+1' check "value-preserving number is executable" 0 '1' "" -- --for-execution
STDIN='1e' check "incomplete exponent stays lossy" 5 '' "E010" -- --for-execution
STDIN='{"n":1.5}' check "schema gates the default repair path" 5 '' "schema not satisfied" -- --schema '{!n:integer}'
STDIN='{"a":"b' check "unclosed string" 0 '{"a":"b"}' "R010" -- --report
STDIN='[1,null,tru]' check "literal completion" 0 '[1,null,true]' "R012" -- --report

# --help content
if printf '{"a":1}' | "$BIN" --help | grep -qF 'liwenjson [选项] [文件]'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "--help content"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "--help content"
fi

# --version must match `version` in moon.mod (the string is hard-coded in main.mbt)
MOD_VERSION=$(sed -n 's/^version *= *"\(.*\)"/\1/p' "$(dirname "$0")/../moon.mod")
GOT_VERSION=$(printf '{"a":1}' | "$BIN" --version)
if [ "$GOT_VERSION" = "liwenjson $MOD_VERSION" ]; then
  pass=$((pass + 1)); printf 'ok   %-34s %s\n' "--version matches moon.mod" "$GOT_VERSION"
else
  fail=$((fail + 1))
  printf 'FAIL %-34s `liwenjson --version` says "%s" but code/moon.mod says "%s"\n' \
    "--version matches moon.mod" "$GOT_VERSION" "liwenjson $MOD_VERSION"
fi

# Every document that states a version must state the same one. The published
# mooncakes page renders code/README.md (`readme = "README.md"` in moon.mod),
# so a stale string there is the first thing a reader sees; root README.md is
# the repository front page. A mismatch fails loudly and names both strings.
REPO="$(cd "$ROOT/.." && pwd)"
check_doc_version() {
  local label="$1" file="$2" expr="$3" got
  # Some documents are deliberately not published (see `.gitignore`): they live
  # only on the author's machine, so a clean checkout has no such file. Absence
  # is the expected state there, not drift -- but a file that *is* present and
  # states the wrong version is still a failure.
  if [ ! -f "$REPO/$file" ]; then
    skipped=$((skipped + 1))
    printf 'skip %-34s %s is not published\n' "$label" "$file"
    return 0
  fi
  got="$(sed -n "$expr" "$REPO/$file" | head -1)"
  if [ "$got" = "$MOD_VERSION" ]; then
    pass=$((pass + 1)); printf 'ok   %-34s %s=%s\n' "$label" "$file" "$got"
  elif [ -z "$got" ]; then
    fail=$((fail + 1))
    printf 'FAIL %-34s %s states no version; code/moon.mod says "%s"\n' \
      "$label" "$file" "$MOD_VERSION"
  else
    fail=$((fail + 1))
    printf 'FAIL %-34s %s says "%s" but code/moon.mod says "%s"\n' \
      "$label" "$file" "$got" "$MOD_VERSION"
  fi
}
check_doc_version "README version" "README.md" 's/^\*\*版本\*\*：\(.*\)$/\1/p'
check_doc_version "package README version" "code/README.md" \
  's/^| Version | \(.*\) |$/\1/p'
check_doc_version "package README.zh version" "code/README.zh.md" \
  's/^| 版本 | \(.*\) |$/\1/p'
# The delivery document repeats the version in its header prose and in the
# evolution table. Same rule: it must not drift from moon.mod.
check_doc_version "condensed doc version" "产品文档-精简版.md" \
  's/^> \*\*版本\*\*：\([0-9.]*\).*$/\1/p'

# Every `liwenjson <word>` the documents tell a reader to type must be a
# subcommand the CLI actually has. Two counterexamples shipped: the release
# notes advertised `liwenjson serve --stdio`, which the CLI rejected with
# "unknown option", and `liwenjson repair`, which it read as a filename and
# failed with "cannot read repair". No gate compared the documents with the
# CLI's own vocabulary, so both looked correct in a diff and were wrong on a
# judge's machine. The vocabulary is taken from `--help` itself, so a
# subcommand that disappears also fails here.
CLI_SUBCOMMANDS="$("$BIN" --help 2>&1 | sed -n 's/^liwenjson \([a-z][a-z-]*\).*/\1/p' | sort -u)"
DOC_SUBCOMMANDS="$(
  for f in README.md code/README.md code/README.zh.md \
           code/docs/PROTOCOL.md code/docs/INTEGRATIONS.md \
           产品文档-精简版.md; do
    [ -f "$REPO/$f" ] || continue
    grep -oE '(^|`)liwenjson [a-z][a-z0-9-]*([^a-zA-Z0-9._-]|$)' "$REPO/$f" 2>/dev/null
  done | sed -E 's/^.*liwenjson //; s/[^a-z0-9-].*$//' | sort -u
)"
unknown=""
for w in $DOC_SUBCOMMANDS; do
  printf '%s\n' "$CLI_SUBCOMMANDS" | grep -qx "$w" || unknown="$unknown $w"
done
if [ -z "$unknown" ]; then
  pass=$((pass + 1))
  printf 'ok   %-34s %s\n' "documented subcommands exist" "$(echo $DOC_SUBCOMMANDS)"
else
  fail=$((fail + 1))
  printf 'FAIL %-34s the documents name%s but the CLI has no such subcommand\n' \
    "documented subcommands exist" "$unknown"
  printf '     the CLI has: %s\n' "$(echo $CLI_SUBCOMMANDS | tr '\n' ' ')"
fi

# --indent
out="$(printf '%s' '{"a":[1,2]}' | "$BIN" --indent 2)"
expect='{
  "a": [
    1,
    2
  ]
}'
if [ "$out" = "$expect" ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "--indent 2"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "--indent 2" "$out"
fi

# file input
printf '%s' "{'a':1,}" >"$TMP/in.json"
out="$("$BIN" "$TMP/in.json")"
if [ "$out" = '{"a":1}' ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "file argument"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "file argument" "$out"
fi

# missing file
out="$("$BIN" "$TMP/nope.json" 2>"$TMP/err")"; rc=$?
if [ "$rc" = 3 ] && grep -q "nope.json" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "unreadable file" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s\n' "unreadable file" "$rc"
fi

# invalid UTF-8 on stdin
printf '\x7b\x22\xff\x22\x7d' | "$BIN" >/dev/null 2>"$TMP/err"; rc=$?
if [ "$rc" = 3 ] && grep -q "E040" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "invalid UTF-8" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s %s\n' "invalid UTF-8" "$rc" "$(cat "$TMP/err")"
fi

# Every one-shot input path must agree with `repair` about malformed bytes.
# Before this, `explain` and `readiness` used a lossy decode and reported a
# U+FFFD document as exact and executable while `repair` exited 3.
for sub in "explain --policy agent --json" "readiness"; do
  printf '{"s":"\xff"}' | "$BIN" $sub >/dev/null 2>"$TMP/err"; rc=$?
  if [ "$rc" = 3 ] && grep -q "E040" "$TMP/err"; then
    pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "$sub refuses invalid UTF-8" "$rc"
  else
    fail=$((fail + 1)); printf 'FAIL %-34s rc=%s %s\n' "$sub refuses invalid UTF-8" "$rc" "$(cat "$TMP/err")"
  fi
done
# A legal U+FFFD sequence is text, not a decoding failure.
printf '{"s":"\xef\xbf\xbd"}' | "$BIN" explain --policy agent --json >"$TMP/out" 2>"$TMP/err"; rc=$?
if [ "$rc" = 0 ] && grep -q '"exactness":"exact"' "$TMP/out"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "explain accepts legal U+FFFD" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s %s\n' "explain accepts legal U+FFFD" "$rc" "$(cat "$TMP/err")"
fi
# The SSE reader is the same one-shot reader: a bad byte in a data frame is
# E040, not a value with three replacement characters in it.
printf 'event: content_block_start\ndata: {"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"t1","name":"f","input":{}}}\n\nevent: content_block_delta\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"{\\"s\\":\\"\xff\\"}"}}\n\nevent: content_block_stop\ndata: {"type":"content_block_stop","index":0}\n\n' \
  | "$BIN" llm --provider anthropic --sse >/dev/null 2>"$TMP/err"; rc=$?
if [ "$rc" = 3 ] && grep -q "E040" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "llm --sse refuses invalid UTF-8" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s %s\n' "llm --sse refuses invalid UTF-8" "$rc" "$(cat "$TMP/err")"
fi

# depth limit: 600 nested arrays (max_depth 512)
python3 -c "print('['*600 + ']'*600)" >"$TMP/deep.json"
"$BIN" "$TMP/deep.json" >/dev/null 2>"$TMP/err"; rc=$?
if [ "$rc" = 4 ] && grep -q "E020" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "depth limit" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s %s\n' "depth limit" "$rc" "$(cat "$TMP/err")"
fi

# stdin is not required when a file is given, and `-` means stdin
out="$(printf '%s' '{"a":1,}' | "$BIN" -)"
if [ "$out" = '{"a":1}' ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "- reads stdin"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "- reads stdin" "$out"
fi

# --max-loss gates the result before it can be executed (I-1)
printf '%s' '{"a":1,}' | "$BIN" --max-loss exact >/dev/null 2>"$TMP/err"; rc=$?
if [ "$rc" = 5 ] && grep -q "E010" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "--max-loss exact rejects" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s %s\n' "--max-loss exact rejects" "$rc" "$(cat "$TMP/err")"
fi

# a notation-only repair is accepted at `cosmetic`
printf '%s' '{"a":1,}' | "$BIN" --max-loss cosmetic >/dev/null 2>&1; rc=$?
if [ "$rc" = 0 ]; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "--max-loss cosmetic accepts" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s\n' "--max-loss cosmetic accepts" "$rc"
fi

# an invented value is rejected at `cosmetic`
printf '%s' '{"a":"x}' | "$BIN" --max-loss cosmetic >/dev/null 2>&1; rc=$?
if [ "$rc" = 5 ]; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "--max-loss cosmetic rejects" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s\n' "--max-loss cosmetic rejects" "$rc"
fi

# --explain prints severity and the exactness summary
printf '%s' '{"a":1,}' | "$BIN" --explain >/dev/null 2>"$TMP/err"; rc=$?
if [ "$rc" = 0 ] && grep -q "R005 info" "$TMP/err" && grep -q "exactness cosmetic" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "--explain" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s %s\n' "--explain" "$rc" "$(cat "$TMP/err")"
fi

# --batch reads JSONL and reports value, label and codes per line
out="$(printf '%s\n' '{"id":"a","input":"[1,2"}' '{"id":"b","input":"{}"}' | "$BIN" --batch)"
if [ "$(printf '%s' "$out" | head -1)" = '{"id":"a","rc":0,"exactness":"lossy","ambiguous":false,"codes":["R009"],"value":[1,2],"text":"[1,2]"}' ] \
   && [ "$(printf '%s' "$out" | tail -1)" = '{"id":"b","rc":0,"exactness":"exact","ambiguous":false,"codes":[],"value":{},"text":"{}"}' ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "--batch"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "--batch" "$out"
fi

# R022: a re-cased literal is notation, not an invented value
printf '%s' '{"a":True}' | "$BIN" --report 2>"$TMP/err" >/dev/null
if grep -q "^R022 1:6" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "R022 re-cased literal"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "R022 re-cased literal" "$(cat "$TMP/err")"
fi

# liwenjson llm: provider adapters over a recorded event stream
out="$("$BIN" llm --provider anthropic "$FIX/anthropic_parallel.jsonl")"
if [ "$(printf '%s\n' "$out" | grep -c '"index"')" = 3 ] \
   && printf '%s' "$out" | head -1 | grep -q '"name":"search"' \
   && printf '%s' "$out" | tail -1 | grep -q '"path":"/tmp/x"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "llm anthropic"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "llm anthropic" "$out"
fi

# a truncated call is closed and labelled lossy
out="$("$BIN" llm --provider anthropic "$FIX/anthropic_truncated.jsonl")"
if printf '%s' "$out" | grep -q '"exactness":"lossy"' && printf '%s' "$out" | grep -q '"done":true'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "llm truncated is lossy"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "llm truncated is lossy" "$out"
fi

# --sse reads the same events with SSE framing
out="$(sed 's/^/data: /' "$FIX/anthropic_single.jsonl" | awk '{print; print ""}' | "$BIN" llm --sse)"
if printf '%s' "$out" | grep -q '"unit":"celsius"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "llm --sse"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "llm --sse" "$out"
fi

# --follow shows every intermediate value
n="$("$BIN" llm --follow "$FIX/anthropic_single.jsonl" | wc -l | tr -d ' ')"
if [ "$n" -ge 4 ]; then
  pass=$((pass + 1)); printf 'ok   %-34s %s lines\n' "llm --follow" "$n"
else
  fail=$((fail + 1)); printf 'FAIL %-34s %s lines\n' "llm --follow" "$n"
fi

# One id on two blocks: the frames were rewritten upstream, so neither call is
# executable and the id is named on stderr (Windows report §6.9). Two *distinct*
# ids stay executable, which the three-call fixture above already covers.
DUP="$TMP/dup_id.jsonl"
{
  printf '%s\n' \
    '{"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"toolu_dup","name":"read_file","input":{}}}' \
    '{"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"{\"path\":\"/x\"}"}}' \
    '{"type":"content_block_stop","index":0}' \
    '{"type":"content_block_start","index":1,"content_block":{"type":"tool_use","id":"toolu_dup","name":"","input":{}}}' \
    '{"type":"content_block_delta","index":1,"delta":{"type":"input_json_delta","partial_json":"{\"path\":\"/x\"}"}}' \
    '{"type":"content_block_stop","index":1}'
} > "$DUP"
DUP_OUT="$("$BIN" llm --provider anthropic "$DUP" 2>"$TMP/dup_err")"
DUP_RC=$?
# `--follow` had already printed the first call as executable before the second
# block revealed the rewrite, so the corrected verdict must be printed again
# after it -- the last line for a call is the one that counts.
DUP_LAST="$("$BIN" llm --follow --provider anthropic "$DUP" 2>/dev/null |
  grep '"index":0,' | tail -1)"
if [ "$DUP_RC" = 0 ] \
   && [ "$(printf '%s\n' "$DUP_OUT" | grep -c '"end":"ambiguous"')" = 2 ] \
   && [ "$(printf '%s\n' "$DUP_OUT" | grep -c '"executable":false')" = 2 ] \
   && grep -q 'toolu_dup' "$TMP/dup_err" \
   && printf '%s' "$DUP_LAST" | grep -q '"end":"ambiguous"' \
   && printf '%s' "$DUP_LAST" | grep -q '"executable":false'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "llm: one id on two blocks is ambiguous"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s\n     %s\n     %s\n     follow last=%s\n' "llm: one id on two blocks is ambiguous" "$DUP_RC" "$DUP_OUT" "$(cat "$TMP/dup_err")" "$DUP_LAST"
fi

# --- round 5 -----------------------------------------------------------------
# An ambiguous input is repaired by default and flagged.
STDIN='["a" "b"]'
check "ambiguous is flagged" 0 '["a","b"]' "adjacent_strings" -- --explain
# ... and refused when the caller is going to execute the value.
STDIN='["a" "b"]'
check "for-execution refuses E011" 5 "" "E011" -- --for-execution
STDIN='["a" "b"]'
check "reject-ambiguous refuses E011" 5 "" "E011" -- --reject-ambiguous
# A unique reading still passes the execution gate.
STDIN='{"a":1,}'
check "for-execution accepts uniquely" 0 '{"a":1}' "" -- --for-execution
# --retry-hint writes a re-ask prompt to stderr and keeps the exit code.
STDIN='["a" "b"]'
check "retry-hint prompt" 5 "" "Re-emit the arguments as valid JSON" -- --for-execution --retry-hint
STDIN='{"token":"top-secret","path":"/tmp/x'
check_has "retry-hint diagnostic opt-in" 5 "/tmp/x" err -- --for-execution --retry-hint-context
STDIN='["a" "secret"]'
out="$(printf '%s' "$STDIN" | "$BIN" --for-execution --retry-hint 2>"$TMP/err")"
rc=$?
if [ "$rc" = 5 ] && ! grep -qF 'secret' "$TMP/err" && ! grep -qF 'Context:' "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "retry-hint omits raw context" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s\n     %s\n' "retry-hint omits raw context" "$rc" "$(cat "$TMP/err")"
fi
STDIN='["a" "secret"]'
out="$(printf '%s' "$STDIN" | "$BIN" --for-execution 2>"$TMP/err")"
rc=$?
if [ "$rc" = 5 ] && grep -qF 'secret' "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "default diagnostic keeps snippet" "$rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s\n     %s\n' "default diagnostic keeps snippet" "$rc" "$(cat "$TMP/err")"
fi

# --chunk feeds the same document in byte sized pieces.
out="$(printf '%s' '{"a":[1,2,{"b":"x"}]}' | "$BIN" --chunk 1)"
if [ "$out" = '{"a":[1,2,{"b":"x"}]}' ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "--chunk 1"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "--chunk 1" "$out"
fi

# --batch reports the ambiguity flag and the error code per line.
out="$(printf '%s\n' '{"id":"a","input":"[1,2]"}' '{"id":"b","input":"[\"a\" \"b\"]"}' \
  | "$BIN" --batch --for-execution)"
if printf '%s' "$out" | head -1 | grep -q '"rc":0' \
   && printf '%s' "$out" | tail -1 | grep -q '"error_code":"E011"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "--batch error_code"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "--batch error_code" "$out"
fi

# readiness reports a median, a field count and a monotone curve.
out="$(printf '%s' '{"path":"/tmp","old":"x","content":"long enough to matter"}' | "$BIN" readiness)"
if printf '%s' "$out" | head -1 | grep -q '^liwenjson: readiness median' \
   && printf '%s' "$out" | grep -q '^field content ' \
   && printf '%s' "$out" | grep -q '^liwenjson: readiness' ; then
  mono="$(printf '%s' "$out" | head -1 | sed 's/.*curve //')"
  if [ "$(printf '%s' "$mono" | tr ' ' '\n' | sort -n | tr '\n' ' ')" = "$mono " ]; then
    pass=$((pass + 1)); printf 'ok   %-34s\n' "readiness"
  else
    fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "readiness curve not monotone" "$mono"
  fi
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "readiness" "$out"
fi

# A re-ask hint for a non repair error is absent, not empty.
STDIN='{"a":1}'
check "retry-hint absent on success" 0 '{"a":1}' "" -- --for-execution --retry-hint

# llm --text reads the JSON out of a chat answer.
events='{"choices":[{"index":0,"delta":{"content":"Sure: {\"a\":1}"}}]}
{"choices":[{"index":0,"delta":{"content":"{\"b\":"}}]}
{"choices":[{"index":0,"delta":{"content":"2}"},"finish_reason":"stop"}]}'
out="$(printf '%s\n' "$events" | "$BIN" llm --provider openai --text --skip-prose)"
if printf '%s' "$out" | grep -q '"value":{"a":1}' \
   && printf '%s' "$out" | grep -q '"stop_reason":"stop"' \
   && printf '%s' "$out" | grep -q '"end":"complete"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "llm --text"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "llm --text" "$out"
fi

# Text finalisation must preserve parser errors, distinguish absent text from
# JSON null, and read Interrupted after finish. Follow mode must publish a late
# provider verdict even when the content block already completed.
for llm_case in strict_finish strict_finish_batch render_limit_batch text_interrupted_batch text_complete_batch no_text_complete no_text_interrupted text_interrupted text_complete null_complete late_refusal late_error; do
  if python3 - "$BIN" "$llm_case" <<'PY'
import json, subprocess, sys
binary, case = sys.argv[1:]
args = [binary, "llm", "--provider", "openai", "--text"]
if case in ("late_refusal", "late_error"):
    args = [binary, "llm", "--provider", "anthropic", "--follow"]
    events = [
        {"type": "content_block_start", "index": 0,
         "content_block": {"type": "tool_use", "id": "late", "name": "f", "input": {}}},
        {"type": "content_block_delta", "index": 0,
         "delta": {"type": "input_json_delta", "partial_json": '{"a":1}'}},
        {"type": "content_block_stop", "index": 0},
    ]
    if case == "late_refusal":
        events.append({"type": "message_delta", "delta": {"stop_reason": "refusal"}})
    else:
        events.append({"type": "error", "error": {"message": "overloaded"}})
else:
    text, reason = {
        "strict_finish": ('{"a":1', "stop"),
        "strict_finish_batch": ('{"a":1', "stop"),
        "render_limit_batch": ('{"a":1}', "stop"),
        "text_interrupted_batch": ('{"a":1}', None),
        "text_complete_batch": ('{"a":1}', "stop"),
        "no_text_complete": (None, "stop"),
        "no_text_interrupted": (None, None),
        "text_interrupted": ('{"a":1}', None),
        "text_complete": ('{"a":1}', "stop"),
        "null_complete": ("null", "stop"),
    }[case]
    choice = {"delta": {} if text is None else {"content": text}}
    if reason is not None:
        choice["finish_reason"] = reason
    events = [{"choices": [choice]}]
    if case in ("strict_finish", "strict_finish_batch"):
        args.append("--strict")
    if case == "render_limit_batch":
        args.append("--max-output-len=4")
body = "".join(json.dumps(e) + "\n" for e in events)
if case.endswith("_batch"):
    args.append("--batch")
    body = json.dumps({"id": "batch", "events": events}) + "\n"
p = subprocess.run(args, input=body, capture_output=True, text=True)
try:
    if case == "strict_finish":
        assert p.returncode == 5 and "E010" in p.stderr
        assert p.stdout == "", "a failed parse must not emit a success row"
    elif case in ("strict_finish_batch", "render_limit_batch"):
        frame = json.loads(p.stdout)
        code, rc = ("E010", 5) if case == "strict_finish_batch" else ("E023", 4)
        assert p.returncode == 0 and frame["rc"] == rc
        assert code in frame["calls"][0]["error"]
    elif case in ("late_refusal", "late_error"):
        rows = [json.loads(line) for line in p.stdout.splitlines()]
        assert len(rows) == 4, "unchanged updates must stay deduplicated"
        assert rows[-2]["end"] == "complete" and rows[-2]["executable"] is True
        last = rows[-1]
        assert last["index"] == 0 and last["id"] == "late" and last["value"] == {"a": 1}
        assert last["done"] is True and last["executable"] is False
        assert last["end"] == ("refused" if case == "late_refusal" else "provider_error")
        assert p.returncode == (0 if case == "late_refusal" else 4)
        if case == "late_error":
            assert "overloaded" in p.stderr
        else:
            assert last["stop_reason"] == "refusal" and p.stderr == ""
    else:
        rows = [json.loads(line) for line in p.stdout.splitlines()]
        assert p.returncode == 0 and p.stderr == "" and len(rows) == 1
        if case.endswith("_batch"):
            assert rows[0]["rc"] == 0
            rows = rows[0]["calls"]
        expected_value = None if text is None else json.loads(text)
        assert rows[0] == {
            "index": 0, "id": "", "name": "", "done": True, "exactness": "exact",
            "end": "complete" if reason else "interrupted", "stop_reason": reason or "",
            "executable": text is not None and reason == "stop", "value": expected_value,
        }
except (AssertionError, ValueError, KeyError, IndexError) as e:
    print("FAIL", case, "rc=", p.returncode, str(e),
          "stdout=", repr(p.stdout), "stderr=", repr(p.stderr))
    sys.exit(1)
PY
  then
    pass=$((pass + 1)); printf 'ok   %-34s\n' "llm regression: $llm_case"
  else
    fail=$((fail + 1)); printf 'FAIL %-34s\n' "llm regression: $llm_case"
  fi
done

if python3 - "$BIN" <<'PY'
from decimal import Decimal
import json, subprocess, sys
binary = sys.argv[1]
for number in ("0.99999999999999999999", "1e-400", "1e400", "9007199254740993"):
    start = '{"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"n","name":"f","input":{"amount":' + number + '}}}'
    stop = '{"type":"content_block_stop","index":0}'
    for batch in (False, True):
        args = [binary, "llm", "--provider", "anthropic"]
        body = start + '\n' + stop + '\n'
        if batch:
            args.append("--batch")
            body = '{"id":"n","events":[' + start + ',' + stop + ']}\n'
        p = subprocess.run(args, input=body, capture_output=True, text=True)
        assert p.returncode == 0, p.stderr
        result = json.loads(p.stdout, parse_float=Decimal, parse_int=Decimal)
        call = result["calls"][0] if batch else result
        assert call["executable"] is True, call
        assert call["value"]["amount"] == Decimal(number), (number, call)
PY
then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "llm direct numeric input"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "llm direct numeric input"
fi

# llm --batch carries the end reason through the adapter.
out="$(printf '%s\n' '{"id":"t","events":[{"type":"content_block_start","index":0,"content_block":{"type":"tool_use","name":"f"}},{"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":"{\"a\":"}},{"type":"message_delta","delta":{"stop_reason":"max_tokens"}}]}' \
  | "$BIN" llm --provider anthropic --batch)"
if printf '%s' "$out" | grep -q '"end":"max_tokens"' && printf '%s' "$out" | grep -q '"stop_reason":"max_tokens"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "llm --batch max_tokens"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "llm --batch max_tokens" "$out"
fi

# A ping is ignored, a future event type is ignored, neither is an error.
out="$(printf '%s\n' '{"type":"ping"}' '{"type":"future_event"}' '{"type":"message_stop"}' | "$BIN" llm --provider anthropic)"
if [ "$(printf '%s' "$out" | grep -c '"index"')" = 0 ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "llm ignores ping/unknown"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "llm ignores ping/unknown" "$out"
fi

# ---------------------------------------------------------------------------
# liwenjson explain (FR-32, FR-33): one block, and an exit code that says whether
# the value may be executed.
# ---------------------------------------------------------------------------

STDIN='{"name":"Alice","age":18,}'
check_has "explain cosmetic repair" 0 "JSON/SCHEMA POLICY PASSED" out -- explain
check_has "explain prints the repaired value" 0 '"name":"Alice","age":18' out -- explain

STDIN='{"words":["colour" "color"]}'
check_has "explain blocks two readings" 5 "BLOCKED (two readings)" out -- explain --policy execution
check_has "explain prints the retry prompt" 5 "E011" out -- explain --policy execution

STDIN='{"name":"Alice'
check_has "explain refuses a truncated value" 5 "REJECT (a value was changed)" out -- explain
check_has "explain says what the model should change" 5 "Do not truncate string values." out -- explain

STDIN='{"query":"MoonBit","limit":10}'
check_has "explain passes the skeleton" 0 "JSON/SCHEMA POLICY PASSED" out -- explain --schema '{!query:string,!limit:integer}'
STDIN='{"query":"MoonBit"}'
check_has "explain refuses a missing member" 5 "missing limit" out -- explain --schema '{!query:string,!limit:integer}'
check_has "explain reports both readiness numbers" 5 "syntax-ready" out -- explain --schema '{!query:string,!limit:integer}'
STDIN='{"query":"MoonBit"}'
check_has "bad skeleton is a usage error" 2 "E070" err -- explain --schema '{!a:'
check_has "unknown policy is a usage error" 2 "permissive" err -- explain --policy lenient
check_has "unreadable input" 3 "无法读取" err -- explain /nonexistent/liwenjson.json

STDIN='{"query":"MoonBit","limit":10}'
out="$(printf '%s' "$STDIN" | "$BIN" explain --json --schema '{!query:string,!limit:integer}')"
if printf '%s' "$out" | grep -q '"decision":"safe"' &&
   printf '%s' "$out" | grep -q '"schema_satisfied":2' &&
   printf '%s' "$out" | grep -q '"schema_missing":\[\]'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "explain --json carries the plan"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "explain --json carries the plan" "$out"
fi

# `readiness --schema` prints the two fractions next to the field curve.
STDIN='{"a":1,"b":2222222222}'
check_has "readiness --schema" 0 "schema-ready" out -- readiness --schema '{!a:integer,!b:integer}'

# --- 0.6.0: scalar roots, semantic ambiguity, the runtime number -----------
#
# A scalar root is valid JSON (RFC 8259) and has to survive the agent protocol's
# prose skipping, which looks for the first `{` or `[` and finds none. Before
# 0.6.0 every one of these cases was refused with E002.
STDIN='true' check "scalar root (true)" 0 'true' "" --
STDIN='42' check "scalar root (42)" 0 '42' "" --
STDIN='null' check "scalar root (null)" 0 'null' "" --
STDIN='"a"' check "scalar root (string)" 0 '"a"' "" --
STDIN='true' check "scalar root with --skip-prose" 0 'true' "" -- --skip-prose
STDIN='true' check_has "explain: scalar root is valid JSON" 0 '"valid_json":true' out -- explain --json
STDIN='true' check_has "explain: scalar root is safe" 0 '"decision":"safe"' out -- explain --json

# Valid JSON with no single meaning: the distinction the product is about.
STDIN='{"a":"b","a":"c"}'
check_has "dup key is valid_json" 5 '"valid_json":true' out -- explain --json --policy execution
STDIN='{"a":"b","a":"c"}'
check_has "dup key is semantic ambiguity" 5 '"ambiguity":"semantic"' out -- explain --json --policy execution
STDIN='{"a":"b","a":"c"}'
check_has "dup key is blocked" 5 '"execution":"blocked"' out -- explain --json --policy execution
STDIN='{"a":"b","a":"c"}'
check_has "dup key is normalised" 5 '"normalized":true' out -- explain --json --policy execution
STDIN='{"a":1}' check_has "plain JSON is allowed" 0 '"execution":"allowed"' out -- explain --json
STDIN='{"words":["colour" "color"]}'
check_has "adjacent strings are syntactic" 5 '"ambiguity":"syntactic"' out -- explain --json

# `settled` is the runtime number: when the answer arrived, even when the answer
# is no. `schema-ready` is 1000 here because the skeleton is never satisfied.
STDIN='{"limit":"ten","pad":"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"}'
check_has "readiness reports settled" 0 "settled" out -- readiness --schema '{!limit:integer}'
STDIN='{"limit":"ten","pad":"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"}'
check_has "invalid settles before the end" 0 "settled 218/1000" out -- readiness --schema '{!limit:integer}'

# --- 1.0.1: the prose-buffer hint and the channel map -----------------------
#
# `E002` after a skipped prelude has two causes and they need different
# actions: "where the prose ends is undecidable" (a documented boundary) and
# "the end-of-input replay buffer was too small" (a tunable limit). The hint
# names the second one, and `--max-prose-buffer` is the knob it points at.
head -c 70000 /dev/zero | tr '\0' x >"$TMP/prose_overflow.json"
printf 'true' >>"$TMP/prose_overflow.json"
"$BIN" --skip-prose "$TMP/prose_overflow.json" >/dev/null 2>"$TMP/err"; rc=$?
if [ "$rc" = 3 ] && grep -qF "exceeded max_prose_buffer" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "prose overflow hint" "$rc"
else
  fail=$((fail + 1))
  printf 'FAIL %-34s rc=%s (want 3)\n     err=%s\n' "prose overflow hint" "$rc" \
    "$(head -1 "$TMP/err")"
fi

printf 'hello world' >"$TMP/undecidable.json"
"$BIN" --skip-prose "$TMP/undecidable.json" >/dev/null 2>"$TMP/err"; rc=$?
if [ "$rc" = 3 ] && ! grep -qF "max_prose_buffer" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "no hint without overflow" "$rc"
else
  fail=$((fail + 1))
  printf 'FAIL %-34s rc=%s (want 3, no hint)\n' "no hint without overflow" "$rc"
fi

STDIN='{"a":1}' check "--max-prose-buffer accepted" 0 '{"a":1}' "" -- --max-prose-buffer 1024
STDIN='{}' check "--max-prose-buffer rejects 0" 2 '' "正整数" -- --max-prose-buffer 0

# The resource limits are settable from the command line, in both directions:
# the library defaults are the starting point and the caller may tighten or
# loosen them. Each one has to actually bite, not just be accepted.
STDIN='[[[1]]]' check "--max-depth bites" 4 '' "E020" -- --max-depth 2
STDIN='[[[1]]]' check "--max-depth loosens" 0 '[[[1]]]' "" -- --max-depth 4
STDIN='{"a":1}' check "--max-input-len bites" 4 '' "E021" -- --max-input-len 4
STDIN='{"a":"xyzw"}' check "--max-token-len bites" 4 '' "E022" -- --max-token-len 3
STDIN='{}' check "--max-depth rejects out of range" 2 '' "1048576" -- --max-depth 99999999
# A digit string long enough to wrap a 32 bit accumulator must be rejected, not
# accepted as a negative limit.
STDIN='{}' check "--max-input-len rejects a wrapped value" 2 '' "正整数字面量" -- --max-input-len 99999999999

# `explain --json` carries the value and, by default, no second copy of the
# rendered text; `--with-text` asks for it back. The text block always renders
# `Repaired:` because that is its whole point.
out="$(printf '%s' '{"a":1,}' | "$BIN" explain --json)"
if printf '%s' "$out" | grep -q '"text":""' && printf '%s' "$out" | grep -q '"value":{"a":1}'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "explain --json omits text"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "explain --json omits text" "$out"
fi
out="$(printf '%s' '{"a":1,}' | "$BIN" explain --json --with-text)"
if printf '%s' "$out" | grep -qF -- '"text":"{\"a\":1}"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "explain --json --with-text"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "explain --json --with-text" "$out"
fi

# The channel map in README.md names the released version; if the row and
# code/moon.mod drift apart, the mapping table is lying. The first
# `| `vX.Y.Z` |` row wins, so the table must keep the newest release first.
MAP_VERSION="$(
  grep -m1 -o '^| `v[0-9][0-9.]*` |' "$REPO/README.md" | grep -o '[0-9][0-9.]*'
)"
if [ "$MAP_VERSION" = "$MOD_VERSION" ]; then
  pass=$((pass + 1)); printf 'ok   %-34s README=%s\n' "channel map matches moon.mod" "$MAP_VERSION"
else
  fail=$((fail + 1))
  printf 'FAIL %-34s README says "%s" but code/moon.mod says "%s"\n' \
    "channel map matches moon.mod" "$MAP_VERSION" "$MOD_VERSION"
fi

# --- MCP local deployment surface -------------------------------------------
# `mcp` is the product's primary surface; these cases keep the printed client
# configuration and the tool list from drifting away from the server.
cfg="$("$BIN" mcp --print-config=claude)"
if [ "$cfg" = 'claude mcp add liwenjson -- liwenjson mcp' ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "mcp --print-config=claude"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "mcp --print-config=claude" "$cfg"
fi
cfg="$("$BIN" mcp --print-config=cursor)"
if printf '%s' "$cfg" | grep -qF '"command":"liwenjson"' \
   && printf '%s' "$cfg" | grep -qF '"args":["mcp"]'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "mcp --print-config=cursor"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "mcp --print-config=cursor" "$cfg"
fi
if "$BIN" mcp --help 2>&1 | grep -qF 'liwenjson_gate'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "mcp --help names the gate"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "mcp --help names the gate" "$("$BIN" mcp --help 2>&1)"
fi
mcp_init="$(printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"smoke","version":"0"}}}' | "$BIN" mcp)"
if printf '%s' "$mcp_init" | grep -qF '"name":"liwenjson"' \
   && printf '%s' "$mcp_init" | grep -qF '"instructions"' \
   && printf '%s' "$mcp_init" | grep -qF 'business authorization' \
   && printf '%s' "$mcp_init" | grep -qF 'auto_retry' \
   && ! printf '%s' "$mcp_init" | grep -qF 'safe to execute'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "mcp initialize"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "mcp initialize" "$mcp_init"
fi

# --- 1.5 regressions --------------------------------------------------------
# Each of these is a defect that shipped in 1.4.x. They are here, in the
# cheapest gate, because each one is a one-line command away from being
# checked and each one was found by reading rather than by running.

# `--max-repairs` rejected the value its own help text recommends (the bound
# was 64, the documented default 10000).
if printf '{"a":1}' | "$BIN" --max-repairs 10000 >/dev/null 2>&1; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "--max-repairs accepts 10000"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "--max-repairs accepts 10000"
fi
if printf '{"a":1}' | "$BIN" --max-repairs 0 >/dev/null 2>&1; then
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "--max-repairs rejects 0"
else
  pass=$((pass + 1)); printf 'ok   %-34s\n' "--max-repairs rejects 0"
fi

# `--max-prose-buffer=` sliced one character too far, so 65536 silently became
# 5536. The buffer is what bounds the replay of skipped prose, so the effect
# is a refusal on a document that should fit.
if printf '{"a":1}' | "$BIN" --max-prose-buffer=65536 >/dev/null 2>&1; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "--max-prose-buffer=65536 accepted"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "--max-prose-buffer=65536 accepted"
fi

# A multi-byte character straddling the 64 KiB read boundary was decoded as
# two replacement characters. The document is written so that the character
# lands exactly on the boundary.
# `--batch` reads one envelope per line, so the document goes inside one. The
# padding puts the two bytes of e-acute across the 65536-byte read boundary.
python3 - "$BIN" <<'PYEOF'
import json, subprocess, sys
binary = sys.argv[1]

# The reader consumes 65536 bytes at a time, so the multi-byte character has
# to start at byte 65535 *of the stream* -- the batch envelope counts, and
# getting that wrong was how this test first passed against the broken code.
# The padding is therefore solved for, not guessed.
def build(pad_len):
    doc = '{"k":"' + "a" * pad_len + '\u00e9"}'
    # `ensure_ascii=False` matters: the default escapes the character into six
    # ASCII bytes and the test then checks a stream with no multi-byte
    # character in it at all.
    return json.dumps({"id": "edge", "input": doc}, ensure_ascii=False)

pad_len = 0
while True:
    envelope = build(pad_len)
    at = envelope.encode("utf-8").index("\u00e9".encode("utf-8"))
    if at >= 65535:
        break
    pad_len += 65535 - at
envelope = build(pad_len)
at = envelope.encode("utf-8").index("\u00e9".encode("utf-8"))
assert at == 65535, at
assert len(envelope.encode("utf-8")) > 65536, len(envelope.encode("utf-8"))
out = subprocess.run([binary, "--batch"], input=envelope + "\n",
                     capture_output=True, text=True)
if "\ufffd" in out.stdout or "\ufffd" in out.stderr:
    print("FAIL boundary-utf8: replacement character in the output")
    sys.exit(1)
if '"rc":0' not in out.stdout:
    print("FAIL boundary-utf8: the document was not accepted")
    print((out.stdout or out.stderr)[:300])
    sys.exit(1)
sys.exit(0)
PYEOF
if [ "$?" = 0 ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "multi-byte char on the 64 KiB edge"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "multi-byte char on the 64 KiB edge"
fi

# The gate's two channels are different objects: the text channel is a
# summary for the model, `structuredContent` is the payload.
gate_out="$(printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}' '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"liwenjson_gate","arguments":{"text":"{\"a\":1,}"}}}' | "$BIN" mcp | tail -1)"
if printf '%s' "$gate_out" | grep -qF '"structuredContent"' \
   && printf '%s' "$gate_out" | grep -qF 'decision='; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "gate carries a summary and a payload"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "gate carries a summary and a payload" "$gate_out"
fi

# The agent profile is the agent profile: a sentence in front of the
# arguments is not part of the arguments.
if printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}' '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"liwenjson_gate","arguments":{"text":"Here are the args:\n{\"a\":1}"}}}' | "$BIN" mcp | tail -1 | grep -qF '"executable":true'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "agent profile skips prose"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "agent profile skips prose"
fi

# ...and `execution` is not the agent profile.
if printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}' '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"liwenjson_gate","arguments":{"text":"Here are the args:\n{\"a\":1}","profile":"execution"}}}' | "$BIN" mcp | tail -1 | grep -qF '"executable":false'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "execution profile refuses prose"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "execution profile refuses prose"
fi

# Every refusal carries the sentence to send back to the model, and no value.
refusal="$(printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}' '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"liwenjson_gate","arguments":{"text":"{\"a\":1}","schema_json":{"type":"object","properties":{"a":{"type":"string"}},"required":["a"]}}}}' | "$BIN" mcp | tail -1)"
if printf '%s' "$refusal" | grep -qF '"executable":false' \
   && printf '%s' "$refusal" | grep -qF '"prompt"' \
   && printf '%s' "$refusal" | grep -qF '"value":null'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "refusal carries prompt, drops value"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "refusal carries prompt, drops value" "$refusal"
fi

# Two different integers that share a Double are two different values: the
# merge must be recorded as a loss, not as a no-op.
big="$(printf '{"id":9007199254740993,"id":9007199254740992}' | "$BIN" explain --json)"
if printf '%s' "$big" | grep -qF '"exactness":"lossy"' \
   && printf '%s' "$big" | grep -qF '"severity":"warning"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "unsafe-integer merge is lossy"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "unsafe-integer merge is lossy" "$big"
fi

# Two spellings of the same number are the same number: `1` and `1.0` merge
# without losing anything, so the gate must not refuse it.
spelling="$(printf '{"a":1,"a":1.0}' | "$BIN" explain --json)"
if printf '%s' "$spelling" | grep -qF '"severity":"info"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "1 and 1.0 merge as one value"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "1 and 1.0 merge as one value" "$spelling"
fi

# The space form of `--print-config` used to be read as a file name.
if [ "$("$BIN" mcp --print-config claude)" = 'claude mcp add liwenjson -- liwenjson mcp' ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "mcp --print-config claude (space)"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "mcp --print-config claude (space)"
fi
if "$BIN" mcp --print-config bogus >/dev/null 2>&1; then
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "mcp --print-config rejects a typo"
else
  pass=$((pass + 1)); printf 'ok   %-34s\n' "mcp --print-config rejects a typo"
fi

# MCP is a session protocol: a request before the handshake is refused.
if printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | "$BIN" mcp | grep -qF -- '-32002'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "tools/list before initialize"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "tools/list before initialize"
fi

# `--chunk N` drives the one-shot path too. It used to affect only `--batch`,
# so the flag whose whole purpose is to exercise the streaming path never
# touched it.
if [ "$(printf '{"a":1,}' | "$BIN" --chunk 1)" = '{"a":1}' ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "--chunk drives the one-shot path"
else
  fail=$((fail + 1)); printf 'FAIL %-34s %s\n' "--chunk drives the one-shot path" "$(printf '{"a":1,}' | "$BIN" --chunk 1)"
fi

# Conflicting flags are refused, not silently resolved: `--policy` replaces
# the safety knobs, so `--strict --policy permissive` used to drop one of them
# without a word.
conflict_rc=0
"$BIN" --strict --policy permissive </dev/null >/dev/null 2>&1 || conflict_rc=$?
if [ "$conflict_rc" = 2 ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "--strict --policy is refused"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s\n' "--strict --policy is refused" "$conflict_rc"
fi

# ---------------------------------------------------------------------------
# The Schema-gate audit (`marks/审计.md`), end to end.
#
# The audit reproduced wrong-allows through `serve` and the MCP gate. These
# assertions pin the same declarations at the two entry points that are not the
# library: the CLI and `liwenjson mcp`. The library itself is covered by
# `schema_gate_wbtest.mbt`.
# ---------------------------------------------------------------------------

# A bare root declaration is a claim about the value: `string` must refuse 42.
STDIN='42' check "bare root type refuses the wrong kind" 5 '' "schema not satisfied" -- --schema 'string'
STDIN='"42"' check "bare root type allows the right kind" 0 '' "" -- --schema 'string'

# A container's `enum` and its shape are conjunctive: the member is in the
# enumeration but violates `items`.
STDIN='["bad"]' check "container constraint does not skip items" 5 '' "schema not satisfied" -- --schema '[integer](enum:[[1],["bad"]])'
STDIN='[1]' check "container constraint allows the satisfying element" 0 '' "" -- --schema '[integer](enum:[[1],["bad"]])'

# The MCP gate, both field orders of `const`/`enum`: the same input, the same
# verdict. This is the audit's headline reproducer.
mcp_gate() {
  printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}' \
    "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"liwenjson_gate\",\"arguments\":{\"text\":\"{\\\"mode\\\":\\\"write\\\"}\",\"schema_json\":$1}}}" \
    | "$BIN" mcp | tail -1
}
for order in \
  '{"type":"object","properties":{"mode":{"type":"string","const":"read","enum":["read","write"]}},"required":["mode"]}' \
  '{"type":"object","properties":{"mode":{"type":"string","enum":["read","write"],"const":"read"}},"required":["mode"]}'
do
  if mcp_gate "$order" | grep -qF '"executable":false'; then
    pass=$((pass + 1)); printf 'ok   %-34s\n' "mcp const/enum order independent"
  else
    fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "mcp const/enum order independent" "$(mcp_gate "$order")"
  fi
done

# The gate allows what the declaration admits, in both orders.
for order in \
  '{"type":"object","properties":{"mode":{"type":"string","const":"read","enum":["read","write"]}},"required":["mode"]}' \
  '{"type":"object","properties":{"mode":{"type":"string","enum":["read","write"],"const":"read"}},"required":["mode"]}'
do
  if printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}' \
    "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"liwenjson_gate\",\"arguments\":{\"text\":\"{\\\"mode\\\":\\\"read\\\"}\",\"schema_json\":$order}}}" \
    | "$BIN" mcp | tail -1 | grep -qF '"executable":true'; then
    pass=$((pass + 1)); printf 'ok   %-34s\n' "mcp const/enum allows read"
  else
    fail=$((fail + 1)); printf 'FAIL %-34s\n' "mcp const/enum allows read"
  fi
done

# `liwenjson_repair` reads the declaration instead of silently accepting it: an
# unsupported keyword is `E070` and a violating document is refused.
repair_out="$(printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}' '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"liwenjson_repair","arguments":{"text":"{\"a\":1}","schema_json":{"$ref":"#/definitions/a"}}}}' | "$BIN" mcp | tail -1)"
if printf '%s' "$repair_out" | grep -qF 'E070'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "mcp repair refuses an unsupported keyword"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "mcp repair refuses an unsupported keyword" "$repair_out"
fi
repair_out="$(printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}' '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"liwenjson_repair","arguments":{"text":"{\"mode\":\"write\"}","schema_json":{"type":"object","properties":{"mode":{"type":"string","const":"read"}},"required":["mode"]}}}}' | "$BIN" mcp | tail -1)"
if printf '%s' "$repair_out" | grep -qF 'E070'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "mcp repair refuses a violating document"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "mcp repair refuses a violating document" "$repair_out"
fi

# A schema deep enough to exhaust the stack is refused, not crashed.
deep_schema="$(python3 -c 'print("[" * 400 + "]" * 400)')"
deep_rc=0
printf '{"a":1}' | "$BIN" explain --json --schema "$deep_schema" >/dev/null 2>&1 || deep_rc=$?
if [ "$deep_rc" -lt 128 ]; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "deep declaration refused, not crashed"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     rc=%s\n' "deep declaration refused, not crashed" "$deep_rc"
fi

# --- 1.5.2 regressions -------------------------------------------------------
# Each of these shipped in 1.5.1 and is one command away from being checked.
# `test/live_model_audit_v2.py` exercises the same behaviours against a real
# provider; these keep the cheapest gate honest without a network.

# A numeric bound past 2^53 is compared exactly, not folded onto a double.
gate_json() { # <text> <schema-json>
  printf '%s\n' "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"analyze\",\"params\":{\"text\":$1,\"schema_json\":$2}}" \
    | "$BIN" serve | tail -1
}
g="$(gate_json '"{\"n\":9007199254740993}"' '{"type":"object","properties":{"n":{"type":"number","maximum":9007199254740992}},"required":["n"]}')"
if printf '%s' "$g" | grep -qF '"executable":false'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "2^53 bound refuses its neighbour"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "2^53 bound refuses its neighbour" "$g"
fi
g="$(gate_json '"{\"n\":9007199254740992}"' '{"type":"object","properties":{"n":{"type":"number","maximum":9007199254740992}},"required":["n"]}')"
if printf '%s' "$g" | grep -qF '"executable":true'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "2^53 bound allows its own value"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "2^53 bound allows its own value" "$g"
fi

# `minLength` counts code points: one emoji is one character.
g="$(gate_json '"{\"s\":\"\ud83d\ude00\"}"' '{"type":"object","properties":{"s":{"type":"string","maxLength":1}},"required":["s"]}')"
if printf '%s' "$g" | grep -qF '"executable":true'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "maxLength counts code points"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "maxLength counts code points" "$g"
fi

# A closed object refuses an undeclared member, and accepts its own.
g="$(gate_json '"{\"query\":\"MoonBit\",\"x\":1}"' '{"type":"object","properties":{"query":{"type":"string"}},"required":["query"],"additionalProperties":false}')"
if printf '%s' "$g" | grep -qF '"executable":false'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "additionalProperties:false closes the object"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "additionalProperties:false closes the object" "$g"
fi

# `format` is refused instead of silently unchecked.
if printf '%s' '{"a":"x"}' | "$BIN" explain --json --schema_json '{"type":"object","properties":{"a":{"type":"string","format":"email"}}}' >/dev/null 2>&1; then
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "format is refused, not ignored"
else
  pass=$((pass + 1)); printf 'ok   %-34s\n' "format is refused, not ignored"
fi

# The refusal says whether an automatic retry is safe.
g="$(printf '%s' '{"mode":"write"}' | "$BIN" explain --json --schema '{!mode:string(enum:["read"])}' 2>&1)"
if printf '%s' "$g" | grep -qF '"kind":"schema_or_intent"' \
   && printf '%s' "$g" | grep -qF '"auto_retry":false'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "an intent conflict is not auto-retryable"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "an intent conflict is not auto-retryable" "$g"
fi
g="$(printf '%s' '{"a":' | "$BIN" explain --json 2>&1)"
if printf '%s' "$g" | grep -qF '"kind":"syntax"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "a truncation is auto-retryable"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "a truncation is auto-retryable" "$g"
fi

# The gate never claims business authorization, and says so in the label.
g="$(printf '%s' '{"a":1}' | "$BIN" explain --json 2>&1)"
if printf '%s' "$g" | grep -qF '"business_authorized":false' \
   && printf '%s' "$g" | grep -qF 'JSON/SCHEMA POLICY PASSED'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "the gate claims no authorization"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "the gate claims no authorization" "$g"
fi

# A filtered provider answer is not executable.
if printf 'data: {"choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"function":{"name":"f","arguments":"{}"}}]}}]}\n\ndata: {"choices":[{"index":0,"delta":{},"finish_reason":"content_filter"}]}\n\n' \
     | "$BIN" llm --provider openai --sse 2>/dev/null | grep -qF '"executable":false'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "a filtered call is not executable"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "a filtered call is not executable"
fi

# `[DONE]` ends a stream without losing the call.
done_out="$(printf 'data: {"choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"id":"c","function":{"name":"f","arguments":"{\\"a\\":1}"}}]}}]}\n\ndata: {"choices":[{"index":0,"delta":{},"finish_reason":"tool_calls"}]}\n\ndata: [DONE]\n\n' \
     | "$BIN" llm --provider openai --sse 2>&1)"
if printf '%s' "$done_out" | grep -qF '"name":"f"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "[DONE] keeps the calls before it"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "[DONE] keeps the calls before it" "$done_out"
fi

# A Responses stream read by the Chat Completions reader is refused by name.
resp_out="$(printf 'data: {"type":"response.output_item.added","item":{"type":"function_call"}}\n\n' \
     | "$BIN" llm --provider openai --sse 2>&1)"
if printf '%s' "$resp_out" | grep -qF 'openai-responses'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "a Responses stream names its reader"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "a Responses stream names its reader" "$resp_out"
fi

# And the right reader reads it.
resp_ok="$(printf 'data: {"type":"response.output_item.added","output_index":0,"item":{"id":"fc","type":"function_call","call_id":"c","name":"f","arguments":""}}\n\ndata: {"type":"response.function_call_arguments.delta","item_id":"fc","output_index":0,"delta":"{\\"a\\":1}"}\n\ndata: {"type":"response.function_call_arguments.done","item_id":"fc","output_index":0,"arguments":"{\\"a\\":1}"}\n\ndata: {"type":"response.completed","response":{"status":"completed"}}\n\n' \
     | "$BIN" llm --provider openai-responses --sse 2>&1)"
if printf '%s' "$resp_ok" | grep -qF '"value":{"a":1}'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "the Responses reader reads a Responses stream"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "the Responses reader reads a Responses stream" "$resp_ok"
fi

# A discovery probe is answered before the handshake. Claude Code 2.1.308
# sends `server/discover` first; refusing it with "not initialized" answers a
# question that needs no session with an error (audit 8.3).
disc="$(printf '{"jsonrpc":"2.0","id":"probe-1","method":"server/discover","params":{}}\n' | "$BIN" mcp 2>&1 | tail -1)"
if printf '%s' "$disc" | grep -qF '"serverInfo"' && printf '%s' "$disc" | grep -qF '"tools"'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "server/discover is answered"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "server/discover is answered" "$disc"
fi

# A malformed JSON-RPC envelope is refused.
rpc_bad="$(printf '{"jsonrpc":"1.0","id":1,"method":"ping"}\n' | "$BIN" mcp 2>&1 | tail -1)"
if printf '%s' "$rpc_bad" | grep -qF '"code":-32600'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "a malformed JSON-RPC envelope is refused"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n     %s\n' "a malformed JSON-RPC envelope is refused" "$rpc_bad"
fi

# ---------------------------------------------------------------------------
# 2026-11-20 audit regressions (CLI: P0-01..P0-04, P0-08, P1-04).
#
# Each case below is a bug that shipped: batch answered nothing until stdin
# closed, `--batch --schema` ignored the declaration, `llm --strict` waved a
# trailing comma through as executable, `--policy` silently overrode an
# explicit safety option, a batch line that was not UTF-8 became a document
# full of U+FFFD, and a closed stdout was reported as success.
# ---------------------------------------------------------------------------

# P0-04: `--policy` and an explicit safety option both answer the same
# question; the parse layer refuses the pair (exit 2) instead of letting the
# profile silently win. Both orders, and a per-flag name in the message.
STDIN='{"a":"x}' check "policy vs --for-execution" 2 '' "--for-execution also sets one of them" -- --for-execution --policy permissive
STDIN='{"a":"x}' check "policy conflict in either order" 2 '' "--for-execution also sets one of them" -- --policy permissive --for-execution
STDIN='{"a":"x}' check "policy vs --reject-ambiguous" 2 '' "--reject-ambiguous also sets one of them" -- --reject-ambiguous --policy permissive
STDIN='{"a":"x}' check "policy vs --max-input-len" 2 '' "--max-input-len also sets one of them" -- --max-input-len 4 --policy permissive
# The refusal must not become over-rejection: a profile alone and an explicit
# safety knob alone are both legitimate.
STDIN='{"a":1}' check "policy alone is accepted" 0 '{"a":1}' "" -- --policy permissive
STDIN='{"a":1}' check "explicit knob alone is accepted" 0 '{"a":1}' "" -- --max-depth 700

# P0-02: `--batch --schema` must apply the same gate as one document. The row
# is rc 5 / E070 and carries no value; the process itself keeps running (0).
STDIN='{"id":"schema","input":"{\"a\":\"wrong\"}"}' check_has "batch --schema row rc" 0 '"rc":5' out -- --batch --schema '{!a:integer}'
STDIN='{"id":"schema","input":"{\"a\":\"wrong\"}"}' check_has "batch --schema row E070" 0 '"error_code":"E070"' out -- --batch --schema '{!a:integer}'
STDIN='{"id":"ok","input":"{\"a\":1}"}' check "batch --schema accepts own value" 0 '{"id":"ok","rc":0,"exactness":"exact","ambiguous":false,"codes":[],"value":{"a":1},"text":"{\"a\":1}"}' "" -- --batch --schema '{!a:integer}'

# P0-01: batch answers each line while stdin is still open. `println` buffered
# until exit, so an interactive harness saw nothing for an entire corpus.
if python3 - "$BIN" <<'PY'
import json, select, subprocess, sys
p = subprocess.Popen([sys.argv[1], "--batch"], stdin=subprocess.PIPE,
                     stdout=subprocess.PIPE, stderr=subprocess.PIPE)
try:
    rows = []
    for i in range(2):
        p.stdin.write((json.dumps({"id": "live-%d" % i, "input": "{}"}) + "\n").encode())
        p.stdin.flush()
        if not select.select([p.stdout], [], [], 2.0)[0]:
            sys.exit(1)
        rows.append(json.loads(p.stdout.readline().decode()))
    ok = ([r["id"] for r in rows] == ["live-0", "live-1"]
          and all(r["rc"] == 0 for r in rows))
    sys.exit(0 if ok else 1)
finally:
    if p.poll() is None:
        p.kill()
    p.wait()
PY
then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "batch answers before stdin closes"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "batch answers before stdin closes"
fi

# P0-03: `llm --strict` must not report a repairable answer as executable.
# The old path rebuilt the options from `for_llm()` and dropped `--strict`,
# so `{"a":1,}` came back executable=true / exactness=cosmetic and exit 0.
if python3 - "$BIN" <<'PY'
import json, subprocess, sys
events = [
    {"choices": [{"index": 0, "delta": {"tool_calls": [{"index": 0, "type": "function", "function": {"name": "f", "arguments": ""}, "id": "c"}]}}]},
    {"choices": [{"index": 0, "delta": {"tool_calls": [{"index": 0, "function": {"arguments": "{\"a\":1,}"}}]}}]},
    {"choices": [{"index": 0, "delta": {}, "finish_reason": "tool_calls"}]},
]
data = "".join(json.dumps(e) + "\n" for e in events).encode()
p = subprocess.run([sys.argv[1], "llm", "--provider", "openai", "--strict"],
                   input=data, capture_output=True)
ok = (p.returncode == 5 and b"E010" in p.stderr
      and b'"executable":true' not in p.stdout)
sys.exit(0 if ok else 1)
PY
then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "llm --strict refuses a repair"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "llm --strict refuses a repair"
fi

# P0-03: the same document with the same options must produce the same exit
# code on the adapter path; a resource limit is 4, not the blanket 3 the old
# catch used.
if python3 - "$BIN" <<'PY'
import json, subprocess, sys
events = [
    {"type": "content_block_start", "index": 0,
     "content_block": {"type": "tool_use", "id": "c", "name": "f"}},
    {"type": "content_block_delta", "index": 0,
     "delta": {"type": "input_json_delta", "partial_json": "{\"a\":[[1]]}"}},
    {"type": "content_block_stop", "index": 0},
]
data = "".join(json.dumps(e) + "\n" for e in events).encode()
p = subprocess.run([sys.argv[1], "llm", "--provider", "anthropic", "--max-depth", "1"],
                   input=data, capture_output=True)
sys.exit(0 if p.returncode == 4 else 1)
PY
then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "llm --max-depth exits 4"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "llm --max-depth exits 4"
fi

# P0-08: a batch line that is not valid UTF-8 is a structured error (E040),
# never a document whose bytes were replaced by U+FFFD.
bad_utf8="$(printf '{"id":"bad","input":"\xff"}\n' | "$BIN" --batch 2>"$TMP/err")"
bad_rc=$?
if [ "$bad_rc" = 0 ] && printf '%s' "$bad_utf8" | grep -qF '"error_code":"E040"' \
   && printf '%s' "$bad_utf8" | grep -qF '"rc":3'; then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "batch refuses invalid UTF-8 bytes"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s out=%s\n' "batch refuses invalid UTF-8 bytes" "$bad_rc" "$bad_utf8"
fi
# A *legal* U+FFFD is a character, not a decoding failure, and must be
# accepted: strictness is about malformed bytes, not about the replacement
# character appearing in the text.
if python3 - "$BIN" <<'PY'
import json, subprocess, sys
line = json.dumps({"id": "ok", "input": "\"\ufffd\""}) + "\n"
p = subprocess.run([sys.argv[1], "--batch"], input=line.encode(), capture_output=True)
row = json.loads(p.stdout.decode().splitlines()[0])
sys.exit(0 if p.returncode == 0 and row["rc"] == 0 and row["value"] == "\ufffd" else 1)
PY
then
  pass=$((pass + 1)); printf 'ok   %-34s\n' "batch accepts a legal U+FFFD"
else
  fail=$((fail + 1)); printf 'FAIL %-34s\n' "batch accepts a legal U+FFFD"
fi

# P1-04: a closed stdout is a failure with a message, not silent success, on
# both the batch and the single document path.
printf '{"id":"x","input":"{}"}\n' | "$BIN" --batch >&- 2>"$TMP/err"
closed_rc=$?
if [ "$closed_rc" != 0 ] && grep -qF "cannot open stdout for writing" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "closed stdout fails (batch)" "$closed_rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s err=%s\n' "closed stdout fails (batch)" "$closed_rc" "$(cat "$TMP/err")"
fi
printf '{"a":1}' | "$BIN" >&- 2>"$TMP/err"
closed_rc=$?
if [ "$closed_rc" != 0 ] && grep -qF "cannot open stdout for writing" "$TMP/err"; then
  pass=$((pass + 1)); printf 'ok   %-34s rc=%s\n' "closed stdout fails (single)" "$closed_rc"
else
  fail=$((fail + 1)); printf 'FAIL %-34s rc=%s err=%s\n' "closed stdout fails (single)" "$closed_rc" "$(cat "$TMP/err")"
fi

# P2-01: the renderer's output budget is a CLI knob (positive integer, exit 2
# when it is not) and an over-budget render is a resource-limit error (E023,
# exit 4), not a truncated success.
STDIN='{"a":1}' check "output budget zero is a usage error" 2 '' "--max-output-len" -- --max-output-len 0
STDIN='{"a":1}' check "output budget rejects non-numeric" 2 '' "--max-output-len" -- --max-output-len abc
STDIN='{"a":"abcdef"}' check "output budget refuses a render" 4 '' "E023" -- --max-output-len 4

if [ "$skipped" -gt 0 ]; then
  printf '\n%d passed, %d failed, %d skipped (document not published)\n' \
    "$pass" "$fail" "$skipped"
else
  printf '\n%d passed, %d failed\n' "$pass" "$fail"
fi

[ "$fail" = 0 ]
