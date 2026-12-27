import { defineConfig, devices } from "@playwright/test";

// Browser tests for the dashboard. Run `npm run build` first, then `npm run test:ui`.
export default defineConfig({
  testDir: "web/e2e",
  timeout: 30_000,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
