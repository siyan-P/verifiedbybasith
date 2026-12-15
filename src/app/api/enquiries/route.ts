import { isIP } from "node:net";
import { site } from "../../../config/site";
import { checkRateLimit, deliverEnquiry, getEnquiryConfig } from "../../../lib/enquiries/delivery";
import { enquirySchema, type FieldErrors } from "../../../lib/enquiries/validation";

const maxBodyBytes = 8192;
const genericError = "We couldn’t submit your enquiry. Please try again or use an available contact channel.";

function failure(status: number, message: string, fieldErrors?: FieldErrors, headers: HeadersInit = {}) {
  return Response.json({ success: false, message, fieldErrors }, {
    status, headers: { "Cache-Control": "no-store", ...headers },
  });
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError("Missing body");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let content = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBodyBytes) {
        await reader.cancel();
        throw new RangeError("Enquiry too large");
      }
      content += decoder.decode(value, { stream: true });
    }
    return JSON.parse(content + decoder.decode()) as unknown;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const config = getEnquiryConfig();
  if (!config) return failure(503, "Enquiry submission is currently unavailable.");

  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
    (origin && origin !== (site.origin ?? new URL(request.url).origin))) {
    return failure(403, "Submit the enquiry from this website.");
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return failure(415, "Submit your enquiry as JSON.");
  }
  if (Number(request.headers.get("content-length")) > maxBodyBytes) {
    return failure(413, "Your enquiry is too large.");
  }

  const ip = request.headers.get(config.ipHeader)?.trim();
  if (!ip || !isIP(ip)) return failure(503, genericError);

  try {
    const rate = await checkRateLimit(config, ip);
    if (!rate.allowed) {
      return failure(429, "Too many enquiries. Please try again in a few minutes.", undefined, {
        "Retry-After": String(rate.retryAfter),
      });
    }
  } catch {
    return failure(503, genericError);
  }

  let body: unknown;
  try {
    body = await readBody(request);
  } catch (error) {
    return error instanceof RangeError
      ? failure(413, "Your enquiry is too large.")
      : failure(400, "We couldn’t read your enquiry.");
  }

  const validated = enquirySchema.safeParse(body);
  if (!validated.success) {
    const fields = validated.error.flatten().fieldErrors;
    if (fields.website) return failure(400, "We couldn’t read your enquiry.");
    return failure(400, "Check the highlighted fields and try again.", fields);
  }

  try {
    const referenceId = await deliverEnquiry(config, validated.data);
    return Response.json({ success: true, referenceId }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return failure(503, genericError);
  }
}
