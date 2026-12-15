import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../../src/app/api/enquiries/route";
import { enquirySchema } from "../../src/lib/enquiries/validation";

const valid = { name: "Sample Driver", phone: "+91 (98765) 43210", intent: "buy", category: "premium-suv", consent: true };

vi.mock("../../src/config/site", () => ({
  site: { privacyNotice: "Privacy test fixture.", origin: "https://example.test" },
}));

describe("enquiry validation", () => {
  it("trims names and normalizes phone numbers", () => {
    expect(enquirySchema.parse({ ...valid, name: " Sample Driver " })).toMatchObject({
      name: "Sample Driver", phone: "+919876543210",
    });
  });

  it.each([
    { phone: "123" },
    { phone: "+91 flowers" },
    { intent: "sell" },
    { category: "unknown" },
    { consent: false },
    { website: "filled by a bot" },
    { preferredBrand: "x".repeat(81) },
    { message: "x".repeat(1501) },
  ])("rejects invalid values %j", override => {
    expect(enquirySchema.safeParse({ ...valid, ...override }).success).toBe(false);
  });
});

describe("enquiry endpoint", () => {
  const fetchMock = vi.fn<typeof fetch>();
  const environments = {
    VERCEL: "",
    RESEND_API_KEY: "test-key",
    ENQUIRY_FROM: "sender@example.test",
    ENQUIRY_TO: "receiver@example.test",
    UPSTASH_REDIS_REST_URL: "https://redis.example.test",
    UPSTASH_REDIS_REST_TOKEN: "test-token",
    ENQUIRY_HMAC_SECRET: "test-secret-that-is-at-least-32-chars",
    ENQUIRY_TRUSTED_IP_HEADER: "x-ingress-ip",
  };

  function request(payload: unknown = valid, headers: Record<string, string> = {}) {
    return new Request("https://example.test/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: "https://example.test", "x-ingress-ip": "192.0.2.1", ...headers },
      body: JSON.stringify(payload),
    });
  }

  beforeEach(() => {
    Object.entries(environments).forEach(([key, value]) => vi.stubEnv(key, value));
    fetchMock.mockReset().mockImplementation(async input =>
      String(input).includes("redis.example") ? Response.json({ result: 1 }) : Response.json({ id: "provider-reference" }),
    );
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("returns unavailable when configuration is incomplete", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await POST(request())).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects cross-origin and oversized requests before calling services", async () => {
    expect((await POST(request(valid, { Origin: "https://other.test" }))).status).toBe(403);
    expect((await POST(request(valid, { "Content-Length": "8193" }))).status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("limits bodies that arrive without a content length", async () => {
    expect((await POST(request({ ...valid, message: "x".repeat(8400) }))).status).toBe(413);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("returns 429 when the shared limit is reached", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ result: 6 }));
    const response = await POST(request());
    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("600");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("returns field errors without contacting the mail provider", async () => {
    const response = await POST(request({ ...valid, consent: false }));
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ success: false, fieldErrors: { consent: expect.any(Array) } });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("reports success only after provider acceptance and deduplicates retries", async () => {
    const response = await POST(request());
    expect(await response.json()).toEqual({ success: true, referenceId: "provider-reference" });
    await POST(request({ ...valid, phone: "+919876543210" }));
    const first = new Headers(fetchMock.mock.calls[1][1]?.headers).get("Idempotency-Key");
    const second = new Headers(fetchMock.mock.calls[3][1]?.headers).get("Idempotency-Key");
    expect(first).toMatch(/^enquiry-[a-f0-9]{64}$/);
    expect(second).toBe(first);
    expect(JSON.stringify(fetchMock.mock.calls[0])).not.toContain("192.0.2.1");
  });

  it("returns unavailable if the provider fails or gives no acceptance reference", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ result: 1 })).mockResolvedValueOnce(new Response(null, { status: 503 }));
    expect((await POST(request())).status).toBe(503);
    fetchMock.mockResolvedValueOnce(Response.json({ result: 1 })).mockResolvedValueOnce(Response.json({}));
    expect((await POST(request())).status).toBe(503);
  });
});
