#!/data/data/com.termux/files/usr/bin/env bash
# Startet einen kleinen lokalen Webserver für diese Präsentation.
# Aufruf: ./serve.sh [PORT]   (Standard: 8081)
# Für Zugriff aus dem LAN:  HOST=0.0.0.0 ./serve.sh 8081
set -euo pipefail
cd "$(dirname "$0")"

PORT="${1:-8081}"
HOST="${HOST:-127.0.0.1}"

echo "Orb-Rush-Slides laufen auf http://localhost:${PORT}  (Beenden: Strg+C)"
exec python3 -m http.server "$PORT" --bind "$HOST"
