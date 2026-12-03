#!/usr/bin/env bash
# Builds a self-contained release: dist/ezosmezo-<commit>.tar.gz
# The bundle runs on any 64-bit Linux (x64 or arm64, e.g. a Raspberry Pi) with Node 22+.
# BASE_PATH decides the address: "" for ezosmezo.fuck-it.pl, "/ezosmezo" for a sub-path.
set -euo pipefail
cd "$(dirname "$0")/.."

: "${BASE_PATH=}"
export BASE_PATH NEXT_TELEMETRY_DISABLED=1
rev="$(git rev-parse --short HEAD 2>/dev/null || date +%Y%m%d%H%M)"
name="ezosmezo-${rev}"
out="dist/${name}"

rm -rf .next "$out"
DATABASE_PATH="$(mktemp -d)/build.db" npm run build

mkdir -p "$out"
cp -R .next/standalone/. "$out/"
cp -R .next/static "$out/.next/static"
[ -d public ] && cp -R public "$out/public"
cp scripts/backup.mjs "$out/backup.mjs"
# Next traces only the binary of the build machine; make sure both Linux ones travel.
mkdir -p "$out/node_modules/better-sqlite3/prebuilds"
cp node_modules/better-sqlite3/prebuilds/linux-arm64.node node_modules/better-sqlite3/prebuilds/linux-x64.node \
  "$out/node_modules/better-sqlite3/prebuilds/"
rm -rf "$out/data"
printf '%s\nBASE_PATH=%s\n' "$rev" "$BASE_PATH" > "$out/RELEASE"

tar -C dist -czf "dist/${name}.tar.gz" "$name"
echo "dist/${name}.tar.gz ($(du -h "dist/${name}.tar.gz" | cut -f1))"
