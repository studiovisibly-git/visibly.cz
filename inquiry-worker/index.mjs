import { OBLASTI, POPTAVKA_FIELD_LIMITS, POPTAVKA_MAX_BODY_BYTES, POPTAVKA_REQUIRED_FIELDS } from "../lib/poptavka.ts";
import { drainOutbox } from "./outbox.mjs";

const HOUR = 60 * 60 * 1000;
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const DIGEST = /^[a-f0-9]{64}$/;
const REFERENCE = /^(?:V-[1-9]\d{3,15}|VP-[A-F0-9]{16})$/;
const AREAS = new Map(Object.entries(OBLASTI).map(([category, label]) => [label, category]));
const REQUIRED = new Set(POPTAVKA_REQUIRED_FIELDS);
const encoder = new TextEncoder();

function json(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function equal(left, right) {
  if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
  let different = 0;
  for (let i = 0; i < left.length; i++) different |= left.charCodeAt(i) ^ right.charCodeAt(i);
  return different === 0;
}

async function sign(secret, value) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signed = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return Array.from(new Uint8Array(signed), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function readJson(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const buffer = new Uint8Array(POPTAVKA_MAX_BODY_BYTES);
  let size = 0;
  try {
    for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
      if (size + chunk.value.byteLength > buffer.length) {
        await reader.cancel();
        return null;
      }
      buffer.set(chunk.value, size);
      size += chunk.value.byteLength;
    }
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, size)));
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function parseSubmission(input) {
  if (!input || typeof input !== "object" || typeof input.idempotencyKey !== "string" || !UUID.test(input.idempotencyKey)) {
    return { code: "invalid_request" };
  }
  if (input.website) return { code: "invalid_request" };
  const submission = {};
  for (const [field, max] of Object.entries(POPTAVKA_FIELD_LIMITS)) {
    const raw = input[field] ?? "";
    if (typeof raw !== "string" || raw.length > max) return { code: "validation", field };
    const value = raw.trim().normalize("NFC");
    if (value.length > max || (!value && REQUIRED.has(field)) || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)) {
      return { code: "validation", field };
    }
    submission[field] = field === "email" ? value.toLowerCase() : value;
  }
  if (!AREAS.has(submission.oblast)) return { code: "validation", field: "oblast" };
  if (!/^[^\s@<>(),;:]+@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9-]{2,63}$/i.test(submission.email)) {
    return { code: "validation", field: "email" };
  }
  if (submission.odkaz) {
    try {
      const link = new URL(submission.odkaz);
      if (!["http:", "https:"].includes(link.protocol) || link.username || link.password) throw new Error();
    } catch {
      return { code: "validation", field: "odkaz" };
    }
  }
  return { id: input.idempotencyKey, submission };
}

async function receipt(env, row, status) {
  const analyticsClaim = await sign(env.LEADS_WRITE_TOKEN, `lead-measurement:${row.id}`);
  return json({ reference: row.reference, analyticsClaim: `${row.id}.${analyticsClaim}` }, status);
}

async function submit(request, env, ctx) {
  const parsed = parseSubmission(await readJson(request));
  if ("code" in parsed) return json(parsed, 400);
  const { id, submission } = parsed;
  if (env.LEADS_TEST_RECIPIENT && submission.email !== env.LEADS_TEST_RECIPIENT) {
    return json({ code: "preview_email", field: "email" }, 400);
  }
  const serialized = JSON.stringify(submission);
  const now = Date.now();
  const emailBucket = await sign(env.LEADS_WRITE_TOKEN, `email:${submission.email}`);
  const clientBucket = request.headers.get("x-inquiry-client");
  const [write, read] = await env.DB.batch([
    env.DB.prepare(`
      INSERT INTO inquiries (id, reference, received_at, submission, email_bucket, client_bucket)
      SELECT ?1, 'V-' || next_number, ?2, ?3, ?4, ?5
      FROM inquiry_reference_sequence
      WHERE singleton = 1
        AND (SELECT COUNT(*) FROM inquiries WHERE email_bucket = ?4 AND received_at > ?6) < 4
        AND (?5 IS NULL OR (SELECT COUNT(*) FROM inquiries WHERE client_bucket = ?5 AND received_at > ?6) < 10)
      ON CONFLICT(id) DO NOTHING
    `).bind(id, now, serialized, emailBucket, DIGEST.test(clientBucket ?? "") ? clientBucket : null, now - HOUR),
    env.DB.prepare("SELECT id, reference, submission FROM inquiries WHERE id = ?").bind(id),
  ]);
  const row = read.results[0];
  if (!row) return json({ code: "rate_limit" }, 429, { "Retry-After": "3600" });
  if (row.submission !== serialized) return json({ code: "conflict" }, 409);

  if (env.LEADS_MAIL_TRANSPORT !== "off") {
    ctx.waitUntil(drainOutbox(env, id).catch(() => console.error("Inquiry email processing did not finish")));
  }
  return receipt(env, row, write.meta.changes ? 201 : 200);
}

