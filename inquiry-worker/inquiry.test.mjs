import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import tls from "node:tls";
import SMTPConnection from "nodemailer/lib/smtp-connection/index.js";
import { OBLASTI, POPTAVKA_FIELD_LIMITS, POPTAVKA_MAX_BODY_BYTES } from "../lib/poptavka.ts";
import worker from "./index.mjs";

const SCHEMA = readFileSync(new URL("./migrations/0001_inquiries.sql", import.meta.url), "utf8");
const SHORT_REFERENCES = readFileSync(new URL("./migrations/0002_short_references.sql", import.meta.url), "utf8");
const FIRST_ID = "00000001-1234-4abc-8123-123456789abc";
const HOUR = 60 * 60 * 1000;

function d1Adapter(sqlite) {
  function prepare(sql, args = []) {
    const statement = sqlite.prepare(sql);
    function execute() {
      const count = sqlite.prepare("SELECT total_changes() AS count");
      const before = count.get().count;
      const results = statement.all(...args).map((row) => ({ ...row }));
      return { results, meta: { changes: count.get().count - before } };
    }
    return {
      bind: (...values) => prepare(sql, values),
      all: async () => execute(),
      run: async () => execute(),
      first: async () => statement.get(...args) ?? null,
      execute,
    };
  }
  return {
    prepare,
    async batch(statements) {
      sqlite.exec("BEGIN IMMEDIATE");
      try {
        const results = statements.map((statement) => statement.execute());
        sqlite.exec("COMMIT");
        return results;
      } catch (error) {
        sqlite.exec("ROLLBACK");
        throw error;
      }
    },
  };
}

function providerAccepted(id) {
  return Response.json({ id });
}

function fixture(t, deliver = (call) => providerAccepted(call.key)) {
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(SCHEMA);
  sqlite.exec(SHORT_REFERENCES);
  const env = {
    DB: d1Adapter(sqlite),
    LEADS_WRITE_TOKEN: "test-write-token",
    LEADS_READ_TOKEN: "test-read-token",
    RESEND_API_KEY: "test-email-token",
    LEADS_MAIL_FROM: '"Tým Visibly [visibly.cz]" <potvrzeni@visibly.example>',
    LEADS_OFFICE_MAIL_FROM: '"Poptávky [visibly.cz]" <potvrzeni@visibly.example>',
    LEADS_OFFICE_EMAIL: "office@visibly.example",
  };
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(options.method, "POST");
    const call = {
      key: new Headers(options.headers).get("idempotency-key"),
      message: JSON.parse(options.body),
    };
    calls.push(call);
    return deliver(call);
  });
  t.after(() => sqlite.close());

  const pending = [];
  const ctx = { waitUntil: (promise) => pending.push(promise) };
  async function request(path, { method = "POST", token = env.LEADS_WRITE_TOKEN, body, headers } = {}) {
    const requestHeaders = new Headers(headers);
    if (token) requestHeaders.set("Authorization", `Bearer ${token}`);
    if (body !== undefined) requestHeaders.set("Content-Type", "application/json");
    const response = await worker.fetch(new Request(`https://inquiry.example${path}`, {
      method,
      headers: requestHeaders,
      body: body === undefined || typeof body === "string" ? body : JSON.stringify(body),
    }), env, ctx);
    return { status: response.status, headers: response.headers, body: await response.json() };
  }
  function submit(fields) {
    return request("/submit", { body: submission(fields) });
  }
  function inbox(query = "") {
    return request(`/inbox${query}`, { method: "GET", token: env.LEADS_READ_TOKEN });
  }
  function settle() {
    return Promise.all(pending.splice(0));
  }
  function cron() {
    worker.scheduled({}, env, ctx);
    return settle();
  }
  function outbox() {
    return sqlite.prepare("SELECT * FROM email_outbox ORDER BY inquiry_id, kind")
      .all().map((row) => ({ ...row }));
  }
  return { sqlite, env, calls, request, submit, inbox, settle, cron, outbox };
}

