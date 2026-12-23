import assert from "node:assert/strict";
import test from "node:test";
import {
  cardFinishes, cardFormats, cardOrder, stationeryExamples, stationeryFields,
} from "./stationery-order.ts";
import { POPTAVKA_FIELD_LIMITS, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const example = ["90", "50", "3", "100", "2", "lak"];
const path = "/tisk/tiskoviny";

test("the total print run counts each person once, independently of printed sides", () => {
  const order = cardOrder(...example);
  assert.deepEqual(order, {
    w: 90, h: 50, people: 3, perPerson: 100, total: 300,
    href: "/kontakt?sluzba=tiskoviny&tiskovina=vizitky&sirka=90&vyska=50&osob=3&naOsobu=100&strany=2&uprava=lak#poptavka",
  });
  assert.deepEqual(stationeryFields(params(order.href)), {
    rozmer: "90 × 50 mm",
    pocet: "300",
    description: "Vizitky pro 3 osoby, 100 ks na osobu.\nOboustranný tisk na pevném papíru. Matná laminace a parciální UV lak.\n",
  });
  const custom = cardOrder("60", "60", "5", "80", "1", "bez");
  assert.equal(custom.total, 400);
  const fields = stationeryFields(params(custom.href));
  assert.equal(fields.rozmer, "60 × 60 mm");
  assert.match(fields.description, /5 osob, 80 ks na osobu/);
  assert.match(fields.description, /Jednostranný/);
});

test("portrait and landscape cards keep their dimensions and selected finish", () => {
  for (const [a, b] of Object.values(cardFormats)) {
    for (const [w, h] of [[a, b], [b, a]]) {
      for (const [finish, name] of Object.entries(cardFinishes)) {
        const { href } = cardOrder(String(w), String(h), "1", "25", "1", finish);
        const fields = stationeryFields(params(href));
        assert.equal(fields.rozmer, `${w} × ${h} mm`);
        assert.equal(fields.pocet, "25");
        assert.match(fields.description, /1 osobu/);
        assert.ok(fields.description.includes(name));
      }
    }
  }
});

test("the default stationery CTA stays open and each explicit example transfers its own brief", () => {
  assert.deepEqual(stationeryFields(params(poptavkaUrl("tiskoviny"))), { description: "", rozmer: "", pocet: "" });
  for (const [type, example] of Object.entries(stationeryExamples)) {
    assert.equal(example.href, `/kontakt?sluzba=tiskoviny&tiskovina=${type}#poptavka`);
    const query = params(example.href);
    assert.deepEqual(stationeryFields(query), {
      description: example.description + "\n", rozmer: example.rozmer, pocet: example.pocet,
    });
    query.set("sirka", "90");
    assert.equal(stationeryFields(query), null);
  }
  assert.match(stationeryExamples.brozury.description, /16 stran včetně obálky.*V1/);
  assert.match(stationeryExamples.poukazy.description, /ruční dopsání/);
});

test("only complete, unambiguous stationery queries are accepted", () => {
  const query = () => params(cardOrder(...example).href);
  for (const key of query().keys()) {
    const data = query();
    data.append(key, data.get(key));
    assert.equal(stationeryFields(data), null);
    data.set(key, "");
    assert.equal(stationeryFields(data), null);
    data.delete(key);
    assert.equal(stationeryFields(data), null);
  }
  for (const key of ["produkt", "vyber", "realizace", "pocet", "porovnat", "papir", "sklad"]) {
    const data = query();
    data.set(key, "24");
    assert.equal(stationeryFields(data), null);
  }
  for (const key of ["__proto__", "constructor", "vizitky", "neznamy"]) {
    assert.equal(stationeryFields(new URLSearchParams({ sluzba: "tiskoviny", tiskovina: key })), null);
  }
  const other = query();
  other.set("sluzba", "letaky");
  assert.equal(stationeryFields(other), null);
});

test("card dimensions, quantities and finish values are validated before creating a link", () => {
  for (const invalid of ["0", "00", "-1", " 12", "1,5", "2.5", "1e2", "1000000", "3&sluzba=jina"]) {
    for (const field of [0, 1, 2, 3]) assert.equal(cardOrder(...example.with(field, invalid)), null);
  }
  for (const field of [0, 1]) assert.equal(cardOrder(...example.with(field, "100000")), null);
  for (const invalid of ["", "3", "constructor", "__proto__", "lak&strany=1"]) {
    for (const field of [4, 5]) assert.equal(cardOrder(...example.with(field, invalid)), null);
  }
  const max = cardOrder("99999", "99999", "999999", "999999", "2", "lak");
  const fields = stationeryFields(params(max.href));
  assert.equal(fields.pocet, String(999999 * 999999));
  assert.ok(fields.pocet.length <= POPTAVKA_FIELD_LIMITS.pocet);
  assert.ok(fields.rozmer.length <= POPTAVKA_FIELD_LIMITS.rozmer);
  assert.ok(fields.description.length <= POPTAVKA_FIELD_LIMITS.popis);
});

test("only stationery pages can adopt a stationery selection in the header and floating CTA", () => {
  assert.deepEqual(tematStranky(path), { label: "Nacenit tiskoviny", slug: "tiskoviny" });
  assert.equal(temaListy(path, null).photo, "/images/tiskoviny/vizitky.webp");
  for (const { href } of [cardOrder(...example), ...Object.values(stationeryExamples)]) {
    assert.equal(temaListy(path, href).href, href);
    assert.equal(temaListy("/tisk/letaky", href).href, poptavkaUrl("letaky"));
    assert.equal(temaListy("/kontakt", href).href, "#poptavka");
  }
  assert.equal(temaListy(path, "/kontakt?sluzba=plakaty&papir=matny#poptavka").href, poptavkaUrl("tiskoviny"));
});
