import test from "node:test";
import { registerHooks } from "node:module";
import assert from "node:assert/strict";

const resolver = registerHooks({
  resolve(s, context, next) { return next(s === "./consent" ? "./consent.ts" : s, context); },
});
const { trackAcceptedLead, reportContactClick } = await import("./contact-analytics.ts");
resolver.deregister();

function sandbox(t, category = "tisk", accepted = true) {
  const requests = [], events = [];
  let consent = true;
  const previous = { fetch: globalThis.fetch, storage: Object.getOwnPropertyDescriptor(globalThis, "localStorage") };
  globalThis.window = { location: { hostname: "www.visibly.cz" }, gtag: (...args) => events.push(args) };
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true, value: { getItem: () => JSON.stringify({ v: 1, analytics: consent }) },
  });
  globalThis.fetch = async (url, opts) => {
    requests.push([url, JSON.parse(opts.body)]);
    return Response.json({ accepted, category });
  };
  t.after(() => {
    globalThis.fetch = previous.fetch;
    delete globalThis.window;
    if (previous.storage) Object.defineProperty(globalThis, "localStorage", previous.storage);
    else delete globalThis.localStorage;
  });
  return { requests, events, consent: value => { consent = value; } };
}

test("accepted lead includes a validated product only once and keeps the receipt out of GA4", async t => {
  const { events, requests } = sandbox(t);
  await Promise.all([trackAcceptedLead("one-shot", "uv-tisk-na-desky"), trackAcceptedLead("one-shot", "uv-tisk-na-desky")]);
  assert.deepEqual(requests, [["/api/poptavka/mereni", { claim: "one-shot" }]]);
  assert.deepEqual(events, [["event", "generate_lead", { lead_service: "tisk", lead_product: "uv-tisk-na-desky" }]]);
});

test("omit ambiguous, regional, unrecognised and cross-category codes", async t => {
  const { events } = sandbox(t);
  for (const value of [undefined, "tiskarna-ostrava", "webdesign", "__proto__", "samolepky-a-folie?name=Alice"]) {
    await trackAcceptedLead("claim", value);
    assert.deepEqual(events.pop(), ["event", "generate_lead", { lead_service: "tisk" }]);
  }
});

test("no receipt check off production or before consent and no event if consent is revoked", async t => {
  const { events, requests, consent } = sandbox(t);
  window.location.hostname = "localhost";
  await trackAcceptedLead("a", "plakaty");
  window.location.hostname = "visibly.cz";
  consent(false);
  await trackAcceptedLead("b", "plakaty");
  assert.equal(requests.length, 0);
  consent(true);
  const pending = trackAcceptedLead("c", "plakaty");
  consent(false);
  await pending;
  assert.equal(requests.length, 1);
  assert.deepEqual(events, []);
});

test("a rejected or already used claim cannot produce an event", async t => {
  const { events } = sandbox(t, "tisk", false);
  await trackAcceptedLead("duplicate", "bannery-a-plachty");
  assert.deepEqual(events, []);
});

test("count only consented print hub choices and keep example parameters out of event details", t => {
  const { events, consent } = sandbox(t);
  class Anchor extends URL {
    closest() { return this; }
    dataset = {};
  }
  const page = new URL("https://www.visibly.cz/tisk");
  for (const [key, value] of Object.entries({ location: page, Element: Anchor, HTMLAnchorElement: Anchor })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => previous ? Object.defineProperty(globalThis, key, previous) : delete globalThis[key]);
  }
  const click = (href, example = false) => {
    const target = new Anchor(href, page);
    if (example) target.dataset.printExample = "";
    reportContactClick({ isTrusted: true, target });
  };
  click("/tisk/velkoformatovy-tisk");
  click("/tisk/velkoformatovy-tisk#rozmer");
  click("/technologie/uv-tisk-na-desky?sirka=120&lokalita=Ostrava#kalkulace", true);
  click("/polepy/polepy-vyloh?folie=tistena&skla=200x100x2#cena", true);
  click("/reklama/reklamni-cedule?sirka=120&pocet=5#zadani", true);
  click("/reklama/reklamni-cedule#zadani");
  click("/polepy/polepy-aut");
  click("/technologie/cizi-stranka");
  click("https://example.com/tisk/plakaty");
  consent(false);
  click("/tisk/plakaty");
  consent(true);
  page.pathname = "/moravskoslezsky-kraj";
  const regional = new Anchor("/tisk/bannery-a-plachty?vzor=kraj#cena", page);
  regional.dataset.printExample = "";
  reportContactClick({ isTrusted: true, target: regional });
  click("/technologie/solventni-tisk?lokalita=Krnov#kalkulace");
  page.pathname = "/pro-agentury";
  click("/tisk/plakaty");
  assert.deepEqual(events, [
    ["event", "print_product_click", { lead_product: "velkoformatovy-tisk", print_link: "detail" }],
    ["event", "print_product_click", { lead_product: "velkoformatovy-tisk", print_link: "configurator" }],
    ["event", "print_product_click", { lead_product: "uv-tisk-na-desky", print_link: "example" }],
    ["event", "print_product_click", { lead_product: "polepy-vyloh", print_link: "example" }],
    ["event", "print_product_click", { lead_product: "reklamni-cedule", print_link: "example" }],
    ["event", "print_product_click", { lead_product: "reklamni-cedule", print_link: "configurator" }],
    ["event", "print_product_click", { lead_product: "bannery-a-plachty", print_link: "example" }],
    ["event", "print_product_click", { lead_product: "solventni-tisk", print_link: "configurator" }],
  ]);
});
