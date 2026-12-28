import assert from "node:assert/strict";
import test from "node:test";
import { CUT_SLUG, cutCount, cutFields, cutInquiryUrl, cutSize } from "./cut-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const page = "/polepy/rezana-grafika";
const generic = "/kontakt?sluzba=rezana-grafika#poptavka";
const empty = { surface: null, motif: null, color: null, install: null, width: "", height: "", count: "" };
const full = { surface: "sklo", motif: "napis", color: "zlata", install: "montaz", width: "80,5", height: "19.0", count: "003" };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = choices => cutFields(params(cutInquiryUrl({ ...empty, ...choices })));

test("the demonstration sends no sample choices or dimensions", () => {
  assert.equal(tematStranky(page).slug, CUT_SLUG);
  assert.equal(oblastSluzby(CUT_SLUG, "polepy"), OBLASTI.polep);
  assert.equal(temaListy(page, null).href, generic);
  assert.equal(cutInquiryUrl(null), generic);
  assert.equal(cutInquiryUrl(empty), generic);
  const result = fields(empty);
  assert.equal(result.description, "");
  assert.equal(result.rozmer, "");
  assert.equal(result.pocet, "");
  assert.match(result.hint, /povrch/);
});

test("inquiry transfers only selected cut vinyl options through the product CTA", () => {
  const href = cutInquiryUrl({ ...full, text: "private", contact: "private" });
  assert.equal(href, "/kontakt?sluzba=rezana-grafika&povrch=sklo&motiv=napis&barva=zlata&lepeni=montaz&sirka=80.5&vyska=19&pocet=3#poptavka");
  assert.equal(temaListy(page, href).href, href);
  const result = cutFields(params(href));
  assert.equal(result.description, "Nápis\nNa sklo\nZlatá fólie\nProsím o montáž\n");
  assert.equal(result.rozmer, "80,5 × 19 cm");
  assert.equal(result.pocet, "3");
  assert.match(result.question, /nápis/);
  assert.match(result.hint, /strany skla.*obec montáže/);
  assert.match(result.files, /PDF.*SVG/);
});

test("surface and color guidance follows the individual choices", () => {
  assert.match(fields({ surface: "auto" }).hint, /model vozu/);
  assert.match(fields({ surface: "deska" }).hint, /deska/);
  assert.match(fields({ surface: "interier" }).hint, /stěnu/);
  assert.match(fields({ color: "vlastni" }).hint, /odstín/);
  assert.doesNotMatch(fields({ install: "sam" }).hint, /montáže/);
  for (const [key, values] of Object.entries({
    surface: ["auto", "sklo", "deska", "interier"], motif: ["logo", "napis", "symbol"],
    color: ["bila", "cerna", "cervena", "zlata", "vlastni"], install: ["montaz", "sam"],
  })) {
    for (const value of values) assert.match(fields({ [key]: value }).description, /^[^\n]+\n$/);
  }
});

test("width or height can be supplied separately in cm with millimetre precision", () => {
  assert.equal(cutSize("0,1"), 0.1);
  assert.equal(cutSize("9999.0"), 9999);
  assert.equal(fields({ width: "019.5" }).rozmer, "šířka 19,5 cm");
  assert.equal(fields({ height: "0,1" }).rozmer, "výška 0,1 cm");
  assert.equal(cutSize(2), null);
  for (const value of ["", "0", "0,0", "2.", "0.01", "12,34", "10000", "9999,1", "-4", "+4", "1e2", "7 cm", "5\n"]) {
    assert.equal(cutSize(value), null);
    assert.equal(cutInquiryUrl({ ...empty, width: value, height: value }), generic);
    const query = params(cutInquiryUrl(full));
    query.set("sirka", value);
    assert.equal(cutFields(query).rozmer, "výška 19 cm");
  }
  assert.equal(cutCount("999999"), 999999);
  for (const count of ["", "0", "000", 1, "1000000", "-1", "+9", "2e3", "12 ks", "20\n", "5,2", "1.5", " 6"]) {
    assert.equal(cutCount(count), null);
    assert.equal(cutInquiryUrl({ ...empty, count }), generic);
  }
});

test("invalid or duplicate options never prefill the corresponding field", () => {
  const keys = ["povrch", "motiv", "barva", "lepeni", "sirka", "vyska", "pocet"];
  for (const value of ["__proto__", "constructor", "logo\ntext", "invalid"]) {
    const query = params(generic);
    for (const key of keys) query.set(key, value);
    assert.deepEqual(cutFields(query), fields(empty));
    assert.equal(cutInquiryUrl(Object.fromEntries(Object.keys(empty).map(key => [key, value]))), generic);
  }
  for (const key of keys) {
    const query = params(cutInquiryUrl(full));
    query.append(key, query.get(key));
    const result = cutFields(query);
    query.delete(key);
    assert.deepEqual(result, cutFields(query));
  }
});

test("cut vinyl inquiries never mix with vehicle, storefront, project or catalog orders", () => {
  const href = cutInquiryUrl(full);
  assert.equal(temaListy(page, "/kontakt?sluzba=polepy-vyloh&folie=rezana#poptavka").href, generic);
  assert.equal(temaListy("/polepy/polepy-aut", href).href, poptavkaUrl("polepy-aut"));
  assert.equal(temaListy("/kontakt", href).href, "#poptavka");
  assert.equal(cutFields(params(poptavkaUrl("polepy-vyloh"))), null);
  for (const key of ["sluzba", "produkt", "vyber", "predmety", "realizace", "misto", "polep", "rozsah", "zadani",
    "pouziti", "svetlo", "kalkulacka", "folie", "skla", "tiskovina", "papir", "pobocky", "darek", "prilezitost",
    "varianta", "strany", "grafika", "material", "podklad", "montaz"]) {
    const query = params(href);
    query.append(key, query.get(key) ?? "1");
    assert.equal(cutFields(query), null);
  }
});
