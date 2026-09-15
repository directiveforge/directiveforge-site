#!/usr/bin/env bash
# gen-og.sh — render public/og.png (1200×630) from scripts/og.html with the installed Chrome.
# Run after any change to scripts/og.html (version badge, title). npm run og
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
[ -x "$CHROME" ] || { echo "Chrome not found at $CHROME (set CHROME=…)"; exit 2; }
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --screenshot="$PWD/public/og.png" "file://$PWD/scripts/og.html" >/dev/null 2>&1
python3 - <<'PY'
import struct
d = open("public/og.png", "rb").read(24)
w, h = struct.unpack(">II", d[16:24])
assert d[:8] == b"\x89PNG\r\n\x1a\n" and (w, h) == (1200, 630), (w, h)
print("public/og.png rendered: 1200x630")
PY
