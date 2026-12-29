import assert from "node:assert/strict";
import test from "node:test";
import { INTERIOR_WRAP_SLUG, interiorWrapUrl, interiorWrapFields, wrapCm, wrapCount, wrapArea } from "./interior-wrap.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";
import { storefrontFields } from "./storefront.ts";

const page = "/polepy/interierove-polepy";
const generic = "/kontakt?sluzba=interierove-polepy#poptavka";
const full = { surface: "sklo", film: "pruhy", width: "120,5", height: "200.0", count: "003", access: "mimo", rented: true };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = order => interiorWrapFields(params(interiorWrapUrl(order)));

test("the demonstration alone does not prefill a surface, lease or mounting schedule", () => {
  assert.deepEqual(tematStranky(page), { slug: INTERIOR_WRAP_SLUG, label: "Poptat polep interiéru" });
  assert.equal(oblastSluzby(INTERIOR_WRAP_SLUG, "polepy"), OBLASTI.polep);
  assert.equal(poptavkaUrl(INTERIOR_WRAP_SLUG), generic);
  assert.equal(interiorWrapUrl(null), generic);
  assert.equal(temaListy(page, null).href, generic);
  assert.equal(temaListy(page, null).photo, "/images/realizace-andante-dvere-optimized.jpg");
  const result = fields(null);
  assert.equal(result.description, "");
  assert.equal(result.rozmer, "");
  assert.equal(result.pocet, "");
  assert.match(result.hint, /povrch.*obec.*čas montáže/);
  assert.match(result.files, /celou plochu i detail povrchu/);
});

test("glass settings and access follow the floating CTA without customer data, dates or photo links", () => {
  const href = interiorWrapUrl({ ...full, odkaz: "https://example.org", contact: "private", termin: "2027-01-30" });
  assert.equal(href, "/kontakt?sluzba=interierove-polepy&podklad=sklo&folie=pruhy&sirka=120.5&vyska=200&pocet=3&pristup=mimo&najem=1#poptavka");
  assert.equal(temaListy(page, href).href, href);
  const query = params(href);
  assert.equal(storefrontFields(query), null);
  const result = interiorWrapFields(query);
  assert.equal(result.rozmer, "120,5 × 200 cm");
  assert.equal(result.pocet, "3");
  assert.equal(result.description, "Polep skla v interiéru.\nČiré pásy v mléčné fólii.\nCelková plocha podle rozměrů – 7,23 m².\nMontáž mimo provozní dobu.\nProstor je pronajatý.\n");
  assert.match(result.hint, /sklo.*obec.*pronajímatel/);
  query.set("odkaz", "https://example.org");
  query.set("termin", "2027-01-30");
  assert.deepEqual(interiorWrapFields(query), result);
});

test("glass film names are never transferred for a wall, door or ambiguous surface", () => {
  for (const [film, label] of [["mlecna", "Mléčná fólie."], ["pruhy", "Čiré pásy v mléčné fólii."], ["motiv", "Řezaný motiv z mléčné fólie."]]) {
    assert.equal(fields({ surface: "sklo", film }).description, "Polep skla v interiéru.\n" + label + "\n");
    for (const surface of ["dvere", "stena", "constructor", ""]) {
      const query = params(interiorWrapUrl({ ...full, surface, film }));
      assert.equal(query.has("folie"), false);
      query.set("folie", film);
      assert.deepEqual(interiorWrapFields(query), fields({ ...full, surface, film: "" }));
      assert.doesNotMatch(interiorWrapFields(query).description, /fóli/);
    }
  }
  const wall = fields({ surface: "stena", width: "245,5", access: "provoz", rented: false });
  assert.equal(wall.rozmer, "šířka 245,5 cm");
  assert.equal(wall.description, "Polep stěny.\nMontáž za provozu.\n");
  assert.match(wall.hint, /hladká.*malovali/);
  assert.doesNotMatch(wall.hint, /pronajímatel/);
  const door = fields({ surface: "dvere", height: "198", count: "2", access: "domluva" });
  assert.equal(door.rozmer, "výška 198 cm");
  assert.equal(door.description, "Polep dveří.\nNa přístupu k místu montáže se domluvíme.\n");
  assert.match(door.hint, /povrch dveří/);
});

test("area is rounded after summing millimetres and requires all three values", () => {
  assert.equal(wrapCm("9999,9"), 9999.9);
  assert.equal(wrapCm("0.1"), 0.1);
  assert.equal(wrapCount("999"), 999);
  assert.equal(wrapArea("0,1", "0.1", "1"), "< 0,01 m²");
  assert.equal(wrapArea("6.5", "6,5", "3"), "0,01 m²");
  assert.equal(wrapArea("120,5", "200", "3"), "7,23 m²");
  assert.equal(wrapArea("9999.9", "9999.9", "999")?.replace(/\s/g, ""), "9989800,2m²");
  const invalid = ["", "0", "000", 1, null, "-1", "+9", "2e3", "12 ks", "20\n", " 6", "10000"];
  for (const value of [...invalid, "0.0", "0.12", "1,", "10000.1"]) {
    assert.equal(wrapCm(value), null);
    assert.equal(wrapArea("10", value, "2"), null);
    assert.equal(interiorWrapUrl({ width: value, height: value }), generic);
  }
  for (const value of [...invalid, "2,3", "1.5", "1000"]) {
    assert.equal(wrapCount(value), null);
    assert.equal(wrapArea("10", "20", value), null);
    assert.equal(interiorWrapUrl({ count: value }), generic);
    assert.doesNotMatch(fields({ ...full, count: value }).description, /m²/);
  }
});

test("only single validated parameters and an explicit lease flag reach the contact form", () => {
  for (const value of ["__proto__", "toString", "constructor", "https://example.org/?x=1", "sklo&folie=motiv", "true"]) {
    assert.equal(interiorWrapUrl({ surface: value, film: value, access: value, rented: value }), generic);
    const query = params(interiorWrapUrl(full));
    for (const key of ["podklad", "folie", "sirka", "vyska", "pocet", "pristup", "najem"]) query.set(key, value);
    assert.deepEqual(interiorWrapFields(query), fields(null));
    query.set("podklad", "sklo");
    assert.deepEqual(interiorWrapFields(query), fields({ surface: "sklo" }));
  }
  for (const [key, field] of Object.entries({ podklad: "surface", folie: "film", sirka: "width", vyska: "height", pocet: "count", pristup: "access", najem: "rented" })) {
    const query = params(interiorWrapUrl(full));
    query.append(key, query.get(key));
    assert.deepEqual(interiorWrapFields(query), fields({ ...full, [field]: "" }));
  }
});

test("interior wraps remain separate from storefronts, local selections, signs and other briefs", () => {
  for (const slug of ["polepy-vyloh", "polepy-ostrava", "rezana-grafika", "venkovni-reklama", "3d-loga", "tapety"]) {
    const query = params(interiorWrapUrl(full));
    query.set("sluzba", slug);
    assert.equal(interiorWrapFields(query), null);
    assert.equal(temaListy(page, "/kontakt?" + query + "#poptavka").href, generic);
  }
  for (const key of ["sluzba", "produkt", "vyber", "realizace", "polep", "misto", "kalkulacka", "skla", "umisteni", "vzdalenost", "material", "motiv"]) {
    const query = params(interiorWrapUrl(full));
    query.append(key, "x");
    assert.equal(interiorWrapFields(query), null);
  }
});
