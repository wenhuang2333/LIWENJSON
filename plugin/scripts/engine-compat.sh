#!/bin/sh
# Compatibility matrix for the liwenjson dependency (review §10 item 4): the
# declared minimum and the current latest, each installed into its own temp
# directory and checked through the API surface the gate uses.
#
# Usage: scripts/engine-compat.sh
# Env: MIN_ENGINE (default 1.5.3), SKIP_ENGINE_MATRIX=1
set -eu

here=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd -P)
min=${MIN_ENGINE:-1.5.3}
tmp=$(mktemp -d "${TMPDIR:-/tmp}/liwenjson-engine.XXXXXX")
trap 'rm -rf "$tmp"' EXIT INT TERM
failures=0

if [ "${SKIP_ENGINE_MATRIX:-0}" = "1" ]; then
  echo "skip engine compatibility matrix (SKIP_ENGINE_MATRIX=1)"
  exit 0
fi

latest=$(npm view liwenjson version 2>/dev/null || true)
if [ -z "$latest" ]; then
  echo "FAIL cannot read liwenjson's latest version from the registry"
  exit 1
fi

for version in "$min" "$latest"; do
  dir="$tmp/$version"
  mkdir -p "$dir"
  if ! npm install --prefix "$dir" --no-audit --no-fund --silent "liwenjson@$version" >/dev/null 2>&1; then
    echo "FAIL liwenjson@$version could not be installed"
    failures=$((failures + 1))
    continue
  fi
  installed=$(node -p "JSON.parse(require('fs').readFileSync('$dir/node_modules/liwenjson/package.json','utf8')).version")
  if [ "$installed" != "$version" ]; then
    echo "FAIL requested liwenjson@$version but installed $installed"
    failures=$((failures + 1))
    continue
  fi
  if ENGINE_DIR="$dir/node_modules" node "$here/scripts/engine-compat.mjs"; then
    :
  else
    failures=$((failures + 1))
  fi
done

echo
if [ "$failures" -ne 0 ]; then
  echo "$failures engine version(s) failed"
  exit 1
fi
echo "engine compatibility matrix passed (min $min, latest $latest)"
