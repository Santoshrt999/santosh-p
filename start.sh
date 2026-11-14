#!/usr/bin/env bash
# Run the portfolio locally on the first free port from 4173 up, and open it in the browser.
#   ./start.sh            start at 4173
#   PORT=8080 ./start.sh  start looking at 8080
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -d node_modules ]; then
  echo "Installing dependencies…"
  npm install
fi

# Fonts, GSAP and the photo exports are copied into assets/ by this step.
if [ ! -f assets/vendor/gsap/gsap.min.js ]; then
  npm run assets
fi

# Rebuild index.html from assets/js/content.js (picks up any copy edits).
npm run render

# Find the first port nobody is listening on.
port_busy() { lsof -nP -iTCP:"$1" -sTCP:LISTEN >/dev/null 2>&1; }
PORT="${PORT:-4173}"
for _ in $(seq 1 50); do
  port_busy "$PORT" || break
  PORT=$((PORT + 1))
done
if port_busy "$PORT"; then
  echo "No free port found near ${PORT}." >&2
  exit 1
fi
URL="http://localhost:$PORT"

npx serve . -l "$PORT" --no-clipboard &
SERVER=$!
trap 'kill "$SERVER" 2>/dev/null || true' EXIT INT TERM

# Wait until the server answers, then open the browser.
for _ in $(seq 1 50); do
  curl -fs -o /dev/null "$URL" && break
  sleep 0.2
done
echo "Serving on $URL  (Ctrl+C to stop)"
if command -v open >/dev/null; then open "$URL"
elif command -v xdg-open >/dev/null; then xdg-open "$URL" >/dev/null 2>&1
fi

wait "$SERVER"