function submission(overrides) {
  return {
    idempotencyKey: FIRST_ID,
    oblast: OBLASTI.tisk,
    popis: "Prosím o kalkulaci tisku dvou bannerů.",
    jmeno: "Zkušební kontakt",
    email: "customer@example.com",
    odkaz: "https://example.com/podklady",
    ...overrides,
  };
}

function fakeSeznam(t, env, send) {
  env.LEADS_MAIL_TRANSPORT = "seznam";
  env.LEADS_SMTP_USER = "potvrzeni@visibly.example";
  env.LEADS_SMTP_PASSWORD = "test-only-smtp-password";
  t.mock.method(tls, "connect", (options) => {
    assert.deepEqual(options, {
      host: "smtp.seznam.cz", port: 465, servername: "smtp.seznam.cz", rejectUnauthorized: true,
    });
    const socket = Object.assign(new EventEmitter(), { authorized: true, destroy() {} });
    queueMicrotask(() => socket.emit("secureConnect"));
    return socket;
  });
  t.mock.method(SMTPConnection.prototype, "connect", (callback) => callback());
  t.mock.method(SMTPConnection.prototype, "login", (auth, callback) => {
    assert.equal(auth.user, env.LEADS_SMTP_USER);
    callback();
  });
  t.mock.method(SMTPConnection.prototype, "send", send);
  t.mock.method(SMTPConnection.prototype, "close", function () {
    this.options.connection.destroy();
  });
}

test("commits the inquiry and both email jobs before delivering a receipt", async (t) => {
  const gate = Promise.withResolvers();
  const store = fixture(t, async (call) => {
    await gate.promise;
    return providerAccepted(call.key);
  });
  const optionalFields = {
    firma: "Zkušební firma s.r.o.",
    telefon: "+420 222 111 000",
    rozmer: "120 × 80 cm",
    pocet: "2 ks",
    termin: "Do konce týdne",
    source: "Katalog textilu — TEST SKU",
  };
  const completeSubmission = submission(optionalFields);

  try {
    const result = await store.submit(optionalFields);
    assert.equal(result.status, 201);
    assert.equal(result.headers.get("cache-control"), "no-store");
    assert.equal(result.body.reference, "V-1001");
    assert.match(result.body.analyticsClaim, new RegExp(`^${FIRST_ID}\\.[a-f0-9]{64}$`));
    const stored = store.sqlite.prepare("SELECT reference, submission FROM inquiries").get();
    assert.equal(stored.reference, result.body.reference);
    assert.equal(JSON.parse(stored.submission).popis, submission().popis);
    assert.deepEqual(store.outbox().map((row) => row.kind), ["customer", "office"]);
    assert.ok(store.outbox().every((row) => ["pending", "sending"].includes(row.state)));

    const inbox = await store.inbox();
    assert.equal(inbox.status, 200);
    assert.equal(inbox.body.items[0].reference, result.body.reference);
    assert.deepEqual(inbox.body.items[0].submission, Object.fromEntries(
      Object.keys(POPTAVKA_FIELD_LIMITS).map((field) => [field, completeSubmission[field]]),
    ));
    assert.equal(inbox.body.nextCursor, null);
  } finally {
    gate.resolve();
    await store.settle();
  }

  assert.deepEqual(store.outbox().map((row) => row.state), ["sent", "sent"]);
  const [customer, office] = store.calls;
  const { reference } = store.sqlite.prepare("SELECT reference FROM inquiries").get();
  assert.equal(customer.message.from, store.env.LEADS_MAIL_FROM);
  assert.deepEqual(customer.message.to, [submission().email]);
  assert.equal(customer.message.reply_to, store.env.LEADS_OFFICE_EMAIL);
  assert.equal(customer.message.subject, `Děkujeme za poptávku · ${reference}`);
  assert.equal(customer.message.text, `Dobrý den,

děkujeme, že jste nám napsali. Podíváme se na vaše zadání a ozveme se vám s návrhem, jak dál.

Máte po ruce fotku, rozměry nebo návrh? Klidně nám je pošlete v odpovědi.

Číslo poptávky: ${reference}

Hezký den!

Tým Visibly

studio visibly s.r.o.
-----------------------
Komárovská 2662/2
746 01 Opava

m: +420 603 750 631
e: chci@visibly.cz
w: www.visibly.cz`);
  assert.ok(customer.message.html.includes(`Číslo poptávky: ${reference}</p>`));
  assert.match(customer.message.html, /font-family:'Courier New',Courier,monospace/);
  assert.ok(customer.message.html.includes('href="mailto:chci@visibly.cz"'));
  assert.ok(customer.message.html.includes('href="https://www.visibly.cz/"'));
  assert.doesNotMatch(customer.message.text, /kalkulaci tisku/);
  assert.doesNotMatch(customer.message.html, /kalkulaci tisku/);
  assert.equal(office.message.from, store.env.LEADS_OFFICE_MAIL_FROM);
  assert.deepEqual(office.message.to, [store.env.LEADS_OFFICE_EMAIL]);
  assert.equal(office.message.reply_to, submission().email);
  assert.equal(office.message.subject, `Poptávka z webu · ${reference}`);
  assert.equal(office.message.html, undefined);
  assert.equal(office.message.text, `Referenční číslo: ${reference}
Služba: ${completeSubmission.oblast}
Předvyplněno podle: ${completeSubmission.source}
Jméno: ${completeSubmission.jmeno}
Firma: ${completeSubmission.firma}
E-mail: ${completeSubmission.email}
Telefon: ${completeSubmission.telefon}
Rozměr: ${completeSubmission.rozmer}
Počet: ${completeSubmission.pocet}
Termín: ${completeSubmission.termin}
Odkaz na podklady: ${completeSubmission.odkaz}

Zadání:
${completeSubmission.popis}`);
});

