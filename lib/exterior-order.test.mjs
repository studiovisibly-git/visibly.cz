import assert from "node:assert/strict";
import test from "node:test";
import { EXTERIOR_SLUG, exteriorBand, exteriorFields, exteriorInquiryUrl, exteriorSign } from "./exterior-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";
import { letterFields } from "./letter-order.ts";
import { outdoorFields } from "./outdoor-order.ts";
import { signFields } from "./sign-order.ts";

const page = "/reklama/venkovni-reklama";
const generic = "/kontakt?sluzba=venkovni-reklama#poptavka";
const empty = { place: null, distance: null };
const full = { place: "fasada", distance: 15 };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = order => exteriorFields(params(exteriorInquiryUrl(order)));

test("the outdoor demo never sends an unconfirmed option", () => {
  assert.equal(tematStranky(page).slug, EXTERIOR_SLUG);
  assert.equal(oblastSluzby(EXTERIOR_SLUG, "reklama"), OBLASTI.reklama);
  assert.equal(temaListy(page, null).href, generic);
  assert.equal(exteriorInquiryUrl(null), generic);
  assert.equal(exteriorInquiryUrl(empty), generic);
  const result = fields(empty);
  assert.equal(result.description, "");
  assert.equal(result.rozmer, "");
  assert.equal(result.pocet, "");
  assert.match(result.hint, /obec/);
  assert.match(result.files, /zblízka.*odkud zákazník/);
});

test("a place or viewing distance alone does not imply a recommendation", () => {
  for (const [order, query, description] of [
    [{ place: "fasada" }, "umisteni=fasada", "Na fasádě"],
    [{ place: "vchod" }, "umisteni=vchod", "U vchodu"],
    [{ place: "vjezd" }, "umisteni=vjezd", "U vjezdu"],
    [{ place: "plot" }, "umisteni=plot", "Na plotě"],
    [{ distance: 2 }, "vzdalenost=2", "Pozorovací vzdálenost 2 m"],
    [{ distance: 50 }, "vzdalenost=50", "Pozorovací vzdálenost 50 m"],
  ]) {
    const href = exteriorInquiryUrl({ ...empty, ...order });
    assert.equal(href, `/kontakt?sluzba=venkovni-reklama&${query}#poptavka`);
    assert.equal(temaListy(page, href).href, href);
    assert.equal(exteriorFields(params(href)).description, description + "\n");
  }
});

test("all twelve outdoor recommendations match the scene at both edges of each distance band", () => {
  for (const [place, names] of Object.entries({
    fasada: ["Cedule u vchodu", "Fasádní nápis", "Velké 3D logo"],
    vchod: ["Polep dveří", "Výstrč nad vchodem", "Nápis nad vstupem"],
    vjezd: ["Směrovka u brány", "Směrová cedule", "Poutač u příjezdu"],
    plot: ["Plakát na desce", "Reklamní banner", "Velkoplošná plachta"],
  })) {
    for (const [distance, band] of [[2, 0], [7, 0], [8, 1], [20, 1], [21, 2], [50, 2]]) {
      assert.equal(exteriorBand(distance), band);
      assert.equal(exteriorSign(place, distance), names[band]);
      const lead = fields({ place, distance });
      assert.equal(lead.description, fields({ place }).description + fields({ distance }).description + `Doporučení z ukázky – ${names[band]}\n`);
    }
  }
});

test("only explicit valid outdoor parameters reach the form, invalid options are dropped independently", () => {
  const href = exteriorInquiryUrl({ ...full, contact: "private" });
  assert.equal(href, "/kontakt?sluzba=venkovni-reklama&umisteni=fasada&vzdalenost=15#poptavka");
  assert.equal(temaListy(page, href).href, href);
  for (const place of ["__proto__", "constructor", "vjezd\n", "exterier", ["vchod"]]) {
    assert.equal(exteriorInquiryUrl({ ...empty, place }), generic);
  }
  for (const distance of [0, 1, 51, 15.5, Infinity, NaN, "15"]) {
    assert.equal(exteriorInquiryUrl({ ...empty, distance }), generic);
  }
  for (const [key, values] of [
    ["umisteni", ["__proto__", "constructor", "vjezd\n", "exterier"]],
    ["vzdalenost", ["", "0", "1", "51", "02", "-3", "2.5", "+2", "2e1", "3 m", "5\n"]],
  ]) {
    const query = params(href);
    query.delete(key);
    const expected = exteriorFields(query);
    for (const value of values) {
      query.set(key, value);
      assert.deepEqual(exteriorFields(query), expected);
    }
    const duplicate = params(href);
    duplicate.append(key, duplicate.get(key));
    assert.deepEqual(exteriorFields(duplicate), expected);
  }
});

test("outdoor inquiries are isolated from 3D logos, signs and other services sharing query keys", () => {
  const href = exteriorInquiryUrl(full);
  assert.equal(letterFields(params(href)), null);
  assert.equal(outdoorFields(params(href)), null);
  assert.equal(signFields(params(href)), null);
  for (const slug of ["3d-loga", "reklamni-cedule", "svetelna-reklama", "billboardy-a-citylighty"]) {
    const query = params(href);
    query.set("sluzba", slug);
    assert.equal(exteriorFields(query), null);
    assert.equal(temaListy(page, "/kontakt?" + query + "#poptavka").href, generic);
    const hub = slug === "billboardy-a-citylighty" ? "tisk" : "reklama";
    assert.equal(temaListy(`/${hub}/${slug}`, href).href, poptavkaUrl(slug));
  }
  for (const key of ["sluzba", "produkt", "vyber", "realizace", "misto", "polep", "rozsah", "zadani",
    "pouziti", "svetlo", "kalkulacka", "folie", "tiskovina", "material", "montaz", "podklad", "podsviceni",
    "hloubka", "nosic", "predani", "vylep", "sirka", "vyska", "pocet", "povrch", "motiv", "barva", "lepeni"]) {
    const query = params(href);
    query.append(key, query.get(key) ?? "1");
    assert.equal(exteriorFields(query), null);
  }
});
