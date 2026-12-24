import assert from "node:assert/strict";
import test from "node:test";
import { posFields, posOrder } from "./pos-order.ts";
import { POPTAVKA_FIELD_LIMITS, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const path = "/tisk/pos-materialy";
const sample = { stores: "4", pult: "1", regal: "3", plocha: "2", duration: "akce" };

test("POS print runs use the same per-store quantities for the CTA, breakdown and total", () => {
  const order = posOrder(sample);
  assert.deepEqual(order, {
    href: "/kontakt?sluzba=pos-materialy&pobocky=4&pult=1&regal=3&plocha=2&doba=akce#poptavka",
    stores: 4, perStore: 6, total: 24, counts: { pult: 4, regal: 12, plocha: 8 },
  });
  assert.deepEqual(posFields(params(order.href)), {
    rozmer: "", pocet: "24",
    description: "POS materiály pro 4 pobočky. Krátká kampaň.\n"
      + "Kartonový pultový displej na zboží – 1 ks na pobočku, celkem 4 ks.\n"
      + "Wobbler k regálu – 3 ks na pobočku, celkem 12 ks.\n"
      + "Podlahová stojka s grafikou – 2 ks na pobočku, celkem 8 ks.\n",
  });
});

test("an empty or zero item is omitted, with a shorter breakdown for a single store", () => {
  const order = posOrder({ stores: "1", pult: "", regal: "02", plocha: "0", duration: "trvale" });
  assert.equal(order.href, "/kontakt?sluzba=pos-materialy&pobocky=1&pult=0&regal=2&plocha=0&doba=trvale#poptavka");
  assert.deepEqual(posFields(params(order.href)), {
    rozmer: "", pocet: "2", description: "POS materiály pro 1 pobočku. Dlouhodobé použití.\nWobbler k regálu – 2 ks.\n",
  });
  const max = posOrder({ stores: "9999", pult: "9999", regal: "9999", plocha: "9999", duration: "nevim" });
  const fields = posFields(params(max.href));
  assert.equal(fields.pocet, String(3 * 9999 * 9999));
  assert.match(fields.description, /9999 poboček.*nechám poradit/);
  assert.ok(fields.description.length <= POPTAVKA_FIELD_LIMITS.popis);
  assert.ok(fields.pocet.length <= POPTAVKA_FIELD_LIMITS.pocet);
});

test("invalid POS quantities or duration never create partial inquiries", () => {
  for (const bad of ["", "0", "00"]) assert.equal(posOrder({ ...sample, stores: bad }), null);
  assert.equal(posOrder({ ...sample, pult: "0", regal: "", plocha: "00" }), null);
  for (const bad of ["-1", "2.3", "2,3", "1e2", " 12", "10000", "1&sluzba=jina"]) {
    for (const field of ["stores", "pult", "regal", "plocha"]) {
      assert.equal(posOrder({ ...sample, [field]: bad }), null);
    }
  }
  for (const duration of ["", "constructor", "__proto__", "akce&doba=trvale", "rok"]) {
    assert.equal(posOrder({ ...sample, duration }), null);
    const query = params(posOrder(sample).href);
    query.set("doba", duration);
    assert.equal(posFields(query), null);
  }
});

test("only complete unambiguous POS selections or the generic POS CTA can prefill the form", () => {
  assert.deepEqual(posFields(params(poptavkaUrl("pos-materialy"))), { description: "", rozmer: "", pocet: "" });
  const query = () => params(posOrder(sample).href);
  for (const key of query().keys()) {
    const data = query();
    data.append(key, data.get(key));
    assert.equal(posFields(data), null);
    data.set(key, "");
    assert.equal(posFields(data), null);
    data.delete(key);
    assert.equal(posFields(data), null);
  }
  for (const key of ["produkt", "vyber", "realizace", "pocet", "porovnat", "papir", "sklad", "tiskovina", "sirka", "vyska"]) {
    const data = query();
    data.set(key, "24");
    assert.equal(posFields(data), null);
  }
  const other = query();
  other.set("sluzba", "tiskoviny");
  assert.equal(posFields(other), null);
});

test("the header and sticky CTA carry a POS selection only on its own page", () => {
  const { href } = posOrder(sample);
  assert.deepEqual(tematStranky(path), { label: "Nacenit POS materiály", slug: "pos-materialy" });
  assert.equal(temaListy(path, null).photo, "/images/pos/regal.webp");
  assert.equal(temaListy(path, href).href, href);
  assert.equal(temaListy("/tisk/tiskoviny", href).href, poptavkaUrl("tiskoviny"));
  assert.equal(temaListy("/kontakt", href).href, "#poptavka");
  assert.equal(temaListy(path, "/kontakt?sluzba=tiskoviny&tiskovina=poukazy#poptavka").href, poptavkaUrl("pos-materialy"));
});
