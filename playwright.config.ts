import { defineConfig } from "@playwright/test";

const port = 3100;
const basePath = process.env.BASE_PATH ?? "/ezosmezo";

export default defineConfig({
  testDir: "e2e",
  timeout: 30_000,
  use: { baseURL: `http://localhost:${port}${basePath}/` },
  webServer: {
    // Runs the production build; `npm run build` must have run first
    command: `npx next start -p ${port}`,
    url: `http://localhost:${port}${basePath}/pl`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
