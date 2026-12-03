#!/usr/bin/env bash
# One-time setup on the Raspberry Pi. Run with sudo from the folder that holds
# this script and the three unit files:  sudo ./install.sh
#
# What it does (and nothing else):
#   - creates a system user "ezosmezo" without a login shell
#   - creates /opt/ezosmezo/{releases,data,backups} and /etc/ezosmezo/ezosmezo.env
#   - puts a private Node.js in /opt/ezosmezo/node (the system Node used by the
#     bots is not touched)
#   - installs the ezosmezo service and the daily backup timer
# It does not start the app (deploy.sh does) and does not open anything to the internet.
set -euo pipefail

NODE_VERSION="${NODE_VERSION:-v22.23.5}"
PUBLIC_URL="${PUBLIC_URL:-https://ezosmezo.fuck-it.pl}"
here="$(cd "$(dirname "$0")" && pwd)"

[ "$(id -u)" -eq 0 ] || { echo "Run with sudo"; exit 1; }

case "$(uname -m)" in
  aarch64) arch=arm64 ;;
  x86_64) arch=x64 ;;
  *) echo "Unsupported CPU: $(uname -m) (needs a 64-bit OS)"; exit 1 ;;
esac

free_mb=$(df -Pm /opt | awk 'NR==2 {print $4}')
[ "$free_mb" -ge 800 ] || { echo "Only ${free_mb} MB free on /opt, need at least 800 MB"; exit 1; }

id ezosmezo >/dev/null 2>&1 || useradd --system --home-dir /opt/ezosmezo --shell /usr/sbin/nologin ezosmezo
install -d -o root -g root -m 755 /opt/ezosmezo /opt/ezosmezo/releases
install -d -o ezosmezo -g ezosmezo -m 750 /opt/ezosmezo/data /opt/ezosmezo/backups

if [ "$(/opt/ezosmezo/node/bin/node -v 2>/dev/null || true)" != "$NODE_VERSION" ]; then
  tmp="$(mktemp -d)"
  file="node-${NODE_VERSION}-linux-${arch}.tar.xz"
  echo "Downloading Node.js ${NODE_VERSION} (${arch})"
  curl -fsSL -o "$tmp/$file" "https://nodejs.org/dist/${NODE_VERSION}/${file}"
  curl -fsSL -o "$tmp/SHASUMS256.txt" "https://nodejs.org/dist/${NODE_VERSION}/SHASUMS256.txt"
  (cd "$tmp" && grep " ${file}\$" SHASUMS256.txt | sha256sum -c -)
  rm -rf /opt/ezosmezo/node.new
  mkdir /opt/ezosmezo/node.new
  tar -xJf "$tmp/$file" -C /opt/ezosmezo/node.new --strip-components=1
  rm -rf /opt/ezosmezo/node && mv /opt/ezosmezo/node.new /opt/ezosmezo/node
  rm -rf "$tmp"
fi

install -d -o root -g ezosmezo -m 750 /etc/ezosmezo
if [ ! -f /etc/ezosmezo/ezosmezo.env ]; then
  umask 027
  cat > /etc/ezosmezo/ezosmezo.env <<ENV
# Wirtualna Wróżka settings. Restart after changes: sudo systemctl restart ezosmezo
AUTH_SECRET=$(head -c 32 /dev/urandom | base64)
AUTH_URL=${PUBLIC_URL}/api/auth
AUTH_TRUST_HOST=true
DAILY_READING_LIMIT=10
APP_TIME_ZONE=Europe/Warsaw
# Optional Google sign-in
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
ENV
  chgrp ezosmezo /etc/ezosmezo/ezosmezo.env
  chmod 640 /etc/ezosmezo/ezosmezo.env
  echo "Created /etc/ezosmezo/ezosmezo.env"
fi

install -m 644 "$here/ezosmezo.service" "$here/ezosmezo-backup.service" "$here/ezosmezo-backup.timer" /etc/systemd/system/
systemctl daemon-reload
systemctl enable ezosmezo.service ezosmezo-backup.timer >/dev/null
systemctl start ezosmezo-backup.timer

echo "Ready. Node: $(/opt/ezosmezo/node/bin/node -v). Now run deploy.sh from your computer."
