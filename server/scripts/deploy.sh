#!/usr/bin/env bash
# =============================================================================
# Deployment Script
# =============================================================================
# Automatically selects HTTPS Nginx config if TLS certificates exist, otherwise
# falls back to HTTP bootstrap mode so the container stack starts cleanly.
# =============================================================================

set -euo pipefail

DOMAIN="${DOMAIN:-chandu-portfolio.duckdns.org}"
COMPOSE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CERT_RENEWAL_FILE="${COMPOSE_DIR}/certbot/conf/renewal/${DOMAIN}.conf"
MAX_RETRIES=6
RETRY_DELAY=5

cd "${COMPOSE_DIR}"
mkdir -p certbot/conf certbot/www

echo "=== Deployment Started ($(date '+%Y-%m-%d %H:%M:%S %Z')) ==="

if [[ -f "${CERT_RENEWAL_FILE}" ]] \
   || docker compose exec -T nginx test -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" 2>/dev/null; then
    echo "[0/4] SSL certificate detected — activating HTTPS Nginx config."
    cp nginx/default.conf nginx/active.conf
    HTTPS_READY=true
else
    echo "[0/4] No SSL certificate yet — activating HTTP bootstrap Nginx config."
    cp nginx/bootstrap.conf nginx/active.conf
    HTTPS_READY=false
fi

echo "[1/4] Pulling latest Nginx & Certbot base images..."
docker compose pull nginx certbot || true

echo "[2/4] Rebuilding and starting containers..."
docker compose up -d --build --remove-orphans
docker compose exec -T nginx nginx -s reload || docker compose restart nginx

echo "[3/4] Pruning dangling Docker images..."
docker image prune -f >/dev/null 2>&1 || true

echo "[4/4] Running local & proxy health check..."
HEALTHY=false
for i in $(seq 1 "${MAX_RETRIES}"); do
    if [[ "${HTTPS_READY}" == "true" ]]; then
        STATUS=$(curl -sk --resolve "${DOMAIN}:443:127.0.0.1" -o /dev/null -w "%{http_code}" --max-time 10 "https://${DOMAIN}/" || echo "000")
    else
        STATUS=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "http://127.0.0.1/" || echo "000")
    fi
    if [[ "${STATUS}" =~ ^2[0-9]{2}$ ]]; then
        HEALTHY=true
        echo "  Attempt ${i}/${MAX_RETRIES}: proxy & app healthy (HTTP ${STATUS})."
        break
    fi
    echo "  Attempt ${i}/${MAX_RETRIES}: HTTP ${STATUS} — waiting ${RETRY_DELAY}s..."
    sleep "${RETRY_DELAY}"
done

if [[ "${HEALTHY}" != "true" ]]; then
    echo "ERROR: Proxy/app health check failed."
    docker compose ps
    docker compose logs --tail=30 app nginx
    exit 1
fi

echo "=== DEPLOYMENT SUCCESSFUL ==="
docker compose ps
