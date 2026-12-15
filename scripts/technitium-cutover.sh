#!/usr/bin/env bash
# Point the homelab's internal andrewamason.tech zone (Technitium split DNS)
# at the Cloudflare-hosted site instead of GitHub Pages / the old résumé.
#
#   andrewamason.tech         A/AAAA -> Cloudflare (same addresses public DNS returns)
#   www.andrewamason.tech     CNAME  -> andrewamason.tech
#   resume.andrewamason.tech  CNAME  -> andrewamason.tech   (Worker 301s it to /resume)
#
# Usage (token from Technitium: Administration -> Sessions -> Create Token):
#   TECHNITIUM_TOKEN=... ./scripts/technitium-cutover.sh [server-url ...]
# Default server: http://172.24.3.23:5380. Pass each Technitium server that
# holds a primary copy of the zone; a secondary updates from its primary.
set -euo pipefail

: "${TECHNITIUM_TOKEN:?set TECHNITIUM_TOKEN to a Technitium API token}"
ZONE="andrewamason.tech"
SERVERS=("${@:-http://172.24.3.23:5380}")

# The apex must hold addresses (no CNAME at a zone apex). Take whatever
# Cloudflare currently answers publicly so this stays correct if they change.
A4=$(dig +short A "$ZONE" @1.1.1.1 | grep -E '^[0-9.]+$' || true)
A6=$(dig +short AAAA "$ZONE" @1.1.1.1 | grep ':' || true)
[ -n "$A4" ] || { echo "no public A records for $ZONE — aborting" >&2; exit 1; }

api() { # api <server> <endpoint> key=value...
  local server=$1 endpoint=$2; shift 2
  local args=(--data-urlencode "token=$TECHNITIUM_TOKEN")
  for kv in "$@"; do args+=(--data-urlencode "$kv"); done
  local out
  out=$(curl -sS -m 15 -X POST "$server/api/$endpoint" "${args[@]}")
  if echo "$out" | grep -q '"status":"ok"'; then
    echo "  ok    $endpoint $*"
  else
    echo "  FAIL  $endpoint $* -> $(echo "$out" | sed -E 's/.*"errorMessage":"([^"]*)".*/\1/')"
  fi
}

for S in "${SERVERS[@]}"; do
  echo "== $S"

  # apex: replace the A set (overwrite=true clears the GitHub Pages addresses)
  first=1
  for ip in $A4; do
    if [ $first = 1 ]; then
      api "$S" zones/records/add "zone=$ZONE" "domain=$ZONE" type=A "ipAddress=$ip" ttl=300 overwrite=true
      first=0
    else
      api "$S" zones/records/add "zone=$ZONE" "domain=$ZONE" type=A "ipAddress=$ip" ttl=300
    fi
  done
  first=1
  for ip in $A6; do
    if [ $first = 1 ]; then
      api "$S" zones/records/add "zone=$ZONE" "domain=$ZONE" type=AAAA "ipAddress=$ip" ttl=300 overwrite=true
      first=0
    else
      api "$S" zones/records/add "zone=$ZONE" "domain=$ZONE" type=AAAA "ipAddress=$ip" ttl=300
    fi
  done

  # www: CNAME to the apex (replaces the CNAME to andrewamason.github.io)
  api "$S" zones/records/add "zone=$ZONE" "domain=www.$ZONE" type=CNAME "cname=$ZONE" ttl=300 overwrite=true

  # resume: drop the A record to the internal proxy, then CNAME to the apex
  api "$S" zones/records/delete "zone=$ZONE" "domain=resume.$ZONE" type=A ipAddress=172.24.3.12
  api "$S" zones/records/add "zone=$ZONE" "domain=resume.$ZONE" type=CNAME "cname=$ZONE" ttl=300 overwrite=true
done

echo
echo "Check (each server):"
for ip in 172.24.3.12 172.24.3.23; do
  for n in "$ZONE" "www.$ZONE" "resume.$ZONE"; do
    printf '  %-14s %-26s %s\n' "$ip" "$n" "$(dig +short "$n" @"$ip" | tr '\n' ' ')"
  done
done
