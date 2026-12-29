import assert from "node:assert/strict";
import test from "node:test";
import {
  AGENCY_SLUG, agencyArtwork, agencyCount, agencyDate, agencyDelivery, agencyDimension, agencyFields,
  agencyFinishes, agencyInquiryUrl, agencyMaterials, agencyPriceUrl, agencyProducts, emptyAgencyOrder, splitAgencyHref, agencyExample, outdatedSplit,
} from "./agency-order.ts";
import { OBLASTI, OSTATNI_STRANKY, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const page = "/pro-agentury";
const generic = poptavkaUrl(AGENCY_SLUG);
const params = url => new URL(url, "https://www.visibly.cz").searchParams;
const select = values => agencyInquiryUrl({ ...emptyAgencyOrder, ...values });
const fields = values => agencyFields(params(select(values)));
const series = {
  product: "bannery", material: "plny", width: "3000", height: "1000", quantity: "12", motifs: "3",
  finish: "lem-oka", artwork: "pdf", date: "2027-01-15", delivery: "klient",
};

test("a partner starts in print with the correct source and no demonstration data", () => {
  assert.deepEqual(OSTATNI_STRANKY[AGENCY_SLUG], { oblast: OBLASTI.tisk, label: "Tisk pro agentury" });
  assert.equal(tematStranky(page).slug, AGENCY_SLUG);
  assert.equal(temaListy(page, null).href, generic);
  assert.equal(agencyInquiryUrl(null), generic);
  assert.equal(select({}), generic);
  const draft = fields({});
  assert.equal(draft.priceList, false);
  for (const key of ["description", "rozmer", "pocet", "termin"]) assert.equal(draft[key], "");
});

test("banner series uses dedicated fields, keeps its owner and never serializes file or client details", () => {
  const url = select({ ...series, company: "agentura", address: "private", odkaz: "https://example.org" });
  assert.equal(url, "/kontakt?sluzba=pro-agentury&tisk=bannery&material=plny&sirka=3000&vyska=1000&pocet=12&motivy=3&dokonceni=lem-oka&data=pdf&termin=2027-01-15&predani=klient#poptavka");
  assert.equal(temaListy(page, url).href, url);
  assert.equal(temaListy(page, "/kontakt?sluzba=tisk&pocet=12#poptavka").href, generic);
  assert.equal(temaListy("/tisk", url).href, poptavkaUrl("tisk"));
  const draft = fields(series);
  assert.equal(draft.rozmer, "3000 × 1000 mm");
  assert.equal(draft.pocet, "12");
  assert.equal(draft.termin, "15. 01. 2027");
  for (const item of ["Bannery", "Materiál – Plný banner", "Počet motivů – 3", "Zpevněný lem a oka", "PDF", "neutrálním balení"]) {
    assert.ok(draft.description.includes(item));
  }
  assert.doesNotMatch(draft.description, /3000|12|2027/);
});

test("a price list is separate from manufacturing and accepts campaign tracking", () => {
  const query = params(agencyPriceUrl);
  query.set("utm_source", "test");
  const draft = agencyFields(query);
  assert.equal(draft.priceList, true);
  assert.match(draft.description, /partnerský ceník/);
  assert.equal(draft.pocet + draft.rozmer + draft.termin, "");
  query.set("tisk", "bannery");
  assert.equal(agencyFields(query), null);
  const wrong = params(generic);
  wrong.set("rezim", "unknown");
  assert.equal(agencyFields(wrong), null);
});

test("materials are optional, constrained to their product and kept separate from the price list", () => {
  for (const product of Object.keys(agencyProducts)) {
    assert.equal(params(select({ product })).has("material"), false);
    for (const [material, label] of Object.entries(agencyMaterials[product])) {
      assert.equal(params(select({ product, material })).get("material"), material);
      assert.ok(fields({ product, material }).description.includes("Materiál – " + label));
    }
  }
  for (const product of [null, "bannery", "jine", "__proto__"]) {
    assert.equal(params(select({ product, material: "dibond" })).has("material"), false);
    const forged = params(select({ product }));
    forged.set("material", "dibond");
    assert.doesNotMatch(agencyFields(forged).description, /Materiál|Dibond/);
  }
  const query = params(agencyPriceUrl);
  query.set("material", "mesh");
  assert.equal(agencyFields(query), null);
});

test("each product accepts only matching finishes and all handovers can be selected independently", () => {
  for (const [product, label] of Object.entries(agencyProducts)) {
    assert.equal(fields({ product }).description, label + "\n");
    for (const [finish, name] of Object.entries(agencyFinishes[product])) {
      assert.ok(fields({ product, finish }).description.includes(name));
    }
  }
  assert.doesNotMatch(fields({ ...series, product: "plakaty" }).description, /lem|oka/);
  assert.equal(fields({ finish: series.finish }).description, "");
  for (const [delivery, label] of Object.entries(agencyDelivery)) {
    assert.ok(fields({ delivery }).description.includes(label));
  }
  for (const [artwork, label] of Object.entries(agencyArtwork)) {
    assert.ok(fields({ artwork }).description.includes(label));
  }
});

test("incomplete dimensions, impossible quantities and dates are not copied as facts", () => {
  assert.equal(agencyDate("2028-02-29"), "29. 02. 2028");
  for (const date of ["0000-01-01", "2027-02-29", "2026-04-31", "2026-1-2", "2026-12-29T00:00Z", null]) {
    assert.equal(agencyDate(date), null);
  }
  for (const number of ["0", "-1", "3e2", "10.5", " 12", "001", "10000000", 15, null, ["3"]]) {
    assert.equal(agencyCount(number), null);
    assert.equal(agencyDimension(number), null);
  }
  assert.equal(agencyDimension("1000000"), null);
  assert.equal(agencyCount("9999999"), 9999999);
  assert.equal(agencyDimension("999999"), 999999);
  assert.equal(fields({ ...series, width: "" }).rozmer, "");
  assert.equal(fields({ ...series, height: "1.5" }).rozmer, "");
  assert.doesNotMatch(fields({ ...series, quantity: "2" }).description, /motivů/);
  const query = params(select(series));
  query.set("vyska", "3e2");
  query.set("termin", "2026-02-29");
  query.set("motivy", "13");
  const draft = agencyFields(query);
  assert.equal(draft.rozmer + draft.termin, "");
  assert.doesNotMatch(draft.description, /motivů/);
  assert.equal(draft.pocet, "12");
});

test("duplicate or unrelated parameters cannot introduce a second order", () => {
  const url = select(series);
  const query = params(url);
  for (const key of [...query.keys(), "odkaz", "produkt", "darek", "web", "realizace", "vyber", "rozsah", "zadani"]) {
    const mixed = params(url);
    mixed.append(key, "x");
    assert.equal(agencyFields(mixed), null, key);
  }
  for (const key of ["tisk", "material", "dokonceni", "predani", "data"]) {
    const forged = params(url);
    forged.set(key, "__proto__");
    assert.doesNotMatch(agencyFields(forged).description, /__proto__/);
  }
  query.set("sluzba", "bannery-a-plachty");
  assert.equal(agencyFields(query), null);
});

test("only the explicit Ostrava sample splits a six-banner job between the two cities", () => {
  const request = params(splitAgencyHref);
  request.set("utm_source", "test");
  const sample = agencyFields(request);
  assert.equal(sample.rozmer, "3000 × 1000 mm");
  assert.equal(sample.pocet, "6");
  assert.match(sample.description, /Ostrava 4 ks, motiv 2 – Opava 2 ks/);
  assert.equal(outdatedSplit(sample.description, "6 ks"), false);
  assert.equal(outdatedSplit(sample.description, "10"), true);
  assert.equal(outdatedSplit(sample.description.replace("4 ks", "8 ks"), "10"), false);
  assert.doesNotMatch(fields(agencyExample).description, /Ostrava/);
  for (const [k,v] of [["pocet", "7"], ["ukazka", "ostrava-opava"], ["rezim", "cenik"], ["sluzba", "pro-agentury"]]) {
    const mixed = new URLSearchParams(request);
    mixed.append(k, v);
    assert.equal(agencyFields(mixed), null);
  }
  request.set("ukazka", "jine");
  assert.equal(agencyFields(request), null);
});
