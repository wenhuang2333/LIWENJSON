#!/usr/bin/env bash
set -euo pipefail

repo="$(cd "$(dirname "$0")/../.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir -p "$work/bin" "$work/install"

os="$(uname -s)"
arch="$(uname -m)"
case "$os/$arch" in
  Darwin/arm64|Darwin/x86_64) asset="liwenjson-macos-arm64" ;;
  Linux/x86_64|Linux/amd64) asset="liwenjson-linux-x86_64" ;;
  Linux/arm64|Linux/aarch64) asset="liwenjson-linux-arm64" ;;
  *) printf 'unsupported test platform: %s/%s\n' "$os" "$arch" >&2; exit 2 ;;
esac

cat >"$work/asset" <<'EOF'
#!/bin/sh
printf 'liwenjson 1.5.4\n'
EOF
chmod +x "$work/asset"
if command -v sha256sum >/dev/null 2>&1; then
  hash="$(sha256sum "$work/asset" | awk '{print $1}')"
else
  hash="$(shasum -a 256 "$work/asset" | awk '{print $1}')"
fi
printf '%s  %s\n' "$hash" "$asset" >"$work/SHA256SUMS"

cat >"$work/bin/curl" <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
out=""
url=""
retry=""
while [ "$#" -gt 0 ]; do
  case "$1" in
    -o) out="$2"; shift 2 ;;
    --retry) retry="$2"; shift 2 ;;
    --retry-delay|--connect-timeout|--max-time) shift 2 ;;
    -*) shift ;;
    *) url="$1"; shift ;;
  esac
done
case "$retry" in
  3|2|1|0) ;;
  *) echo "missing bounded retry" >&2; exit 2 ;;
esac
if [ ! -f "$FAKE_CURL_STATE.initial" ]; then
  printf '%s\n' "$retry" >"$FAKE_CURL_STATE.initial"
fi
case "$url" in
  */SHA256SUMS)
    count=0
    [ ! -f "$FAKE_CURL_STATE" ] || count="$(cat "$FAKE_CURL_STATE")"
    count=$((count + 1))
    printf '%s\n' "$count" >"$FAKE_CURL_STATE"
    if [ "$count" -eq 1 ]; then
      [ "$retry" -gt 0 ] || exit 28
      exec "$0" --retry "$((retry - 1))" --retry-delay 0 -o "$out" "$url"
    fi
    cp "$FAKE_SUMS" "$out"
    ;;
  */"$FAKE_ASSET") cp "$FAKE_BINARY" "$out" ;;
  *) echo "unexpected URL: $url" >&2; exit 1 ;;
esac
EOF
chmod +x "$work/bin/curl"

if ! PATH="$work/bin:$PATH" \
FAKE_CURL_STATE="$work/curl-count" \
FAKE_ASSET="$asset" \
FAKE_BINARY="$work/asset" \
FAKE_SUMS="$work/SHA256SUMS" \
LIWENJSON_VERSION=v1.5.4 \
LIWENJSON_DIR="$work/install" \
  sh "$repo/code/install.sh" >"$work/install.log" 2>&1; then
  cat "$work/install.log" >&2
  exit 1
fi

[ "$(cat "$work/curl-count")" = "2" ]
[ "$(cat "$work/curl-count.initial")" = "3" ]
[ "$("$work/install/liwenjson" --version)" = "liwenjson 1.5.4" ]
grep -q 'checksums: ok' "$work/install.log"
printf 'installer retry check: OK (SHA256SUMS attempted twice, bounded retry present)\n'
