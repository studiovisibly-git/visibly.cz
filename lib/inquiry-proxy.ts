import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { POPTAVKA_MAX_BODY_BYTES } from "./poptavka";

const RESPONSE_HEADERS = { "Cache-Control": "no-store" };

function error(code: string, status: number) {
  return Response.json({ code }, { status, headers: RESPONSE_HEADERS });
}

function allowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || request.headers.get("sec-fetch-site") === "cross-site") return false;
  try {
    const parsed = new URL(origin);
    // Next can normalize the local request URL to localhost even when the
    // browser connects to 127.0.0.1. Compare the host actually requested.
    const host = request.headers.get("host") ?? new URL(request.url).host;
    return parsed.origin === origin && parsed.host === host
      && (parsed.protocol === "https:" || process.env.NODE_ENV === "development");
  } catch {
    return false;
  }
}

async function requestBody(request: Request): Promise<Uint8Array<ArrayBuffer> | null> {
  if (!request.body || Number(request.headers.get("content-length")) > POPTAVKA_MAX_BODY_BYTES) return null;
  const reader = request.body.getReader();
  const buffer = new Uint8Array(POPTAVKA_MAX_BODY_BYTES);
  let length = 0;
  try {
    for (let result = await reader.read(); !result.done; result = await reader.read()) {
      if (length + result.value.byteLength > buffer.byteLength) {
        await reader.cancel();
        return null;
      }
      buffer.set(result.value, length);
      length += result.value.byteLength;
    }
    return buffer.subarray(0, length);
  } finally {
    reader.releaseLock();
  }
}

type InquiryService = {
  writeToken: string;
  fetch(request: Request): Promise<Response>;
};

export async function forwardInquiry(request: Request, action: "submit" | "measurement" | "inbox", service?: InquiryService) {
  const workerOrigin = service ? "https://visibly-web-inquiries-preview.internal" : process.env.VISIBLY_LEADS_WORKER_URL;
  const writeToken = service?.writeToken ?? process.env.VISIBLY_LEADS_WRITE_TOKEN;
  if (!workerOrigin || (!writeToken && action !== "inbox")) return error("unavailable", 503);

  try {
    const url = new URL(workerOrigin);
    if (url.protocol !== "https:" && process.env.NODE_ENV !== "development") return error("unavailable", 503);
    const target = new URL(`/${action}`, url);
    const headers = new Headers();
    let body: Uint8Array<ArrayBuffer> | undefined;

    if (action === "inbox") {
      const authorization = request.headers.get("authorization");
      if (!authorization) return error("unauthorized", 401);
      headers.set("Authorization", authorization);
      const filters = new URL(request.url).searchParams;
      for (const field of ["before", "reference"]) {
        const value = filters.get(field);
        if (value) target.searchParams.set(field, value);
      }
    } else {
      if (!allowedOrigin(request)) return error("origin", 403);
      if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
        return error("invalid_request", 415);
      }
      body = (await requestBody(request)) ?? undefined;
      if (!body) return error("too_large", 413);
      headers.set("Authorization", `Bearer ${writeToken}`);
      headers.set("Content-Type", "application/json");
      const clientHeader = service ? "cf-connecting-ip"
        : process.env.VERCEL === "1" ? "x-vercel-forwarded-for"
        : process.env.VISIBLY_LEADS_TRUST_CF_IP === "1" ? "cf-connecting-ip" : undefined;
      const clientIp = clientHeader && request.headers.get(clientHeader)?.split(",")[0]?.trim();
      if (action === "submit" && clientIp && isIP(clientIp) && writeToken) {
        const hour = Math.floor(Date.now() / 3_600_000);
        const fingerprint = createHmac("sha256", writeToken).update(`ip:${hour}:${clientIp}`).digest("hex");
        headers.set("X-Inquiry-Client", fingerprint);
      }
    }

    const forwarded = new Request(target, {
      method: request.method, headers, body, cache: "no-store", redirect: "manual",
      signal: AbortSignal.timeout(9000),
    });
    const result = service ? await service.fetch(forwarded) : await fetch(forwarded);
    if ((result.status >= 300 && result.status < 400) || result.status >= 500) {
      return error("unavailable", 503);
    }
    const downstreamHeaders = new Headers(RESPONSE_HEADERS);
    downstreamHeaders.set("Content-Type", "application/json; charset=utf-8");
    const retryAfter = result.headers.get("retry-after");
    if (retryAfter) downstreamHeaders.set("Retry-After", retryAfter);
    return new Response(result.body, { status: result.status, headers: downstreamHeaders });
  } catch {
    return error("unavailable", 503);
  }
}
