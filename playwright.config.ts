import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3133";

export default defineConfig({
  testDir: "./tests",
  workers: 2,
  use: {
    baseURL,
    channel: process.env.BROWSER_CHANNEL || undefined,
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3133",
    url: baseURL,
    reuseExistingServer: false,
  },
});
