import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/**
 * The app lives under a sub-path of the main domain, e.g. https://fuck-it.pl/ezosmezo.
 * Change it with BASE_PATH at build time ("" serves it from the root).
 */
const basePath = process.env.BASE_PATH ?? "/ezosmezo";

const nextConfig: NextConfig = {
  basePath: basePath || undefined,
  output: "standalone",
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  poweredByHeader: false,
  // The standalone bundle must run on a Raspberry Pi even when it is built on
  // another machine: ship the arm64 SQLite binary and the SQL migrations too.
  outputFileTracingIncludes: {
    "/**": [
      "./node_modules/better-sqlite3/prebuilds/linux-arm64.node",
      "./node_modules/better-sqlite3/prebuilds/linux-x64.node",
      "./drizzle/**/*",
    ],
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
export default withNextIntl(nextConfig);