test("the isolated preview accepts only the test address and keeps mail queued while off", async (t) => {
  const store = fixture(t);
  store.env.LEADS_TEST_RECIPIENT = "studio@example.com";
  store.env.LEADS_MAIL_TRANSPORT = "off";
  store.env.LEADS_OFFICE_EMAIL = "studio@example.com";
  const external = await store.submit();
  assert.equal(external.status, 400);
  assert.deepEqual(external.body, { code: "preview_email", field: "email" });
  assert.deepEqual((await store.inbox()).body.items, []);

  const allowed = await store.submit({ email: "studio@example.com" });
  assert.equal(allowed.status, 201);
  await store.settle();
  await store.cron();
  assert.deepEqual(store.outbox().map((row) => row.state), ["pending", "pending"]);
  assert.equal(store.calls.length, 0);
});

test("Seznam sends independent messages with a committed attempt and stable Message-IDs", async (t) => {
  const store = fixture(t);
  const smtpMessages = [];
  fakeSeznam(t, store.env, (envelope, raw, done) => {
    const active = store.outbox().filter((row) => row.state === "sending");
    assert.equal(active.length, 1);
    assert.ok(active[0].uncertain_since);
    assert.equal(active[0].last_error, "smtp_unconfirmed");
    smtpMessages.push({ envelope, text: raw.toString() });
    done(null, { accepted: envelope.to });
  });
  assert.equal((await store.submit()).status, 201);
  await store.settle();
  assert.deepEqual(store.outbox().map((row) => [row.state, row.provider_id]), [
    ["sent", `<visibly-customer.${FIRST_ID}@visibly.cz>`],
    ["sent", `<visibly-office.${FIRST_ID}@visibly.cz>`],
  ]);
  assert.equal(store.calls.length, 0);
  assert.equal(smtpMessages[0].envelope.from, "potvrzeni@visibly.example");
  assert.deepEqual(smtpMessages.map((message) => message.envelope.to), [
    ["customer@example.com"], ["office@visibly.example"],
  ]);
  assert.match(smtpMessages[0].text, /Reply-To: office@visibly\.example/i);
  assert.match(smtpMessages[1].text, /Reply-To: customer@example\.com/i);
  const [customerHeader, officeHeader] = smtpMessages.map(({ text }) => text.replace(/\r\n[\t ]+/g, " "));
  assert.match(customerHeader, /^From: =\?UTF-8\?Q\?T=C3=BDm_Visibly_=5Bvisibly=2Ecz=5D\?= <potvrzeni@visibly\.example>\r?$/mi);
  assert.match(officeHeader, /^From: =\?UTF-8\?Q\?Popt=C3=A1vky_=5Bvisibly=2Ecz=5D\?= <potvrzeni@visibly\.example>\r?$/mi);
  assert.doesNotMatch(smtpMessages[1].text, /^(Firma|Telefon):/mi);
  for (const { text } of smtpMessages) {
    assert.match(text, /^Content-Type: text\/plain; charset=utf-8\r?$/mi);
  }
  assert.match(smtpMessages[0].text, /^Content-Type: multipart\/alternative;/mi);
  assert.match(smtpMessages[0].text, /^Content-Type: text\/html; charset=utf-8\r?$/mi);
  assert.doesNotMatch(smtpMessages[1].text, /^Content-Type: text\/html;/mi);
});

