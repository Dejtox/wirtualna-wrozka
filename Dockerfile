# Optional container image (amd64 and arm64). On the Raspberry Pi the app runs
# without Docker, see docs/deploy-raspberry-pi.md.
FROM node:22-alpine AS build
WORKDIR /app
ARG BASE_PATH=
ENV BASE_PATH=$BASE_PATH NEXT_TELEMETRY_DISABLED=1 DATABASE_PATH=/tmp/build.db
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0 DATABASE_PATH=/data/wrozka.db
RUN addgroup -S app && adduser -S app -G app && mkdir /data && chown app:app /data
COPY --from=build --chown=app:app /app/.next/standalone ./
COPY --from=build --chown=app:app /app/.next/static ./.next/static
COPY --from=build --chown=app:app /app/node_modules/better-sqlite3/prebuilds ./node_modules/better-sqlite3/prebuilds
COPY --from=build --chown=app:app /app/scripts/backup.mjs ./backup.mjs
USER app
VOLUME /data
EXPOSE 3000
CMD ["node", "server.js"]
