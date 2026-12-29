import assert from "node:assert/strict";
import test from "node:test";
import { GIFT_SLUG, giftBudget, giftCount, giftDate, giftFields, giftInquiryUrl, giftPlan } from "./gift-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";
import { objectInquiry } from "./print-objects.ts";

const page = "/reklama/reklamni-predmety";
const generic = "/kontakt?sluzba=reklamni-predmety#poptavka";
const empty = { occasion: null, product: null, quantity: "", budget: "", date: "", delivery: null };
const full = { occasion: "klienti", product: "sada", quantity: "50", budget: "15000", date: "2027-04-15", delivery: "ostrava" };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;

test("the gift preview does not prefill a selection until the visitor chooses it", () => {
  assert.deepEqual(tematStranky(page), { slug: GIFT_SLUG, label: "Poptat dárky" });
  assert.equal(oblastSluzby(GIFT_SLUG, "reklama"), OBLASTI.reklama);
  assert.equal(temaListy(page, null).href, generic);
  assert.equal(giftInquiryUrl(null), generic);
  assert.equal(giftInquiryUrl(empty), generic);
  const fields = giftFields(params(generic));
  assert.equal(fields.description, "");
  assert.equal(fields.pocet, "");
  assert.equal(fields.termin, "");
  assert.match(fields.hint, /příležitost.*rozpočet.*obec/);
});

test("gift count and deadline go to editable fields, only the total budget goes in the brief", () => {
  const href = giftInquiryUrl({ ...full, logo: "private", contact: "private", price: 300 });
  assert.equal(href, "/kontakt?sluzba=reklamni-predmety&prilezitost=klienti&darek=sada&pocet=50&rozpocet=15000&termin=2027-04-15&predani=ostrava#poptavka");
  assert.equal(temaListy(page, href).href, href);
  const fields = giftFields(params(href));
  assert.equal(fields.pocet, "50");
  assert.equal(fields.termin, "15. 04. 2027");
  assert.equal(fields.description, "Dárky pro klienty.\nDárková sada se zápisníkem, lahví a propiskou.\nCelkový rozpočet do 15 000 Kč bez DPH.\nMísto předání – Ostrava.\n");
  assert.doesNotMatch(fields.hint, /rozpočet|obec/);
  assert.match(fields.files, /PDF nebo SVG/);
});

test("each gift option can be shared independently", () => {
  for (const [choice, line] of [
    [{ occasion: "tym" }, "Dárky pro tým."],
    [{ occasion: "akce" }, "Dárky na akci."],
    [{ product: "zapisnik" }, "Zápisník."],
    [{ product: "lahev" }, "Láhev."],
    [{ product: "propiska" }, "Propiska."],
    [{ product: "privesek" }, "Přívěsek."],
    [{ product: "metr" }, "Svinovací metr."],
    [{ delivery: "opava" }, "Místo předání – Opava."],
    [{ delivery: "kraj" }, "Místo předání – Moravskoslezský kraj."],
    [{ delivery: "jinde" }, "Místo předání – jinde."],
  ]) {
    const href = giftInquiryUrl({ ...empty, ...choice });
    assert.equal(temaListy(page, href).href, href);
    assert.equal(giftFields(params(href)).description, line + "\n");
  }
});

test("quantity and budget use separate integer ranges and normalize leading zeros", () => {
  assert.equal(giftCount("000001"), 1);
  assert.equal(giftCount("999999"), 999999);
  assert.equal(giftCount("1000000"), null);
  assert.equal(giftBudget("000000001"), 1);
  assert.equal(giftBudget("999999999"), 999999999);
  assert.equal(giftBudget("1000000000"), null);
  const href = giftInquiryUrl({ ...empty, quantity: "005", budget: "000015000" });
  assert.equal(href, "/kontakt?sluzba=reklamni-predmety&pocet=5&rozpocet=15000#poptavka");
  for (const value of ["", "0", "000", 1, "-12", "+9", "2e3", "100 Kč", "20\n", "5,2", "1.5", " 6"]) {
    assert.equal(giftCount(value), null);
    assert.equal(giftBudget(value), null);
    assert.equal(giftInquiryUrl({ ...empty, quantity: value, budget: value }), generic);
  }
});

test("the displayed deadline preserves the requested calendar day and rejects impossible dates", () => {
  assert.equal(giftDate("2028-02-29"), "29. 02. 2028");
  assert.equal(giftDate("2030-01-01"), "01. 01. 2030");
  for (const date of ["2027-02-29", "2100-02-29", "2027-04-31", "2027-13-01", "2027-06-00", "0000-01-01", "2027-1-2", "2027-05-04T00:00:00Z", "01. 02. 2030"]) {
    assert.equal(giftDate(date), null);
    assert.equal(giftInquiryUrl({ ...empty, date }), generic);
    const query = params(giftInquiryUrl(full));
    query.set("termin", date);
    assert.equal(giftFields(query).termin, "");
    assert.equal(giftFields(query).pocet, "50");
  }
});

test("invalid or duplicate gift parameters are omitted without affecting the other choices", () => {
  for (const value of ["__proto__", "constructor", "sada\ntext", "invalid"]) {
    const query = params(generic);
    for (const key of ["prilezitost", "darek", "pocet", "rozpocet", "termin", "predani"]) query.set(key, value);
    assert.deepEqual(giftFields(query), giftFields(params(generic)));
    assert.equal(giftInquiryUrl({ ...empty, product: value, occasion: value, delivery: value }), generic);
  }
  for (const key of ["prilezitost", "darek", "pocet", "rozpocet", "termin", "predani"]) {
    const query = params(giftInquiryUrl(full));
    query.append(key, query.get(key));
    const result = giftFields(query);
    query.delete(key);
    assert.deepEqual(result, giftFields(query));
  }
});

test("gift orders remain separate from client-supplied items, textile, projects and other services", () => {
  const href = giftInquiryUrl(full);
  const own = objectInquiry(["propisky"]);
  assert.equal(temaListy(page, own).href, generic);
  assert.equal(temaListy("/tisk/potisk-predmetu", href).href, poptavkaUrl("potisk-predmetu"));
  assert.equal(temaListy("/reklama/3d-loga", href).href, poptavkaUrl("3d-loga"));
  assert.equal(temaListy("/kontakt", href).href, "#poptavka");
  assert.equal(giftFields(params(own)), null);
  for (const key of ["sluzba", "produkt", "vyber", "predmety", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo", "kalkulacka"]) {
    const query = params(href);
    query.append(key, query.get(key) ?? "1");
    assert.equal(giftFields(query), null);
  }
});

test("gift form blocks incomplete numbers or dates before transfer and keeps optional fields", () => {
  const today = "2027-04-15";
  assert.equal(giftPlan(empty, today).href, generic);
  assert.equal(giftPlan(full, today).href, giftInquiryUrl(full));
  assert.equal(giftPlan({ ...full, budget: "15 000" }, today).href, giftInquiryUrl(full));
  assert.equal(giftPlan({ ...full, budget: "2 000", quantity: "6" }, today).each, 333.33);
  for (const value of ["0", "1000000000", "2 5", "-2", "1,5"]) {
    assert.equal(giftPlan({ ...full, quantity: value }, today).href, null);
    assert.equal(giftPlan({ ...full, budget: value }, today).href, null);
  }
  assert.equal(giftPlan({ ...full, date: "2027-04-14" }, today).href, null);
  assert.equal(giftPlan({ ...full, date: "2027-04-31" }, today).href, null);
  assert.equal(giftPlan(empty, today, true).href, null);
});