test("Seznam retries a definite temporary rejection but leaves an ambiguous DATA outcome for review", async (t) => {
  const store = fixture(t);
  const attempts = [];
  fakeSeznam(t, store.env, (envelope, raw, done) => {
    const unfolded = raw.toString().replace(/\r\n[\t ]+/g, " ");
    const id = /^Message-ID: (.+)\r?$/im.exec(unfolded)?.[1];
    assert.ok(id);
    attempts.push(id);
    if (attempts.length === 1) {
      done(Object.assign(new Error("definitely not accepted"), { responseCode: 451 }));
    } else if (attempts.length === 2) {
      done(new Error("connection lost after DATA"));
    } else {
      done(null, { accepted: envelope.to });
    }
  });
  assert.equal((await store.submit()).status, 201);
  await store.settle();
  assert.deepEqual(store.outbox().map((row) => [row.kind, row.state, row.last_error]), [
    ["customer", "pending", "smtp_451"],
    ["office", "needs_review", "smtp_unconfirmed"],
  ]);
  store.sqlite.exec("UPDATE email_outbox SET next_at = 0");
  await store.cron();
  assert.equal(attempts.length, 3);
  assert.equal(attempts[0], attempts[2]);
  assert.notEqual(attempts[0], attempts[1]);
  assert.deepEqual(store.outbox().map((row) => row.state), ["sent", "needs_review"]);
});

test("an abandoned Seznam send is held for review even if the configured transport changes", async (t) => {
  const store = fixture(t);
  assert.equal((await store.submit()).status, 201);
  await store.settle();
  store.sqlite.prepare(`
    UPDATE email_outbox
    SET state = 'sending', next_at = 0, lease = 'interrupted', lease_until = 1,
      uncertain_since = ?, last_error = 'smtp_unconfirmed'
    WHERE kind = 'customer'
  `).run(Date.now());
  const resendCalls = store.calls.length;
  await store.cron();
  assert.equal(store.calls.length, resendCalls);
  assert.equal(store.outbox()[0].state, "needs_review");
});

test("rolls back the inquiry when creation of an outbox job fails", async (t) => {
  const store = fixture(t);
  t.mock.method(console, "error", () => {});
  store.sqlite.exec(`
    CREATE TRIGGER reject_test_office BEFORE INSERT ON email_outbox
    WHEN NEW.kind = 'office' BEGIN SELECT RAISE(ABORT, 'test failure'); END;
  `);

  const unavailable = await store.submit();
  assert.equal(unavailable.status, 503);
  assert.deepEqual(unavailable.body, { code: "unavailable" });
  assert.equal(store.sqlite.prepare("SELECT COUNT(*) AS count FROM inquiries").get().count, 0);
  assert.deepEqual(store.outbox(), []);
  assert.deepEqual(store.calls, []);

  store.sqlite.exec("DROP TRIGGER reject_test_office");
  const retry = await store.submit();
  assert.equal(retry.status, 201);
  assert.equal(retry.body.reference, "V-1001");
  await store.settle();
  assert.equal(store.outbox().length, 2);
});

