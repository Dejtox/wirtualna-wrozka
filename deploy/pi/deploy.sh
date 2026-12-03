#!/usr/bin/env bash
# Build on this computer, ship to the Pi, switch over, check it answers.
#   PI=decode@192.168.0.47 deploy/pi/deploy.sh
# Optional: BASE_PATH=/ezosmezo for a sub-path build (default: served from the root).
# Keeps the last 3 releases on the Pi; roll back with:  deploy/pi/deploy.sh --rollback
set -euo pipefail
cd "$(dirname "$0")/../.."

PI="${PI:?Set PI, e.g. PI=decode@192.168.0.47}"
ssh_pi() { ssh -o BatchMode=yes "$PI" "$@"; }

if [ "${1:-}" = "--rollback" ]; then
  ssh_pi 'set -e; cd /opt/ezosmezo/releases
    prev=$(ls -1t | grep -v "^$(basename "$(readlink /opt/ezosmezo/current)")$" | head -1)
    [ -n "$prev" ] || { echo "No earlier release"; exit 1; }
    sudo ln -sfn "/opt/ezosmezo/releases/$prev" /opt/ezosmezo/current
    sudo systemctl restart ezosmezo && echo "Rolled back to $prev"'
  exit 0
fi

BASE_PATH="${BASE_PATH-}" scripts/package.sh
tarball="$(ls -1t dist/ezosmezo-*.tar.gz | head -1)"
name="$(basename "$tarball" .tar.gz)-$(date +%Y%m%d%H%M%S)"

echo "Uploading $tarball"
scp -q "$tarball" "$PI:/tmp/ezosmezo-release.tar.gz"

ssh_pi "set -e
  sudo mkdir -p /opt/ezosmezo/releases/$name
  sudo tar -xzf /tmp/ezosmezo-release.tar.gz -C /opt/ezosmezo/releases/$name --strip-components=1
  rm -f /tmp/ezosmezo-release.tar.gz
  sudo ln -sfn /opt/ezosmezo/releases/$name /opt/ezosmezo/current
  sudo systemctl restart ezosmezo
  for i in \$(seq 1 30); do
    code=\$(curl -s -o /dev/null -w '%{http_code}' http://localhost:3010${BASE_PATH-}/pl || true)
    [ \"\$code\" = 200 ] && break
    sleep 1
  done
  [ \"\$code\" = 200 ] || { echo \"App did not answer (HTTP \$code). Logs:\"; sudo journalctl -u ezosmezo -n 30 --no-pager; exit 1; }
  cd /opt/ezosmezo/releases && ls -1t | tail -n +4 | xargs -r sudo rm -rf
  echo \"Live: $name (\$(systemctl show -p MainPID --value ezosmezo | xargs -I{} ps -o rss= -p {} | awk '{printf \"%d MB RAM\", \$1/1024}'))\""
