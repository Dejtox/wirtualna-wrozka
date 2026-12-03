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
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
export default withNextIntl(nextConfig);
