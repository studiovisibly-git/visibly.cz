import { customerConfirmation } from "./email-template.mjs";
import { sendViaSeznam, SMTP_UNCONFIRMED } from "./seznam-smtp.mjs";

const MINUTE = 60 * 1000;
const RETRY_WINDOW = 23 * 60 * MINUTE;

const FIELD_LABELS = {
  oblast: "Služba", source: "Předvyplněno podle", jmeno: "Jméno", firma: "Firma",
  email: "E-mail", telefon: "Telefon", rozmer: "Rozměr", pocet: "Počet",
  termin: "Termín", odkaz: "Odkaz na podklady",
};

function message(env, row, submission) {
  if (row.kind === "customer") {
    return {
      from: env.LEADS_MAIL_FROM,
      to: [submission.email],
      reply_to: env.LEADS_OFFICE_EMAIL,
      ...customerConfirmation(row.reference),
    };
  }
  const details = Object.entries(FIELD_LABELS)
    .filter(([field]) => submission[field])
    .map(([field, label]) => `${label}: ${submission[field]}`);
  return {
    from: env.LEADS_OFFICE_MAIL_FROM || env.LEADS_MAIL_FROM,
    to: [env.LEADS_OFFICE_EMAIL],
    reply_to: submission.email,
    subject: `Poptávka z webu · ${row.reference}`,
    text: [`Referenční číslo: ${row.reference}`, ...details, "", "Zadání:", submission.popis].join("\n"),
  };
}

async function sendViaResend(env, row, mail) {
  if (!env.RESEND_API_KEY || !env.LEADS_MAIL_FROM || !env.LEADS_OFFICE_EMAIL) {
    return { error: "mail_not_configured" };
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `visibly-${row.kind}/${row.inquiry_id}`,
      },
      body: JSON.stringify(mail),
      signal: AbortSignal.timeout(7000),
      redirect: "error",
    });
    const result = await response.json().catch(() => null);
    if (response.ok && typeof result?.id === "string" && result.id) return { providerId: result.id };
    if (response.ok || response.status >= 500) return { error: "provider_unconfirmed", uncertain: true };
    if (response.status === 409 && result?.name !== "concurrent_idempotent_requests") {
      return { error: "idempotency_conflict", permanent: true };
    }
    if (response.status === 400 || response.status === 422) return { error: "provider_rejected", permanent: true };
    const retrySeconds = Number(response.headers.get("retry-after"));
    return {
      error: `provider_${response.status}`,
      retryDelay: Number.isFinite(retrySeconds) ? Math.min(retrySeconds * 1000, 24 * 60 * MINUTE) : 0,
      uncertain: response.status === 409 || response.status === 408,
    };
  } catch {
    return { error: "provider_unconfirmed", uncertain: true };
  }
}

export async function drainOutbox(env, inquiryId = null, maxJobs = 2) {
  const transport = env.LEADS_MAIL_TRANSPORT || "resend";
  for (let i = 0; i < maxJobs; i++) {
    const now = Date.now();
    const lease = crypto.randomUUID();
    const [claimed, lookup] = await env.DB.batch([
      env.DB.prepare(`
        UPDATE email_outbox
        SET lease = ?1, lease_until = ?2, attempts = attempts + 1, state = 'sending'
        WHERE (inquiry_id, kind) = (
          SELECT inquiry_id, kind FROM email_outbox
          WHERE (?3 IS NULL OR inquiry_id = ?3)
            AND ((state = 'pending' AND next_at <= ?4) OR (state = 'sending' AND lease_until <= ?4))
          ORDER BY next_at, inquiry_id, kind LIMIT 1
        )
        RETURNING uncertain_since, attempts, last_error
      `).bind(lease, now + MINUTE, inquiryId, now),
      env.DB.prepare(`
        SELECT e.inquiry_id, e.kind, i.reference, i.received_at, i.submission
        FROM email_outbox e JOIN inquiries i ON i.id = e.inquiry_id
        WHERE e.lease = ?
      `).bind(lease),
    ]);
    const row = lookup.results[0];
    if (!row) return;
    const claim = claimed.results[0];
    const previousUncertainty = claim.uncertain_since;
    const mail = message(env, row, JSON.parse(row.submission));
    let result;
    if (previousUncertainty !== null && (claim.last_error === SMTP_UNCONFIRMED || transport === "seznam")) {
      // SMTP cannot verify acceptance after an interrupted DATA transfer.
      result = { error: SMTP_UNCONFIRMED, permanent: true };
    } else if (transport === "seznam") {
      result = await sendViaSeznam(env, row, mail, async () => {
        const marked = await env.DB.prepare("UPDATE email_outbox SET uncertain_since = ?, last_error = ? WHERE lease = ?")
          .bind(now, SMTP_UNCONFIRMED, lease).run();
        return marked.meta.changes === 1;
      });
    } else if (transport !== "resend") {
      result = { error: "mail_not_configured" };
    } else if (previousUncertainty !== null && previousUncertainty <= now - RETRY_WINDOW) {
      result = { error: "confirmation_window_expired", permanent: true };
    } else {
      // A dead worker leaves a leased job that can be retried with the same
      // provider key during Resend's idempotency window.
      await env.DB.prepare("UPDATE email_outbox SET uncertain_since = ? WHERE lease = ?")
        .bind(previousUncertainty ?? now, lease).run();
      result = await sendViaResend(env, row, mail);
    }

    const backoff = MINUTE * Math.min(360, 2 ** Math.min(claim.attempts, 9));
    const state = result.providerId ? "sent" : result.permanent ? "needs_review" : "pending";
    await env.DB.prepare(`
      UPDATE email_outbox SET state = ?1, next_at = ?2, lease = NULL, lease_until = NULL,
        uncertain_since = ?3, provider_id = ?4, last_error = ?5 WHERE lease = ?6
    `).bind(
      state, Date.now() + Math.max(backoff, result.retryDelay ?? 0),
      result.providerId ? null : previousUncertainty ?? (result.uncertain ? now : null),
      result.providerId ?? null, result.error ?? null, lease,
    ).run();
    if (state === "needs_review") console.error("Inquiry email requires review", row.reference, row.kind, result.error);
  }
}
