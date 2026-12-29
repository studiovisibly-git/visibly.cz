import assert from "node:assert/strict";
import test from "node:test";
import { OUTDOOR_SLUG, outdoorCm, outdoorCount, outdoorDate, outdoorFields, outdoorUrl } from "./outdoor-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const page = "/tisk/billboardy-a-citylighty";
const generic = "/kontakt?sluzba=billboardy-a-citylighty#poptavka";
const full = { kind: "citylight", width: "118,5", height: "175.0", count: "002", date: "2027-04-15", delivery: "vylep" };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = order => outdoorFields(params(outdoorUrl(order)));

test("outdoor printing has a dedicated CTA without preselecting a sample order", () => {
  assert.equal(tematStranky(page).slug, OUTDOOR_SLUG);
  assert.equal(oblastSluzby(OUTDOOR_SLUG, "tisk"), OBLASTI.tisk);
  assert.equal(poptavkaUrl(OUTDOOR_SLUG), generic);
  assert.equal(outdoorUrl(null), generic);
  assert.equal(temaListy(page, null).href, generic);
  assert.equal(temaListy(page, null).photo, "/images/billboardy/detail.webp");
  assert.equal(temaListy(page, "/kontakt?sluzba=tapety&sirka=100#poptavka").href, generic);
  assert.equal(temaListy("/tisk/tapety", outdoorUrl(full)).href, poptavkaUrl("tapety"));
  const result = fields(null);
  assert.equal(result.description, "");
  assert.equal(result.rozmer, "");
  assert.equal(result.pocet, "");
  assert.match(result.hint, /datum výlepu/);
});

test("citylight details survive the sticky CTA, while contact information and artwork stay out of the URL", () => {
  const href = outdoorUrl({ ...full, specification: "https://example.org", odkaz: "private", contact: "private" });
  assert.equal(href, "/kontakt?sluzba=billboardy-a-citylighty&nosic=citylight&sirka=118.5&vyska=175&pocet=2&vylep=2027-04-15&predani=vylep#poptavka");
  assert.equal(temaListy(page, href).href, href);
  const query = params(href);
  const result = outdoorFields(query);
  assert.equal(result.rozmer, "118,5 × 175 cm");
  assert.equal(result.pocet, "2");
  assert.equal(result.description, "Tisk do podsvíceného citylightu.\nDatum výlepu – 15. 04. 2027.\nTisk prosím předejte výlepové firmě.\n");
  assert.equal(result.termin, undefined);
  assert.match(result.hint, /která výlepová firma/);
  assert.match(result.files, /specifikací plochy od provozovatele.*tiskovými daty/);
  query.set("termin", "2027-04-14");
  query.set("odkaz", "https://example.org");
  assert.deepEqual(outdoorFields(query), result);
});

test("material choices match the carrier on both sides of the link and remain optional", () => {
  for (const kind of ["billboard", "citylight", "jiny"]) {
    const empty = fields({ kind });
    assert.doesNotMatch(empty.description, /blueback|backlit|specifikace/);
    for (const material of ["blueback", "backlit", "nevim"]) {
      const href = outdoorUrl({ kind, material });
      const query = params(href);
      assert.equal(temaListy(page, href).href, href);
      if ((kind === "billboard" && material === "backlit") || (kind === "citylight" && material === "blueback")) {
        assert.equal(query.has("material"), false);
        query.set("material", material);
        assert.deepEqual(outdoorFields(query), empty);
      } else {
        assert.equal(query.get("material"), material);
        assert.match(outdoorFields(query).description, material === "nevim" ? /podle specifikace provozovatele/ : new RegExp(material));
        query.append("material", "nevim");
        assert.deepEqual(outdoorFields(query), empty);
      }
    }
  }
  for (const material of ["constructor", "toString", "https://example.org", "backlit&predani=vylep"]) {
    assert.equal(outdoorUrl({ ...full, material }), outdoorUrl(full));
    const query = params(outdoorUrl(full));
    query.set("material", material);
    assert.deepEqual(outdoorFields(query), fields(full));
  }
  const query = params(outdoorUrl({ ...full, material: "backlit" }));
  query.append("nosic", "billboard");
  assert.deepEqual(outdoorFields(query), fields({ ...full, kind: "" }));
});

