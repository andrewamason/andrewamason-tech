#!/usr/bin/env bash
# Regenerate the two committed, browser-rendered assets with local Chrome:
#
#   public/images/og-card.png      link-preview card (from scripts/og-card.html)
#   public/andrew-amason-resume.pdf  the /resume page printed to PDF
#
# Run after changing the résumé, your title, or the photo, then commit both
# files. (Cloudflare's build image has no browser, so these aren't built there.)
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
[ -x "$CHROME" ] || { echo "Chrome not found; set CHROME=/path/to/chrome" >&2; exit 1; }
PORT=4329
PROFILE=$(mktemp -d)
chrome() { "$CHROME" --headless=new --disable-gpu --no-first-run --hide-scrollbars \
  --user-data-dir="$PROFILE" --allow-file-access-from-files "$@" >/dev/null 2>&1; }

echo "== share card"
chrome --window-size=1200,630 --force-device-scale-factor=1 \
  --screenshot="$PWD/public/images/og-card.png" "file://$PWD/scripts/og-card.html"

echo "== résumé PDF"
npx astro build >/dev/null
npx astro preview --port "$PORT" >/dev/null 2>&1 &
PREVIEW=$!
trap 'kill $PREVIEW 2>/dev/null; rm -rf "$PROFILE"' EXIT
for _ in $(seq 1 30); do curl -sf "http://localhost:$PORT/resume" >/dev/null && break; sleep 0.5; done
chrome --no-pdf-header-footer --virtual-time-budget=5000 \
  --print-to-pdf="$PWD/public/andrew-amason-resume.pdf" "http://localhost:$PORT/resume"

ls -l public/images/og-card.png public/andrew-amason-resume.pdf
