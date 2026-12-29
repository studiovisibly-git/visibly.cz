import assert from "node:assert/strict";
import test from "node:test";
import { RENTAL_SLUG, rentalFields, rentalPeriod, rentalUrl } from "./rental-order.ts";
import { OBLASTI, OSTATNI_STRANKY, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const path = "/reklamni-plochy-opava";
const empty = { from: "", to: "", extras: [] };
const full = { from: "2026-12", to: "2027-01", extras: ["instalace", "navrh", "tisk"] };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = order => rentalFields(params(rentalUrl(order)));

test("rental starts with a request for price and availability, no dates or extras", () => {
  assert.deepEqual(OSTATNI_STRANKY[RENTAL_SLUG], { oblast: OBLASTI.reklama, label: "Reklamní plochy Opava" });
  assert.deepEqual(tematStranky(path), { slug: RENTAL_SLUG, label: "Ověřit volný termín" });
  assert.equal(temaListy(path, null).hint, "Od kdy a na jak dlouho?");
  assert.equal(temaListy(path, null).href, poptavkaUrl(RENTAL_SLUG));
  assert.equal(rentalUrl(empty), poptavkaUrl(RENTAL_SLUG));
  assert.equal(rentalUrl(null), rentalUrl(empty));
  const order = fields(empty);
  assert.match(order.description, /dostupnosti a ceny pronájmu.*na Těšínské v Opavě naproti zimnímu stadionu/);
  assert.doesNotMatch(order.description, /návrh|tisk|instalaci/);
  assert.equal(order.termin, "");
});

test("period stays editable in the separate term field, also across calendar years", () => {
  assert.equal(rentalPeriod("2027-02", ""), "únor 2027");
  assert.equal(rentalPeriod("2027-02", "2027-02"), "únor 2027");
  assert.equal(rentalPeriod("2027-01", "2027-03"), "leden–březen 2027");
  assert.equal(fields({ ...empty, from: "2027-04" }).termin, "duben 2027");
  const href = rentalUrl({ ...full, email: "private", odkaz: "https://example.test" });
  assert.equal(href, "/kontakt?sluzba=reklamni-plochy-opava&od=2026-12&do=2027-01&doplnky=navrh%2Ctisk%2Cinstalace#poptavka");
  assert.equal(temaListy(path, href).href, href);
  const query = params(href);
  query.set("utm_source", "web");
  const order = rentalFields(query);
  assert.equal(order.termin, "prosinec 2026 – leden 2027");
  assert.equal(order.description, fields(empty).description + "Do nabídky prosím zahrňte i grafický návrh, tisk a instalaci.\n");
});

test("invalid or reversed periods never imply a one-month request", () => {
  for (const bad of ["0000-01", "2027-1", "2027-00", "2027-13", "2027-01-02", "2027-05\n", "2027-10 ", null]) {
    assert.equal(rentalPeriod(bad, ""), "");
    assert.equal(rentalPeriod("2027-01", bad), "");
  }
  for (const [from, to] of [["", "2027-02"], ["2027-03", "2027-02"], ["2026-12", "2027-13"]]) {
    assert.equal(rentalUrl({ ...empty, from, to }), rentalUrl(empty));
    assert.equal(rentalFields(new URLSearchParams({ sluzba: RENTAL_SLUG, od: from, do: to })).termin, "");
  }
});

test("only requested extras reach the form once and in the same order", () => {
  for (const [extra, label] of [["navrh", "grafický návrh"], ["tisk", "tisk"], ["instalace", "instalaci"]]) {
    const order = fields({ ...empty, extras: [extra, extra, "constructor"] });
    assert.equal(order.description, fields(empty).description + `Do nabídky prosím zahrňte i ${label}.\n`);
    assert.equal(order.termin, "");
  }
  for (const bad of ["constructor", "__proto__", "tisk,navrh,tisk", "tisk,něco", "navrh,", "instalace\n"]) {
    const query = params(rentalUrl(empty));
    query.set("doplnky", bad);
    assert.deepEqual(rentalFields(query), fields(empty));
  }
});

test("rental choices stay separate from printing, manufacturing and unrelated links", () => {
  const href = rentalUrl(full);
  for (const other of ["/tisk/billboardy-a-citylighty", "/reklama/venkovni-reklama", "/reklama/reklamni-cedule"]) {
    const slug = other.split("/").pop();
    const query = params(href);
    query.set("sluzba", slug);
    assert.equal(rentalFields(query), null);
    assert.equal(temaListy(other, href).href, poptavkaUrl(slug));
    assert.equal(temaListy(path, "/kontakt?" + query + "#poptavka").href, rentalUrl(empty));
  }
  for (const key of ["sluzba", "od", "do", "doplnky", "realizace", "produkt", "misto", "nosic", "sirka", "termin"]) {
    const query = params(href);
    query.append(key, query.get(key) ?? "1");
    assert.equal(rentalFields(query), null);
  }
});