test("replays the same reference on concurrent duplicates and rejects changed data", async (t) => {
  const store = fixture(t);
  const first = await Promise.all([store.submit(), store.submit({ email: " Customer@Example.com " })]);
  assert.deepEqual(first.map((result) => result.status).sort(), [200, 201]);
  assert.deepEqual(first[0].body, first[1].body);
  const conflict = await store.submit({ popis: "Jiné zadání se stejným klíčem" });
  assert.equal(conflict.status, 409);
  assert.deepEqual(conflict.body, { code: "conflict" });
  await store.settle();
  assert.equal(store.sqlite.prepare("SELECT COUNT(*) AS count FROM inquiries").get().count, 1);
  assert.deepEqual(store.calls.map((call) => call.key).sort(), [
    `visibly-customer/${FIRST_ID}`, `visibly-office/${FIRST_ID}`,
  ]);
});

test("allocates short references and supports exact lookup without changing legacy receipts", async (t) => {
  const store = fixture(t);
  store.env.LEADS_MAIL_TRANSPORT = "off";
  const legacyId = `11111111${FIRST_ID.slice(8)}`;
  const legacyReference = "VP-1111111112344ABC";
  const payload = submission();
  const legacyFields = Object.fromEntries(Object.keys(POPTAVKA_FIELD_LIMITS).map((field) => [field, payload[field] ?? ""]));
  store.sqlite.prepare("INSERT INTO inquiries (id, reference, received_at, submission, email_bucket) VALUES (?, ?, ?, ?, ?)")
    .run(legacyId, legacyReference, Date.now() - 1, JSON.stringify(legacyFields), "legacy-email");

  const first = await store.submit();
  assert.equal(first.status, 201);
  assert.equal(first.body.reference, "V-1001");
  store.sqlite.exec(SHORT_REFERENCES);
  const replay = await store.submit({ idempotencyKey: legacyId });
  assert.equal(replay.status, 200);
  assert.equal(replay.body.reference, legacyReference);
  const second = await store.submit({ idempotencyKey: `22222222${FIRST_ID.slice(8)}` });
  assert.equal(second.body.reference, "V-1002");

  for (const [query, expected] of [["v-1001", "V-1001"], [legacyReference.toLowerCase(), legacyReference]]) {
    const result = await store.inbox(`?reference=${query}`);
    assert.equal(result.status, 200);
    assert.deepEqual(result.body.items.map((row) => row.reference), [expected]);
    assert.equal(result.body.nextCursor, null);
  }
  assert.deepEqual((await store.inbox("?reference=V-1234")).body, { items: [], nextCursor: null });
  assert.equal((await store.inbox("?reference=V-123")).status, 400);
});

test("requires scoped authorization and rejects invalid submissions without saving them", async (t) => {
  const store = fixture(t);
  assert.equal((await store.request("/submit", { token: null, body: submission() })).status, 401);
  assert.equal((await store.request("/submit", { token: store.env.LEADS_READ_TOKEN, body: submission() })).status, 401);
  assert.equal((await store.request("/inbox", { method: "GET" })).status, 401);
  assert.equal((await store.request("/inbox", { method: "GET", token: null })).status, 401);
  assert.equal((await store.request("/measurement", { token: store.env.LEADS_READ_TOKEN, body: {} })).status, 401);
  assert.equal((await store.request("/submit", { method: "GET" })).status, 404);
  const rejected = [
    [submission({ email: "wrong.example.com" }), { code: "validation", field: "email" }],
    [submission({ oblast: "" }), { code: "validation", field: "oblast" }],
    [submission({ popis: " " }), { code: "validation", field: "popis" }],
    [submission({ odkaz: "ftp://example.com" }), { code: "validation", field: "odkaz" }],
    [submission({ jmeno: "a".repeat(121) }), { code: "validation", field: "jmeno" }],
    [submission({ idempotencyKey: "wrong" }), { code: "invalid_request" }],
    [submission({ website: "https://example.com" }), { code: "invalid_request" }],
    [JSON.stringify(submission({ padding: "ä".repeat(POPTAVKA_MAX_BODY_BYTES / 2) })), { code: "invalid_request" }],
    ["{", { code: "invalid_request" }],
  ];
  for (const [body, expected] of rejected) {
    const result = await store.request("/submit", { body });
    assert.equal(result.status, 400);
    assert.deepEqual(result.body, expected);
  }
  assert.equal(store.sqlite.prepare("SELECT COUNT(*) AS count FROM inquiries").get().count, 0);
  assert.deepEqual(store.calls, []);
});

