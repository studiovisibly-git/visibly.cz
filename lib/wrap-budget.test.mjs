import assert from "node:assert/strict";
import test from "node:test";
import { poptavkaUrl, temaListy, vehicleInquiryUrl } from "./poptavka.ts";
import { vehiclePrices, wrapBudgetFields, wrapBudgetUrl, wrapTotal } from "./wrap-budget.ts";

const guide = "/pruvodce/kolik-stoji-polep-auta";
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const sample = { van: false, scope: "castecny", count: 1, design: false, removal: false };

test("the guide and calculator share each published price for a single vehicle", () => {
  assert.deepEqual(vehiclePrices, {
    logo: "od 3 000 Kč", carPartial: "10 000–25 000 Kč", vanPartial: "15 000–25 000 Kč",
    carFull: "od 30 000 Kč", vanFull: "od 40 000 Kč",
  });
  for (const van of [false, true]) {
    assert.equal(wrapTotal({ ...sample, van, scope: "logo" }), vehiclePrices.logo);
    assert.equal(wrapTotal({ ...sample, van }), van ? vehiclePrices.vanPartial : vehiclePrices.carPartial);
    assert.equal(wrapTotal({ ...sample, van, scope: "celopolep" }), van ? vehiclePrices.vanFull : vehiclePrices.carFull);
  }
});

test("identical vehicles multiply both boundaries and separately quoted work never changes the estimate", () => {
  for (const design of [false, true]) for (const removal of [false, true]) {
    const fleet = { ...sample, design, removal, count: 3 };
    assert.equal(wrapTotal({ ...fleet, scope: "logo" }), "od 9 000 Kč");
    assert.equal(wrapTotal(fleet), "30 000–75 000 Kč");
    assert.equal(wrapTotal({ ...fleet, van: true }), "45 000–75 000 Kč");
    assert.equal(wrapTotal({ ...fleet, scope: "celopolep" }), "od 90 000 Kč");
    assert.equal(wrapTotal({ ...fleet, scope: "celopolep", van: true, count: 99 }), "od 3 960 000 Kč");
  }
});

test("the guide forwards both vehicle types, scope, count and requested extras without quoting a price", () => {
  assert.equal(temaListy(guide, null).href, poptavkaUrl("polepy-aut"));
  const scopes = { logo: "logo a kontakt", castecny: "částečný polep", celopolep: "celopolep" };
  for (const van of [false, true]) for (const [scope, label] of Object.entries(scopes)) {
    const slug = van ? "polepy-dodavek" : "polepy-aut";
    for (const design of [false, true]) for (const removal of [false, true]) {
      const href = wrapBudgetUrl({ van, scope, count: 3, design, removal });
      assert.equal(href, `/kontakt?sluzba=${slug}&rozsah=${scope}&kalkulacka=polep&pocet=3${design ? "&grafika=1" : ""}${removal ? "&odstraneni=1" : ""}#poptavka`);
      assert.equal(temaListy(guide, href).href, href);
      assert.equal(temaListy(guide, href).slug, slug);
      assert.equal(temaListy("/kontakt", href).href, "#poptavka");
      assert.equal(temaListy("/pruvodce/jak-oznacit-provozovnu", href).href, poptavkaUrl());
      const fields = wrapBudgetFields(params(href));
      assert.equal(fields.pocet, "3");
      assert.equal(fields.source, "Průvodce · Kolik stojí polep auta");
      assert.ok(fields.description.startsWith(`${van ? "Dodávka" : "Osobní auto"} – ${label}.\n`));
      assert.equal(fields.description.includes("návrh grafiky"), design);
      assert.equal(fields.description.includes("odstranění starého polepu"), removal);
      assert.equal(fields.description.includes("samostatně nacenit"), design || removal);
      assert.doesNotMatch(fields.description, /Kč|\d/);
    }
    assert.equal(wrapBudgetFields(params(vehicleInquiryUrl(slug, scope))), null);
  }
});

test("unusable calculator inputs never become estimates or partial selections", () => {
  for (const bad of [{ scope: "__proto__" }, { van: "0" }, { design: 1 }, { removal: "false" },
    ...[0, -1, 100, 1.5, "1", null, Infinity, NaN].map(count => ({ count }))]) {
    const input = { ...sample, ...bad };
    assert.equal(wrapTotal(input), "");
    assert.equal(wrapBudgetFields(params(wrapBudgetUrl(input))), null);
  }
});

test("duplicate, invalid or conflicting URL parameters cannot prefill a fleet", () => {
  const href = wrapBudgetUrl({ ...sample, design: true, removal: true });
  for (const key of [...params(href).keys(), "misto", "polep", "realizace", "produkt", "vyber", "folie", "skla"]) {
    const query = params(href);
    query.append(key, query.get(key) ?? "1");
    assert.equal(wrapBudgetFields(query), null);
  }
  for (const [key, values] of Object.entries({
    sluzba: ["polepy-ostrava", "polepy-vyloh"], rozsah: ["constructor", "logo,celopolep", "logo\ntext"],
    kalkulacka: ["auto"], pocet: ["0", "01", "100", "-1", "3,5", "2.5", "1e1", " 3", "3 ks"],
    grafika: ["ano", "0"], odstraneni: ["false", "2"],
  })) for (const value of ["", ...values]) {
    const query = params(href);
    query.set(key, value);
    assert.equal(wrapBudgetFields(query), null, key + "=" + value);
  }
});
