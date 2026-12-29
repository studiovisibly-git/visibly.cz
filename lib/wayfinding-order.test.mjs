import assert from "node:assert/strict";
import test from "node:test";
import { WAYFINDING_SLUG, wayCount, wayfindingFields, wayfindingInquiryUrl, wayfindingPlan } from "./wayfinding-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";
import { exteriorFields } from "./exterior-order.ts";
import { signFields } from "./sign-order.ts";

const page = "/reklama/orientacni-systemy";
const generic = "/kontakt?sluzba=orientacni-systemy#poptavka";
const empty = {
  objekt: null, podlazi: "", dvere: "", tabule: "", smerovky: "", poradit: false,
  jmenovky: null, piktogramy: [], instalace: null, navrh: null,
};
const full = {
  objekt: "hotel", podlazi: "3", dvere: "016", tabule: "1", smerovky: "4", poradit: false,
  jmenovky: "vymenne", piktogramy: ["recepce", "wc", "vytah"], instalace: "ano", navrh: "ne",
};
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = order => wayfindingFields(params(wayfindingInquiryUrl(order)));

test("the wayfinding model shows no default quantities or selections in the contact form", () => {
  assert.equal(tematStranky(page).slug, WAYFINDING_SLUG);
  assert.equal(oblastSluzby(WAYFINDING_SLUG, "reklama"), OBLASTI.reklama);
  assert.equal(temaListy(page, null).href, generic);
  assert.equal(wayfindingInquiryUrl(null), generic);
  assert.equal(wayfindingInquiryUrl(empty), generic);
  assert.equal(fields(empty).description, "");
  assert.match(fields(empty).hint, /město.*termín/);
  assert.match(fields(empty).files, /půdorys.*fotka/);
});

test("hotel scope and symbol choices go to the form through the sticky CTA, with no free text in the URL", () => {
  const href = wayfindingInquiryUrl({ ...full, email: "private", odkaz: "https://example.org/" });
  assert.equal(href, "/kontakt?sluzba=orientacni-systemy&objekt=hotel&podlazi=3&dvere=16&tabule=1&smerovky=4&jmenovky=vymenne&piktogramy=wc%2Cvytah%2Crecepce&instalace=ano&navrh=ne#poptavka");
  assert.equal(temaListy(page, href).href, href);
  assert.equal(fields(full).description, [
    "Typ objektu – Hotel", "Podlaží – 3", "Dveře – 16", "Vstupní tabule – 1", "Směrovky – 4",
    "Jmenovky – Výměnné", "Piktogramy – WC, Výtah, Recepce", "Včetně montáže", "Grafický návrh – Mám vlastní", "",
  ].join("\n"));
  const query = params(href);
  query.set("utm_source", "web");
  query.set("termin", "private");
  assert.deepEqual(wayfindingFields(query), fields(full));
});

test("each building type can be selected on its own and directional signs can be left to the studio", () => {
  for (const [objekt, label] of Object.entries({
    firma: "Firma", hotel: "Hotel", ordinace: "Ordinace", skola: "Škola", areal: "Areál", jine: "Jiné",
  })) {
    assert.equal(fields({ ...empty, objekt }).description, "Typ objektu – " + label + "\n");
  }
  assert.equal(fields({ ...empty, smerovky: "0" }).description, "Směrovky – 0\n");
  assert.equal(fields({ ...empty, smerovky: "9", poradit: true }).description, "Prosím o návrh počtu a rozmístění směrovek.\n");
  assert.equal(fields({ ...empty, poradit: true, smerovky: "9", tabule: "0" }).description,
    "Vstupní tabule – 0\nProsím o návrh počtu a rozmístění směrovek.\n");
  assert.equal(fields({ ...empty, jmenovky: "pevne", piktogramy: ["pristup", "schody", "parkovani"], instalace: "ne", navrh: "ano" }).description,
    "Jmenovky – Pevné\nPiktogramy – Schody, Parkování, Bezbariérový vstup\nJen výroba\nGrafický návrh – Navrhne Visibly\n");
});

test("wayfinding counts, malformed values and duplicate keys are validated independently", () => {
  assert.equal(wayCount("podlazi", "001"), "1");
  assert.equal(wayCount("podlazi", "999"), "999");
  assert.equal(wayCount("podlazi", "1000"), null);
  assert.equal(wayCount("podlazi", "0"), null);
  assert.equal(wayCount("dvere", "99999"), "99999");
  for (const count of [1, null, [], "0.5", "-1", "10 ", "10\n", "1e2", "100000", ""]) {
    assert.equal(wayCount("dvere", count), null);
  }
  for (const property of ["objekt", "jmenovky", "instalace", "navrh", "piktogramy", "podlazi", "dvere", "tabule", "smerovky"]) {
    const query = params(wayfindingInquiryUrl(full));
    const valid = query.get(property);
    query.delete(property);
    const expected = wayfindingFields(query);
    for (const value of ["__proto__", "constructor", "", "-1", valid + "\n", "wc,plakat", "wc,wc"]) {
      query.set(property, value);
      assert.deepEqual(wayfindingFields(query), expected);
    }
    query.set(property, valid);
    query.append(property, valid);
    assert.deepEqual(wayfindingFields(query), expected);
  }
  assert.equal(wayfindingInquiryUrl({ ...empty, objekt: "__proto__", jmenovky: "cizí", piktogramy: ["invalid"], smerovky: "poradit" }), generic);
  assert.equal(wayfindingInquiryUrl({ ...empty, piktogramy: ["wc", "wc"] }), "/kontakt?sluzba=orientacni-systemy&piktogramy=wc#poptavka");
});

test("wayfinding cannot populate unrelated product or project briefs", () => {
  const href = wayfindingInquiryUrl(full);
  assert.equal(exteriorFields(params(href)), null);
  assert.equal(signFields(params(href)), null);
  for (const slug of ["reklamni-cedule", "venkovni-reklama", "interierova-reklama"]) {
    const query = params(href);
    query.set("sluzba", slug);
    assert.equal(wayfindingFields(query), null);
    assert.equal(temaListy(page, "/kontakt?" + query + "#poptavka").href, generic);
    assert.equal(temaListy("/reklama/" + slug, href).href, poptavkaUrl(slug));
  }
  for (const name of ["sluzba", "produkt", "predmety", "vyber", "realizace", "misto", "montaz", "umisteni", "vzdalenost", "sirka", "vyska", "pocet"]) {
    const query = params(href);
    query.append(name, query.get(name) ?? "1");
    assert.equal(wayfindingFields(query), null);
  }
});

test("wayfinding form requires correction of every active count before transfer", () => {
  assert.deepEqual(wayfindingPlan(empty), { invalid: [], href: generic });
  assert.equal(wayfindingPlan(full).href, wayfindingInquiryUrl(full));
  const order = { ...full, podlazi: "0", dvere: "100000", tabule: "0", smerovky: "-1" };
  assert.deepEqual(wayfindingPlan(order), { invalid: ["podlazi", "dvere", "smerovky"], href: null });
  const advice = { ...order, podlazi: "1", dvere: "15", poradit: true };
  assert.equal(wayfindingPlan(advice).href, wayfindingInquiryUrl(advice));
  assert.deepEqual(wayfindingPlan({ ...advice, poradit: false }), { invalid: ["smerovky"], href: null });
});