test("accepts a fully populated form with long multibyte values", async (t) => {
  const store = fixture(t);
  store.env.LEADS_MAIL_TRANSPORT = "off";
  const url = "https://example.com/";
  const payload = submission({
    popis: "界".repeat(POPTAVKA_FIELD_LIMITS.popis),
    source: "界".repeat(POPTAVKA_FIELD_LIMITS.source),
    rozmer: "界".repeat(POPTAVKA_FIELD_LIMITS.rozmer),
    pocet: "界".repeat(POPTAVKA_FIELD_LIMITS.pocet),
    termin: "界".repeat(POPTAVKA_FIELD_LIMITS.termin),
    odkaz: url + "界".repeat(POPTAVKA_FIELD_LIMITS.odkaz - url.length),
    jmeno: "界".repeat(POPTAVKA_FIELD_LIMITS.jmeno),
    firma: "界".repeat(POPTAVKA_FIELD_LIMITS.firma),
    telefon: "+" + "1".repeat(POPTAVKA_FIELD_LIMITS.telefon - 1),
  });
  assert.ok(Buffer.byteLength(JSON.stringify(payload)) > 16 * 1024);
  assert.equal((await store.request("/submit", { body: payload })).status, 201);
  assert.deepEqual((await store.inbox()).body.items[0].submission, Object.fromEntries(
    Object.keys(POPTAVKA_FIELD_LIMITS).map((field) => [field, payload[field]]),
  ));
});

test("rate-limits new requests per email and keeps an accepted receipt available", async (t) => {
  const store = fixture(t);
  const first = await store.submit();
  assert.equal(first.status, 201);
  for (let i = 2; i <= 4; i++) {
    assert.equal((await store.submit({ idempotencyKey: `0000000${i}${FIRST_ID.slice(8)}` })).status, 201);
  }
  const limited = await store.submit({ idempotencyKey: `00000005${FIRST_ID.slice(8)}` });
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get("retry-after"), "3600");
  const replay = await store.submit();
  assert.equal(replay.status, 200);
  assert.deepEqual(replay.body, first.body);
  await store.settle();
  assert.equal(store.outbox().length, 8);
});

test("an accepted inquiry can be measured once and forged or expired claims are rejected", async (t) => {
  const store = fixture(t);
  const saved = await store.submit();
  const claim = saved.body.analyticsClaim;
  const forged = `${claim.slice(0, -1)}${claim.endsWith("0") ? "1" : "0"}`;
  const invalid = await store.request("/measurement", { body: { claim: forged } });
  assert.equal(invalid.status, 400);
  const replies = await Promise.all(Array.from({ length: 8 }, () => store.request("/measurement", { body: { claim } })));
  assert.ok(replies.every((reply) => reply.status === 200));
  assert.deepEqual(replies.filter(({ body }) => body.accepted).map(({ body }) => body), [
    { accepted: true, category: "tisk" },
  ]);
  assert.ok(replies.filter(({ body }) => !body.accepted).every(({ body }) => Object.keys(body).length === 1));
  assert.equal(store.sqlite.prepare("SELECT measured FROM inquiries WHERE id = ?").get(FIRST_ID).measured, 1);

  const expiredId = `00000002${FIRST_ID.slice(8)}`;
  const expired = await store.submit({ idempotencyKey: expiredId });
  store.sqlite.prepare("UPDATE inquiries SET received_at = ? WHERE id = ?").run(Date.now() - 25 * HOUR, expiredId);
  assert.deepEqual((await store.request("/measurement", { body: { claim: expired.body.analyticsClaim } })).body, { accepted: false });
  await store.settle();
});

