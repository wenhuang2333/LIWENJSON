#!/bin/sh
# Verify an installed profile: the row composes, the plugin mounts in a real
# Harness process, the guard surface is reported, and the local suites pass.
#
# Usage: scripts/verify.sh [profile]
# Exits 0 only when every check that can run here passes.
set -eu

here=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd -P)
profile=${1:-liwenjson-gate-test}
dsh=${DSH_BIN:-/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh}
dsh_app=${DSH_APP:-/Applications/DeepSeek Harness.app/Contents/MacOS/DeepSeek Harness}
failures=0
log=${GATE_LOG:-/tmp/liwenjson-gate-verify-$$.jsonl}
patch=$(mktemp "${TMPDIR:-/tmp}/liwenjson-gate-patch.XXXXXX")
trap 'rm -f "$patch" "$log"' EXIT INT TERM

check() {
  if eval "$2"; then
    echo "ok   $1"
  else
    echo "FAIL $1"
    failures=$((failures + 1))
  fi
}

dsh_version=$(ELECTRON_RUN_AS_NODE=1 "$dsh" --version 2>/dev/null || true)
echo "environment: node $(node --version) dsh ${dsh_version:-unknown} \
plugin $(node -p "require('$here/package.json').version") \
engine $(node -p "require('$here/node_modules/liwenjson/package.json').version")"
echo

check "plugin row composes" \
  "ELECTRON_RUN_AS_NODE=1 '$dsh' --profile '$profile' --dump-config | grep -q 'id: liwenjson-gate'"

check "bundle entry exports apply/name/inject" \
  "node -e \"import('$here/index.js').then(m => { if (typeof m.apply !== 'function' || m.name !== 'liwenjson-dsh' || !Array.isArray(m.inject)) process.exit(1) })\""

check "engine resolves from the plugin" \
  "node -e \"const { createRequire } = require('node:module'); const r = createRequire('$here/index.js'); process.exit(typeof r('liwenjson').analyze === 'function' ? 0 : 1)\""

check "unit suite passes" "cd '$here' && node --test test/run.mjs test/loop.mjs test/package-check.mjs test/registry-check.mjs >/dev/null"

check "simulated end-to-end passes" "cd '$here' && node test/e2e-simulated.mjs >/dev/null"

check "documented profile table matches the gate" "cd '$here' && node test/profile-matrix.mjs --check >/dev/null"

check "engine API surface matches the gate" "cd '$here' && node scripts/engine-compat.mjs >/dev/null"

check "declared schema subset is enforced; unsupported is refused" \
  "cd '$here' && node --test test/schema-matrix.mjs >/dev/null"

check "gate stays inside its latency budgets" "cd '$here' && node scripts/bench.mjs >/dev/null"

if [ -n "${CORDIS_PATH:-}" ]; then
  # A Cordis path inside `app.asar` is only readable by Electron's Node mode;
  # plain `node` cannot resolve it.
  case "$CORDIS_PATH" in
    *.asar/*)
      check "real Cordis lifecycle passes" \
        "cd '$here' && CORDIS_PATH='$CORDIS_PATH' ELECTRON_RUN_AS_NODE=1 '$dsh_app' --test test/cordis-lifecycle.mjs >/dev/null"
      ;;
    *)
      check "real Cordis lifecycle passes" \
        "cd '$here' && CORDIS_PATH='$CORDIS_PATH' node --test test/cordis-lifecycle.mjs >/dev/null"
      ;;
  esac
fi

cat >"$patch" <<EOF
- id: liwenjson-gate
  config:
    logPath: "$log"
EOF

# The mount record is written during activation, before any model call, so a
# missing credential still proves the plugin loaded. The run is expected to fail.
ELECTRON_RUN_AS_NODE=1 "$dsh" --profile "$profile" --patch "$patch" "verify mount" >/dev/null 2>&1 || true
check "real harness wrote a guard mount record" \
  "grep -q '\"kind\":\"mount\"' '$log' 2>/dev/null && grep -q '\"surface\":\"tools.guard\"' '$log' 2>/dev/null"

node "$here/scripts/report.mjs" "$log" || failures=$((failures + 1))

if [ "${REAL_HARNESS:-0}" = "1" ]; then
  check "real model tool call executes/denies through the guard" \
    "cd '$here' && node --test test/real-harness.mjs >/dev/null"
else
  echo "skip real model end-to-end (REAL_HARNESS=1 enables it)"
fi

if [ "${TARBALL:-0}" = "1" ]; then
  check "npm tarball installs and composes from an isolated DSH_HOME" \
    "cd '$here' && SKIP_REAL=1 REQUIRE_TRACKED=${REQUIRE_TRACKED:-0} bash scripts/tarball-check.sh >/dev/null"
else
  echo "skip npm tarball gate (TARBALL=1 enables it)"
fi

if [ "${REQUIRE_TRACKED:-0}" = "1" ]; then
  echo "note: REQUIRE_TRACKED=1 makes the tarball gate require every packaged file to be committed"
fi

echo
if [ "$failures" -ne 0 ]; then
  echo "$failures check(s) failed"
  exit 1
fi
echo "all checks passed (profile: $profile)"
