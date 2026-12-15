import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3487";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 45_000,
  use: {
    baseURL,
    browserName: "chromium",
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3487",
    url: baseURL,
    timeout: 120_000,
    env: {
      NEXT_TELEMETRY_DISABLED: "1",
      SITE_INDEXABLE: "false",
      APPROVED_PRIVACY_NOTICE: "Mocked delivery test fixture.",
      RESEND_API_KEY: "mocked-test-key",
      ENQUIRY_FROM: "sender@example.test",
      ENQUIRY_TO: "recipient@example.test",
      UPSTASH_REDIS_REST_URL: "https://redis.example.test",
      UPSTASH_REDIS_REST_TOKEN: "mocked-test-token",
      ENQUIRY_HMAC_SECRET: "mocked-secret-at-least-32-characters",
      ENQUIRY_TRUSTED_IP_HEADER: "x-test-ingress-ip",
    },
  },
});
