#!/usr/bin/env bash
# =============================================================================
# Initial SSL Certificate Setup Script (Docker-Native)
# =============================================================================
# Obtains the initial Let's Encrypt certificate via Dockerized Certbot webroot
# HTTP-01 challenge, then switches Nginx to HTTPS mode and reloads cleanly.
#
# Usage:
#   SSL_EMAIL="you@example.com" bash server/scripts/init-ssl.sh
# =============================================================================

set -euo pipefail

DOMAIN="${DOMAIN:-chandu-portfolio.duckdns.org}"
EMAIL="${SSL_EMAIL:-${1:-}}"
SERVER_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [[ -z "${EMAIL}" ]]; then
    echo "ERROR: Set SSL_EMAIL environment variable or pass an email argument."
    exit 1
fi

cd "${SERVER_DIR}"

echo "=== SSL Certificate Setup for ${DOMAIN} ==="

mkdir -p certbot/conf certbot/www
cp nginx/bootstrap.conf nginx/active.conf

echo "[1/4] Starting app and Nginx in HTTP bootstrap mode..."
docker compose up -d --build app nginx

echo "[2/4] Waiting for Nginx on port 80..."
sleep 3

echo "[3/4] Requesting Let's Encrypt certificate via HTTP-01 challenge..."
docker compose run --rm --entrypoint "" certbot certbot certonly \
    --webroot \
    --webroot-path=/var/www/certbot \
    --email "${EMAIL}" \
    --agree-tos \
    --no-eff-email \
    --non-interactive \
    -d "${DOMAIN}"

echo "[4/4] Enabling HTTPS configuration and starting Certbot auto-renewal..."
cp nginx/default.conf nginx/active.conf
docker compose exec -T nginx nginx -t
docker compose exec -T nginx nginx -s reload
docker compose up -d certbot

echo ""
echo "=== SSL SETUP COMPLETE ==="
echo "Live HTTPS: https://${DOMAIN}"