async function measurement(request, env) {
  const data = await readJson(request);
  const [id, signature, extra] = typeof data?.claim === "string" && data.claim.length === 101 ? data.claim.split(".") : [];
  if (extra || !UUID.test(id ?? "") || !DIGEST.test(signature ?? "")
    || !equal(signature, await sign(env.LEADS_WRITE_TOKEN, `lead-measurement:${id}`))) {
    return json({ code: "invalid_request" }, 400);
  }

  const row = await env.DB.prepare(`
    UPDATE inquiries SET measured = 1
    WHERE id = ? AND measured = 0 AND received_at >= ?
    RETURNING json_extract(submission, '$.oblast') AS area
  `).bind(id, Date.now() - 24 * HOUR).first();
  return json(row ? { accepted: true, category: AREAS.get(row.area) ?? "other" } : { accepted: false });
}

async function inbox(url, env) {
  const reference = url.searchParams.get("reference")?.trim().toUpperCase();
  if (reference && !REFERENCE.test(reference)) return json({ code: "invalid_reference" }, 400);
  const before = url.searchParams.get("before");
  let receivedAt = Number.MAX_SAFE_INTEGER;
  let id = "";
  if (before && !reference) {
    const parts = /^(\d{13})\.([a-f0-9-]{36})$/.exec(before);
    if (!parts || !UUID.test(parts[2])) return json({ code: "invalid_cursor" }, 400);
    receivedAt = Number(parts[1]);
    id = parts[2];
  }
  const { results } = await env.DB.prepare(`
    SELECT i.id, i.reference, i.received_at, i.submission,
      c.state AS customer_email, o.state AS office_email
    FROM inquiries i
    JOIN email_outbox c ON c.inquiry_id = i.id AND c.kind = 'customer'
    JOIN email_outbox o ON o.inquiry_id = i.id AND o.kind = 'office'
    WHERE ${reference ? "i.reference = ?" : "(i.received_at, i.id) < (?, ?)"}
    ORDER BY i.received_at DESC, i.id DESC LIMIT 26
  `).bind(...(reference ? [reference] : [receivedAt, id])).all();
  const page = results.slice(0, 25);
  const last = page.at(-1);
  const items = page.map((row) => ({
    reference: row.reference,
    receivedAt: new Date(row.received_at).toISOString(),
    submission: JSON.parse(row.submission),
    customerEmail: row.customer_email,
    officeEmail: row.office_email,
  }));
  return json({ items, nextCursor: results.length === 26 ? `${last.received_at}.${last.id}` : null });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    try {
      const auth = request.headers.get("authorization");
      if (url.pathname === "/inbox" && request.method === "GET") {
        if (!env.LEADS_READ_TOKEN || !equal(auth, `Bearer ${env.LEADS_READ_TOKEN}`)) return json({ code: "unauthorized" }, 401);
        return await inbox(url, env);
      }
      if (request.method === "POST" && ["/submit", "/measurement"].includes(url.pathname)) {
        if (!env.LEADS_WRITE_TOKEN || !equal(auth, `Bearer ${env.LEADS_WRITE_TOKEN}`)) return json({ code: "unauthorized" }, 401);
        return url.pathname === "/submit" ? await submit(request, env, ctx) : await measurement(request, env);
      }
      return json({ code: "not_found" }, 404);
    } catch {
      console.error("Inquiry backend request failed");
      return json({ code: "unavailable" }, 503);
    }
  },
  scheduled(_event, env, ctx) {
    if (env.LEADS_MAIL_TRANSPORT !== "off") {
      ctx.waitUntil(drainOutbox(env).catch(() => console.error("Inquiry email retry did not finish")));
    }
  },
};