test("provider failure keeps work pending and reuses the same idempotency key and email on retry", async (t) => {
  let declined = false;
  const store = fixture(t, (call) => {
    if (call.key.startsWith("visibly-customer/") && !declined) {
      declined = true;
      return Response.json({}, { status: 503 });
    }
    return providerAccepted(call.key);
  });
  assert.equal((await store.submit()).status, 201);
  await store.settle();
  const [customer, office] = store.outbox();
  assert.equal(customer.state, "pending");
  assert.equal(customer.attempts, 1);
  assert.equal(customer.lease_until, null);
  assert.equal(customer.last_error, "provider_unconfirmed");
  assert.ok(customer.next_at > Date.now());
  assert.ok(customer.uncertain_since > 0);
  assert.equal(office.state, "sent");

  await store.cron();
  assert.equal(store.calls.length, 2);
  store.sqlite.prepare("UPDATE email_outbox SET next_at = 0 WHERE kind = 'customer'").run();
  await store.cron();
  assert.equal(store.calls.length, 3);
  assert.deepEqual(store.calls[0], store.calls[2]);
  assert.equal(store.outbox()[0].state, "sent");
  assert.equal(store.outbox()[0].attempts, 2);
  assert.equal(store.outbox()[0].uncertain_since, null);
});

test("concurrent cron invocations respect leases and recover an abandoned send", async (t) => {
  const store = fixture(t);
  const timestamp = Date.now();
  store.sqlite.prepare("INSERT INTO inquiries VALUES (?, ?, ?, ?, ?, NULL, 0)")
    .run(FIRST_ID, "VP-CHECK-LEASE", timestamp - HOUR, JSON.stringify(submission()), "lease");
  store.sqlite.prepare(`
    UPDATE email_outbox SET state = 'sending', attempts = 1,
      lease = 'dead-worker-' || kind, lease_until = ?, uncertain_since = ?
  `).run(timestamp + HOUR, timestamp - HOUR);
  await store.cron();
  assert.equal(store.calls.length, 0);
  store.sqlite.prepare("UPDATE email_outbox SET lease_until = 0").run();
  await Promise.all(Array.from({ length: 4 }, () => store.cron()));

  assert.deepEqual(store.calls.map((call) => call.key).sort(), [
    `visibly-customer/${FIRST_ID}`, `visibly-office/${FIRST_ID}`,
  ]);
  assert.deepEqual(store.outbox().map((row) => [row.state, row.attempts, row.lease]), [
    ["sent", 2, null], ["sent", 2, null],
  ]);
});

test("moves an uncertain delivery to review when the provider deduplication window has passed", async (t) => {
  const store = fixture(t);
  t.mock.method(console, "error", () => {});
  const timestamp = Date.now() - 24 * HOUR;
  store.sqlite.prepare("INSERT INTO inquiries VALUES (?, ?, ?, ?, ?, NULL, 0)")
    .run(FIRST_ID, "VP-CHECK-EXPIRY", timestamp, JSON.stringify(submission()), "expiry");
  store.sqlite.prepare("UPDATE email_outbox SET uncertain_since = ?").run(timestamp);
  await store.cron();
  assert.deepEqual(store.calls, []);
  assert.deepEqual(store.outbox().map((row) => [row.state, row.last_error]), [
    ["needs_review", "confirmation_window_expired"], ["needs_review", "confirmation_window_expired"],
  ]);
});

test("inbox paginates without gaps or duplicates when rows share a timestamp", async (t) => {
  const store = fixture(t);
  const timestamp = Date.now();
  const add = store.sqlite.prepare("INSERT INTO inquiries VALUES (?, ?, ?, ?, ?, NULL, 0)");
  const references = [];
  for (let i = 0; i < 27; i++) {
    const id = `${String(i).padStart(8, "0")}${FIRST_ID.slice(8)}`;
    const reference = `VP-PAGE-${i}`;
    add.run(id, reference, timestamp, JSON.stringify(submission()), "pagination");
    references.unshift(reference);
  }
  assert.equal((await store.inbox("?before=wrong")).status, 400);
  const first = await store.inbox();
  assert.equal(first.status, 200);
  assert.equal(first.body.items.length, 25);
  assert.equal(first.body.items[0].customerEmail, "pending");
  assert.equal(first.body.items[0].officeEmail, "pending");
  assert.ok(first.body.nextCursor);
  const second = await store.inbox(`?before=${encodeURIComponent(first.body.nextCursor)}`);
  assert.equal(second.status, 200);
  assert.equal(second.body.nextCursor, null);
  assert.deepEqual([...first.body.items, ...second.body.items].map(({ reference }) => reference), references);
});
