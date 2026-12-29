import assert from "node:assert/strict";
import test from "node:test";
import { WEB_SLUG, webFields, webInquiryUrl, webKinds, webOptions } from "./web-order.ts";
import { OBLASTI, POPTAVKA_FIELD_LIMITS, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const page = "/webdesign";
const generic = poptavkaUrl(WEB_SLUG);
const empty = { kind: null, pages: null, options: [] };
const full = { kind: "redesign", pages: 7, options: ["sprava", "texty"] };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;

test("the web inquiry opens with no sample choices and belongs to the studio", () => {
  assert.equal(tematStranky(page).slug, WEB_SLUG);
  assert.equal(oblastSluzby(WEB_SLUG, null), OBLASTI.studio);
  assert.equal(temaListy(page, null).href, generic);
  assert.equal(webInquiryUrl(empty), generic);
  const fields = webFields(params(generic));
  assert.equal(fields.description, "");
  assert.match(fields.question, /web/);
});

test("every website type, page count or service can be transferred independently", () => {
  const questions = new Set();
  for (const [kind, label] of Object.entries(webKinds)) {
    const url = webInquiryUrl({ ...empty, kind });
    const fields = webFields(params(url));
    assert.equal(fields.description, label + "\n");
    questions.add(fields.question);
    assert.equal(temaListy(page, url).href, url);
  }
  assert.equal(questions.size, 4);
  for (const pages of [1, 2, 99]) {
    const url = webInquiryUrl({ ...empty, pages });
    assert.equal(webFields(params(url)).description, `Přibližný počet stránek – ${pages}\n`);
    assert.equal(temaListy(page, url).href, url);
  }
  for (const [option, label] of Object.entries(webOptions)) {
    const url = webInquiryUrl({ ...empty, options: [option] });
    assert.equal(webFields(params(url)).description, `Další služby – ${label.toLowerCase()}\n`);
    assert.equal(temaListy(page, url).href, url);
  }
});

test("a redesign keeps the brief in a stable order and the actual website URL private", () => {
  const href = webInquiryUrl({ ...full, url: "https://example.org", text: "private" });
  assert.equal(href, "/kontakt?sluzba=webdesign&web=redesign&stranek=7&doplnky=texty%2Csprava#poptavka");
  assert.equal(webInquiryUrl({ ...full, options: ["texty", "sprava", "texty"] }), href);
  const query = params(href);
  query.append("utm_source", "private");
  const fields = webFields(query);
  assert.equal(fields.description, "Redesign\nPřibližný počet stránek – 7\nDalší služby – texty, správa webu\n");
  assert.match(fields.files, /současný web/);
  const all = webFields(params(webInquiryUrl({ ...full, options: Object.keys(webOptions) })));
  assert.ok(all.description.length < POPTAVKA_FIELD_LIMITS.popis);
  assert.equal(temaListy(page, href).href, href);
  assert.equal(temaListy("/kontakt", href).href, "#poptavka");
  assert.equal(temaListy("/navrh-loga-a-vizualni-identity", href).href, poptavkaUrl("navrh-loga-a-vizualni-identity"));
});

test("invalid pages, types or options never prefill a partial web inquiry", () => {
  const href = webInquiryUrl(full);
  for (const pages of [0, -1, 1.5, 100, NaN, Infinity, "7"]) {
    assert.equal(webInquiryUrl({ ...full, pages }), generic);
  }
  assert.equal(webInquiryUrl({ ...full, kind: "constructor" }), generic);
  assert.equal(webInquiryUrl({ ...full, options: ["texty", "__proto__"] }), generic);
  for (const [key, values] of Object.entries({
    web: ["", "constructor", "__proto__", "redesign\nweb", "texty"],
    stranek: ["", "0", "00", "100", "-1", "3,5", "1.5", "1e1", " 7", "7\n", "7 ks"],
    doplnky: ["", "texty,texty", "sprava,", "foto", "texty,constructor", "__proto__"],
  })) {
    for (const value of values) {
      const query = params(href);
      query.set(key, value);
      assert.equal(webFields(query), null);
    }
  }
});

test("duplicate or unrelated parameters cannot mix web requests with other services", () => {
  const href = webInquiryUrl(full);
  for (const key of ["sluzba", "web", "stranek", "doplnky", "realizace", "produkt", "vyber", "misto", "zadani", "rozsah", "nosic", "odkaz"]) {
    const query = params(href);
    query.append(key, query.get(key) ?? "1");
    assert.equal(webFields(query), null);
  }
  assert.equal(webFields(params(href.replace("webdesign", "navrh-loga-a-vizualni-identity"))), null);
  assert.equal(webFields(params(poptavkaUrl())), null);
});
