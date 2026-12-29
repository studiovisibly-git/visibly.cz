import assert from "node:assert/strict";
import test from "node:test";
import { LETTER_SLUG, letterFields, letterInquiryUrl, letterSize, letterPlan } from "./letter-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const page = "/reklama/3d-loga";
const generic = "/kontakt?sluzba=3d-loga#poptavka";
const blank = { material: null, surface: null, location: null, light: null, depth: null, width: "", height: "" };
const full = { material: "hlinik", surface: "lamely", location: "interier", light: "ano", depth: 40, width: "200", height: "60" };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;

test("the 3D demo leaves the inquiry blank until the visitor chooses an option", () => {
  assert.equal(tematStranky(page).slug, LETTER_SLUG);
  assert.equal(oblastSluzby(LETTER_SLUG, "reklama"), OBLASTI.reklama);
  assert.equal(temaListy(page, null).href, generic);
  assert.equal(letterInquiryUrl(null), generic);
  assert.equal(letterInquiryUrl(blank), generic);
  const fields = letterFields(params(generic));
  assert.equal(fields.description, "");
  assert.equal(fields.rozmer, "");
  assert.equal(fields.pocet, "");
  assert.match(fields.hint, /město.*výšku montáže.*podklad.*uvnitř.*přívodu elektřiny/);
  assert.match(fields.files, /fotku místa.*logo v křivkách.*PDF.*SVG/);
});

test("selected 3D letters reach contact fields, header and floating CTA only on the correct page", () => {
  const href = letterInquiryUrl(full);
  assert.equal(href, "/kontakt?sluzba=3d-loga&material=hlinik&podklad=lamely&umisteni=interier&podsviceni=ano&hloubka=40&sirka=200&vyska=60#poptavka");
  assert.equal(temaListy(page, href).href, href);
  for (const slug of ["reklamni-cedule", "svetelna-reklama"]) {
    assert.equal(temaListy("/reklama/" + slug, href).href, poptavkaUrl(slug));
    assert.equal(temaListy(page, href.replace("3d-loga", slug)).href, generic);
  }
  assert.equal(temaListy("/kontakt", href).href, "#poptavka");
  const fields = letterFields(params(href));
  assert.equal(fields.rozmer, "200 × 60 cm");
  assert.doesNotMatch(fields.hint, /podklad|uvnitř/);
  assert.equal(fields.description, "Materiál: hliník\nPodklad: dřevěné lamely\nUmístění: interiér\nZadní LED podsvícení: ano\nPožadovaná hloubka písmen: 40 mm\n");
});

test("every 3D option works on its own and unrelated model settings stay out", () => {
  for (const [choice, query, line] of [
    [{ material: "pvc" }, "material=pvc", "Materiál: PVC"],
    [{ material: "plexi" }, "material=plexi", "Materiál: plexisklo"],
    [{ location: "exterier" }, "umisteni=exterier", "Umístění: exteriér"],
    [{ surface: "stena" }, "podklad=stena", "Podklad: hladká stěna"],
    [{ surface: "fasada" }, "podklad=fasada", "Podklad: fasáda"],
    [{ light: "ne" }, "podsviceni=ne", "Zadní LED podsvícení: ne"],
    [{ depth: 10 }, "hloubka=10", "Požadovaná hloubka písmen: 10 mm"],
    [{ depth: 100 }, "hloubka=100", "Požadovaná hloubka písmen: 100 mm"],
  ]) {
    const href = letterInquiryUrl({ ...blank, ...choice, angle: 45, text: "Sample" });
    assert.equal(href, `/kontakt?sluzba=3d-loga&${query}#poptavka`);
    assert.equal(temaListy(page, href).href, href);
    const fields = letterFields(params(href));
    assert.equal(fields.description, line + "\n");
    if (choice.light === "ne") assert.doesNotMatch(fields.hint, /elektřiny/);
  }
});

test("letter width alone or complete dimensions are valid, an isolated height or invalid values are not", () => {
  for (const [width, height, result] of [["0020", "", "šířka 20 cm"], ["1", "9999", "1 × 9999 cm"], ["9999", "", "šířka 9999 cm"]]) {
    assert.equal(letterSize(width, height), result);
    const query = params(letterInquiryUrl({ ...blank, width, height }));
    assert.equal(query.get("sirka"), String(Number(width)));
    assert.equal(query.has("vyska"), !!height);
    assert.equal(letterFields(query).rozmer, result);
  }
  for (const bad of ["0", "0000", "10000", "-2", "3,2", "1.5", "2e2", "40 cm", "20\n"]) {
    for (const [width, height] of [[bad, "10"], ["15", bad], ["", "8"]]) {
      assert.equal(letterSize(width, height), "");
      assert.equal(letterInquiryUrl({ ...blank, width, height }), generic);
      const query = params(letterInquiryUrl(full));
      query.set("sirka", width);
      query.set("vyska", height);
      assert.equal(letterFields(query).rozmer, "");
      assert.match(letterFields(query).description, /hliník/);
    }
  }
});

test("the facade cannot be paired with an indoor mounting location", () => {
  const href = letterInquiryUrl({ ...full, surface: "fasada" });
  assert.equal(params(href).has("umisteni"), false);
  const query = params(href);
  query.set("umisteni", "interier");
  assert.doesNotMatch(letterFields(query).description, /interiér/);
  query.set("umisteni", "exterier");
  assert.match(letterFields(query).description, /fasáda\nUmístění: exteriér/);
});

test("malformed input and duplicates cannot inject text or an arbitrary depth into the letter order", () => {
  for (const depth of [9, 101, 10.1, NaN, Infinity, "50"]) {
    assert.equal(letterInquiryUrl({ ...blank, depth }), generic);
  }
  for (const value of ["__proto__", "constructor", "hlinik\ntext", "5e1", "+50", "90.4", "50 mm", "9", "101"]) {
    const query = params(generic);
    for (const key of ["material", "podklad", "umisteni", "podsviceni", "hloubka"]) query.set(key, value);
    assert.equal(letterFields(query).description, "");
  }
  for (const key of ["material", "podklad", "umisteni", "podsviceni", "hloubka", "sirka", "vyska"]) {
    const query = params(letterInquiryUrl(full));
    query.append(key, query.get(key));
    const fields = letterFields(query);
    query.delete(key);
    assert.deepEqual(fields, letterFields(query));
  }
});

test("do not adopt 3D selections from other services, projects or conflicting parameters", () => {
  assert.equal(letterFields(params(poptavkaUrl("reklamni-cedule"))), null);
  for (const key of ["sluzba", "produkt", "vyber", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo", "kalkulacka"]) {
    const query = params(letterInquiryUrl(full));
    query.append(key, query.get(key) ?? "1");
    assert.equal(letterFields(query), null);
  }
});

test("letter form keeps the optional height, but blocks a quote with incomplete or invalid dimensions", () => {
  assert.equal(letterPlan(blank).href, generic);
  assert.equal(letterPlan(full).href, letterInquiryUrl(full));
  assert.equal(letterPlan({ ...full, height: "" }).href, letterInquiryUrl({ ...full, height: "" }));
  for (const width of ["", "0", "10000", "1234,5", "1.5", "-2"]) {
    assert.deepEqual(letterPlan({ ...full, width }), { href: null, invalidWidth: true, invalidHeight: false });
  }
  assert.deepEqual(letterPlan({ ...full, height: "10000" }), { href: null, invalidHeight: true, invalidWidth: false });
});
