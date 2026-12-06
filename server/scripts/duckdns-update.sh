#!/usr/bin/env bash
# =============================================================================
# DuckDNS Dynamic DNS Update Script
# =============================================================================
# Reads DUCKDNS_TOKEN from environment or from ~/.duckdns_token (chmod 600).
#
# Cron example (every 5 minutes):
#   */5 * * * * ~/portfolio/server/scripts/duckdns-update.sh >> ~/duckdns.log 2>&1
# =============================================================================

set -euo pipefail

DOMAIN="${DUCKDNS_DOMAIN:-chandu-portfolio}"
TOKEN_FILE="${HOME}/.duckdns_token"
LOG_PREFIX="[$(date '+%Y-%m-%d %H:%M:%S')]"

if [[ -z "${DUCKDNS_TOKEN:-}" && -f "${TOKEN_FILE}" ]]; then
    DUCKDNS_TOKEN="$(tr -d '[:space:]' < "${TOKEN_FILE}")"
fi

if [[ -z "${DUCKDNS_TOKEN:-}" ]]; then
    echo "${LOG_PREFIX} ERROR: DUCKDNS_TOKEN is not set and ${TOKEN_FILE} does not exist."
    exit 1
fi

RESPONSE=$(printf 'url = "https://www.duckdns.org/update?domains=%s&token=%s&ip=&verbose=true"\n' "${DOMAIN}" "${DUCKDNS_TOKEN}" | curl -4 -s -K -)
STATUS=$(echo "${RESPONSE}" | head -n 1)

if [[ "${STATUS}" == "OK" ]]; then
    CURRENT_IP=$(echo "${RESPONSE}" | sed -n '2p')
    UPDATE_STATUS=$(echo "${RESPONSE}" | sed -n '4p')
    echo "${LOG_PREFIX} SUCCESS: ${DOMAIN}.duckdns.org -> ${CURRENT_IP} (${UPDATE_STATUS})"
else
    echo "${LOG_PREFIX} FAILED: DuckDNS update returned '${STATUS}'"
    echo "${LOG_PREFIX} Full response: ${RESPONSE}"
    exit 1
fi
