import assert from "node:assert/strict";
import test from "node:test";
import { BRANDING_SLUG, brandingFields, brandingInquiryUrl, brandingParts, brandingSpaces } from "./branding-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";
import { wayfindingFields } from "./wayfinding-order.ts";
import { interiorWrapFields } from "./interior-wrap.ts";

const path = "/reklama/interierova-reklama";
const generic = "/kontakt?sluzba=interierova-reklama#poptavka";
const empty = { space: null, parts: [], rented: false, afterHours: false };
const full = { space: "recepce", parts: ["pult", "sklo", "logo", "stena", "znaceni"], rented: true, afterHours: true };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = order => brandingFields(params(brandingInquiryUrl(order)));

test("interior branding starts and resets without selections from the demo", () => {
  assert.equal(tematStranky(path).slug, BRANDING_SLUG);
  assert.equal(oblastSluzby(BRANDING_SLUG, "reklama"), OBLASTI.reklama);
  assert.equal(temaListy(path, null).href, generic);
  assert.equal(brandingInquiryUrl(null), generic);
  assert.equal(brandingInquiryUrl(empty), generic);
  assert.equal(fields(empty).description, "");
  assert.match(fields(empty).files, /půdorys.*fotka/);
});

test("reception options transfer through shared CTAs in a stable order without private fields", () => {
  const href = brandingInquiryUrl({ ...full, email: "private", odkaz: "https://example.org" });
  assert.equal(href, generic.split("#")[0] + "&prostor=recepce&prvky=logo%2Csklo%2Cznaceni%2Cstena%2Cpult&pronajem=ano&mimoProvoz=ano#poptavka");
  assert.equal(temaListy(path, href).href, href);
  assert.equal(fields(full).description, [
    "Prostor – Recepce", "Prvky – 3D logo, Polep skla, Směrovky, Grafika na stěnu, Označení pultu",
    "Prostor máme v pronájmu.", "Potřebujeme montáž mimo provozní dobu.", "",
  ].join("\n"));
  const query = params(href);
  query.set("utm_source", "web");
  query.set("termin", "private");
  assert.deepEqual(brandingFields(query), fields(full));
});

test("each part, space or installation constraint can be selected independently", () => {
  for (const [space, label] of Object.entries(brandingSpaces)) {
    assert.equal(fields({ ...empty, space }).description, "Prostor – " + label + "\n");
  }
  for (const [part, label] of Object.entries(brandingParts)) {
    const order = { ...empty, parts: [part] };
    const href = brandingInquiryUrl(order);
    assert.equal(temaListy(path, href).href, href);
    assert.equal(fields(order).description, "Prvky – " + label + "\n");
  }
  assert.equal(fields({ ...empty, rented: true }).description, "Prostor máme v pronájmu.\n");
  assert.equal(fields({ ...empty, afterHours: true }).description, "Potřebujeme montáž mimo provozní dobu.\n");
});

test("unsupported and repeated values are rejected independently of other valid fields", () => {
  for (const key of ["prostor", "prvky", "pronajem", "mimoProvoz"]) {
    const query = params(brandingInquiryUrl(full));
    const valid = query.get(key);
    query.delete(key);
    const expected = brandingFields(query);
    for (const value of ["__proto__", "constructor", "", "1", valid + "\n", "logo,foo", "logo,logo", "logo,"]) {
      query.set(key, value);
      assert.deepEqual(brandingFields(query), expected);
    }
    query.set(key, valid);
    query.append(key, valid);
    assert.deepEqual(brandingFields(query), expected);
  }
  assert.equal(brandingInquiryUrl({ space: "__proto__", parts: ["unknown"], rented: "false", afterHours: 1 }), generic);
  assert.equal(fields({ ...empty, parts: ["logo", "logo", "unknown"] }).description, "Prvky – 3D logo\n");
});

test("branding stays separate from interior wraps, building signage and portfolio projects", () => {
  const href = brandingInquiryUrl(full);
  assert.equal(wayfindingFields(params(href)), null);
  assert.equal(interiorWrapFields(params(href)), null);
  for (const other of ["/reklama/venkovni-reklama", "/reklama/orientacni-systemy", "/polepy/interierove-polepy"]) {
    const slug = other.split("/").pop();
    const query = params(href);
    query.set("sluzba", slug);
    assert.equal(brandingFields(query), null);
    assert.equal(temaListy(other, href).href, poptavkaUrl(slug));
    assert.equal(temaListy(path, "/kontakt?" + query + "#poptavka").href, generic);
  }
  for (const name of ["sluzba", "produkt", "predmety", "vyber", "realizace", "misto", "montaz", "umisteni", "vzdalenost", "objekt", "jmenovky", "podklad"]) {
    const query = params(href);
    query.append(name, query.get(name) ?? "1");
    assert.equal(brandingFields(query), null);
  }
});
