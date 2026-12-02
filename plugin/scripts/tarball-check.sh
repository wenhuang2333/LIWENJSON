#!/bin/sh
# Release gate for the npm artifact itself (review §10 item 3): pack the real
# tarball, prove the files whitelist, install it into a throwaway DSH_HOME, and
# optionally run the real Harness end-to-end against that isolated install.
#
# Usage: scripts/tarball-check.sh
# Env: DSH_BIN, GATEWAY_BASE, GATEWAY_API_KEY, SKIP_REAL=1, REQUIRE_TRACKED=1
set -eu

here=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd -P)
dsh=${DSH_BIN:-/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh}
gateway=${GATEWAY_BASE:-http://127.0.0.1:3425/v1}
tmp=$(mktemp -d "${TMPDIR:-/tmp}/liwenjson-tarball.XXXXXX")
trap 'rm -rf "$tmp"' EXIT INT TERM
failures=0

check() {
  if eval "$2"; then
    echo "ok   $1"
  else
    echo "FAIL $1"
    failures=$((failures + 1))
  fi
}

version=$(node -p "require('$here/package.json').version")
name=$(node -p "require('$here/package.json').name")
(cd "$here" && npm pack --pack-destination "$tmp" >/dev/null 2>&1)
tgz="$tmp/$name-$version.tgz"

check "npm pack produced $name-$version.tgz" "test -f '$tgz'"

list="$tmp/files.txt"
tar -tzf "$tgz" >"$list"
mkdir "$tmp/unpacked"
tar -xzf "$tgz" -C "$tmp/unpacked"

check "packaged links, versions, locales, and source-only instructions are valid" \
  "node '$here/scripts/package-check.mjs' '$tmp/unpacked/package'"

missing=0
for path in \
  index.js src/host.js src/gate.js src/config.js src/log.js src/redact.js src/loop.js cordis.patch.yml \
  package.json README.md README.zh.md docs/CHANGELOG.md docs/MIGRATION.md \
  docs/DETAIL.md docs/RELEASE.md docs/EVAL_REAL_HARNESS.json locale/en.json locale/zh.json icon.png LICENSE NOTICE
do
  if ! grep -qx "package/$path" "$list"; then
    echo "     missing from tarball: $path"
    missing=$((missing + 1))
  fi
done
check "runtime/docs/locale files are all in the tarball" "test '$missing' -eq 0"

leaked=$(grep -E '^package/(test|scripts|node_modules)/|^package/PRODUCT\.md$|publishToken' "$list" || true)
check "no tests, scripts, workspace docs, or credentials leaked" "test -z '$leaked'"

if [ "${REQUIRE_TRACKED:-0}" = "1" ]; then
  repo=$(git -C "$here" rev-parse --show-toplevel)
  prefix=${here#"$repo"/}
  untracked=0
  while IFS= read -r entry; do
    relative="$prefix/${entry#package/}"
    if ! git -C "$repo" cat-file -e "HEAD:$relative" 2>/dev/null \
      || ! git -C "$repo" diff --quiet HEAD -- "$relative"; then
      echo "     not committed or differs from HEAD: $relative"
      untracked=$((untracked + 1))
    fi
  done <"$list"
  check "every packaged file is committed and matches HEAD" "test '$untracked' -eq 0"
else
  echo "skip committed-source gate (REQUIRE_TRACKED=1 enables it)"
fi

check "the tarball contains only declared files" \
  "test \"\$(grep -c '^package/' '$list')\" -eq 21"

export DSH_HOME="$tmp/dsh-home"
check "tarball installs into an isolated DSH_HOME" \
  "ELECTRON_RUN_AS_NODE=1 '$dsh' plugin --profile tarball-test add '$tgz' >/dev/null 2>&1"

node -e "
const fs = require('fs')
const path = '$tmp/dsh-home/profiles/tarball-test/package.json'
const profile = JSON.parse(fs.readFileSync(path, 'utf8'))
const bundles = profile.dsh.profile.bundles
if (!bundles.includes('@deepseek-ai/dsh-headless')) bundles.push('@deepseek-ai/dsh-headless')
fs.writeFileSync(path, JSON.stringify(profile, null, 2) + '\n')
"

check "the installed row composes next to the headless app" \
  "ELECTRON_RUN_AS_NODE=1 '$dsh' --profile tarball-test --dump-config 2>/dev/null | grep -q 'id: liwenjson-gate'"

check "the composed row loads the installed package" \
  "ELECTRON_RUN_AS_NODE=1 '$dsh' --profile tarball-test --dump-config 2>/dev/null | grep -A1 'id: liwenjson-gate' | grep -q 'name: liwenjson-dsh'"

if [ "${SKIP_REAL:-0}" != "1" ] && curl -sf -m 3 "$gateway/models" >/dev/null 2>&1; then
  check "real Harness end-to-end passes from the tarball install" \
    "cd '$here' && DSH_HOME='$DSH_HOME' DSH_PROFILE='tarball-test' DSH_BIN='$dsh' \
      GATEWAY_BASE='$gateway' GATEWAY_API_KEY='${GATEWAY_API_KEY:-local}' \
      node --test test/real-harness.mjs >/dev/null"
else
  echo "skip real Harness end-to-end (gateway unavailable or SKIP_REAL=1)"
fi

echo
if [ "$failures" -ne 0 ]; then
  echo "$failures check(s) failed"
  exit 1
fi
echo "all tarball checks passed ($name@$version)"