test("partial orders retain the known dimension and do not invent deadlines or a recipient", () => {
  const pickup = fields({ kind: "billboard", width: "510", delivery: "vyroba" });
  assert.equal(pickup.rozmer, "šířka 510 cm");
  assert.equal(pickup.pocet, "");
  assert.equal(pickup.description, "Tisk na billboard.\nTisk si vyzvednu v Opavě.\n");
  assert.match(pickup.hint, /kdo tisk v Opavě vyzvedne.*datum výlepu/);
  const other = fields({ kind: "jiny", width: "-10", height: "240.5", count: "5", delivery: "nevim" });
  assert.equal(other.rozmer, "výška 240,5 cm");
  assert.equal(other.pocet, "5");
  assert.equal(other.description, "Tisk na jinou reklamní plochu.\nNa předání se potřebuji domluvit.\n");
  assert.match(other.hint, /kdo a kde tisk převezme/);
});

test("dimensions, counts and dates are checked before encoding and after opening a link", () => {
  assert.equal(outdoorCm("0,1"), 0.1);
  assert.equal(outdoorCm("99999.9"), 99999.9);
  assert.equal(outdoorCount("999999"), 999999);
  assert.equal(outdoorDate("2028-02-29"), "29. 02. 2028");
  const invalid = ["", "0", "000", 1, null, "-1", "+9", "2e3", "12 ks", "20\n", " 6", "1000000"];
  for (const value of [...invalid, "0.0", "5.12", "1,", "100000"]) {
    assert.equal(outdoorCm(value), null);
    assert.equal(outdoorUrl({ width: value, height: value }), generic);
  }
  for (const value of [...invalid, "2,3", "1.5"]) {
    assert.equal(outdoorCount(value), null);
    assert.equal(outdoorUrl({ count: value }), generic);
  }
  for (const date of ["2027-02-29", "2027-04-31", "2027-13-01", "0000-01-01", "2027-1-2", "2027-05-04T00:00:00Z"]) {
    assert.equal(outdoorDate(date), null);
    assert.equal(outdoorUrl({ date }), generic);
    const query = params(outdoorUrl(full));
    query.set("vylep", date);
    assert.deepEqual(outdoorFields(query), fields({ ...full, date: "" }));
  }
});

test("foreign, repeated and malformed parameters cannot supply free text in an outdoor inquiry", () => {
  for (const value of ["__proto__", "toString", "constructor", "https://example.org/?x=1", "billboard&predani=vylep"]) {
    assert.equal(outdoorUrl({ kind: value, delivery: value }), generic);
    const query = params(outdoorUrl(full));
    for (const key of ["nosic", "sirka", "vyska", "pocet", "vylep", "predani"]) query.set(key, value);
    assert.deepEqual(outdoorFields(query), fields(null));
  }
  for (const [key, field] of Object.entries({ nosic: "kind", sirka: "width", vyska: "height", pocet: "count", vylep: "date", predani: "delivery" })) {
    const query = params(outdoorUrl(full));
    query.append(key, query.get(key));
    assert.deepEqual(outdoorFields(query), fields({ ...full, [field]: "" }));
  }
  assert.equal(outdoorFields(params(poptavkaUrl("tapety"))), null);
  for (const key of ["sluzba", "produkt", "vyber", "realizace", "polep", "misto", "kalkulacka", "tiskovina", "varianta", "motiv"]) {
    const query = params(outdoorUrl(full));
    query.append(key, "x");
    assert.equal(outdoorFields(query), null);
  }
});
