import { createHmac } from "node:crypto";
import { features } from "../../config/features";
import { site } from "../../config/site";
import { categories } from "../../content/landing";
import { intentOptions, type Enquiry } from "./validation";

export function getEnquiryConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  const to = process.env.ENQUIRY_TO;
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const secret = process.env.ENQUIRY_HMAC_SECRET;
  const ipHeader = process.env.VERCEL === "1" ? "x-vercel-forwarded-for" : process.env.ENQUIRY_TRUSTED_IP_HEADER;

  if (!features.enquiryForm || !site.privacyNotice || !apiKey || !from || !to ||
    !redisToken || !secret || secret.length < 32 || !ipHeader || !redisUrl) return null;

  try {
    const url = new URL(redisUrl);
    if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" ||
      url.search || url.hash) return null;
    return { apiKey, from, to, redisUrl: url.origin, redisToken, secret, ipHeader };
  } catch {
    return null;
  }
}

type Config = NonNullable<ReturnType<typeof getEnquiryConfig>>;

function digest(secret: string, data: string) {
  return createHmac("sha256", secret).update(data).digest("hex");
}

const rateLimitSeconds = 600;
const rateLimitScript = `
local count = redis.call('INCR', KEYS[1])
if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
return count
`;

export async function checkRateLimit(config: Config, ip: string) {
  const key = `enquiry:ip:${digest(config.secret, ip)}`;
  const response = await fetch(config.redisUrl, {
    method: "POST",
    headers: { Authorization: `Bearer ${config.redisToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(["EVAL", rateLimitScript, 1, key, rateLimitSeconds]),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error("Rate limiting unavailable");
  const { result } = await response.json();
  if (typeof result !== "number" || !Number.isSafeInteger(result) || result < 1) {
    throw new Error("Invalid rate limit response");
  }
  return { allowed: result <= 5, retryAfter: rateLimitSeconds };
}

export async function deliverEnquiry(config: Config, enquiry: Enquiry) {
  const category = categories.find(item => item.id === enquiry.category)?.label || "—";
  const intent = intentOptions.find(option => option.value === enquiry.intent)?.label;
  const content = [
    `Name: ${enquiry.name}`,
    `Mobile number: ${enquiry.phone}`,
    `Interest: ${intent}`,
    `Category: ${category}`,
    `Preferred brand: ${enquiry.preferredBrand || "—"}`,
    `Message: ${enquiry.message || "—"}`,
    `Source: ${enquiry.source ?? "landing"}`,
    "Contact consent: given",
  ].join("\n");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `enquiry-${digest(config.secret, content)}`,
    },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      subject: "New verfiedby’Basith enquiry",
      text: content,
    }),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok) throw new Error("Enquiry delivery unavailable");
  const { id } = await response.json();
  if (typeof id !== "string" || !id.trim()) throw new Error("Missing delivery reference");
  return id;
}
