#!/bin/sh
# Link this checkout into a DSH profile and confirm the row composes.
#
# Usage: scripts/install-local.sh [profile]
# Default profile: liwenjson-gate-test (a scratch profile, never the user's)
set -eu

here=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd -P)
profile=${1:-liwenjson-gate-test}
dsh=${DSH_BIN:-/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh}

if [ ! -x "$dsh" ]; then
  echo "dsh not found at $dsh; set DSH_BIN" >&2
  exit 2
fi

# A scratch profile is created from the shipped headless template on first use.
if [ ! -d "${DSH_HOME:-$HOME/.dsh}/profiles/$profile" ]; then
  ELECTRON_RUN_AS_NODE=1 "$dsh" --profile "$profile" --from-default-profile headless --dump-config >/dev/null
fi

ELECTRON_RUN_AS_NODE=1 "$dsh" plugin --profile "$profile" add "link:$here"
ELECTRON_RUN_AS_NODE=1 "$dsh" plugin --profile "$profile" add liwenjson@^1.5.3

echo "--- composed row ---"
ELECTRON_RUN_AS_NODE=1 "$dsh" --profile "$profile" --dump-config | grep -A 4 'id: liwenjson-gate'
