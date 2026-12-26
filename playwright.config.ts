import { defineConfig, devices } from "@playwright/test";

const port = 3100;

// Tests run against the production build, so run `npm run build` first.
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 4,
  reporter: "list",
  use: { baseURL: `http://localhost:${port}` },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: [
    { command: "node tests/e2e/fake-resend.mjs", port: 3199 },
    {
      command: `npx next start -p ${port}`,
      port,
      env: {
        RESEND_BASE_URL: "http://127.0.0.1:3199",
        RESEND_API_KEY: "re_test",
        CONTACT_FROM_EMAIL: "site@example.com",
        CONTACT_TO_EMAIL: "inbox@example.com",
      },
    },
  ],
});
