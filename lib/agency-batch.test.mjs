import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith("./") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { agencyBatch, MAX_AGENCY_BRANCH, MAX_AGENCY_LINES } = await import("./agency-batch.ts");
const { agencyInquiryHref, editAgencyHref, readAgencyDraft, saveAgencyDraft } = await import("./agency-draft.ts");
const { agencyExample, agencyMaterials, agencyProducts, agencyFinishes, agencyFields, emptyAgencyOrder } = await import("./agency-order.ts");
const { POPTAVKA_FIELD_LIMITS: limits, temaListy } = await import("./poptavka.ts");
resolver.deregister();

const page = "/pro-agentury";
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const first = { ...agencyExample, date: "2027-01-21", branch: "Ostrava", quantity: "4" };
const film = { ...first, width: "2000", product: "folie", material: "polymer", finish: "lamino", quantity: "6" };

test("a mixed campaign carries each product and destination, counts motifs once and requests installation only where selected", () => {
  const lines = [first, film, { ...first, branch: "Opava", quantity: "2" }, { ...film, branch: "Opava", quantity: "4", installation: true }];
  const batch = agencyBatch(lines);
  assert.deepEqual(batch.rows.map(row => row.area), [12, 12, 6, 8]);
  assert.equal(batch.area, 38);
  assert.equal(batch.count, 16);
  assert.equal(batch.rozmer, "4 položky · 38 m² celkem");
  assert.equal(batch.pocet, "16");
  assert.equal(batch.termin, "21. 01. 2027");
  assert.match(batch.description, /Hotové tiskové PDF · Rozdělit na více adres/);
  assert.match(batch.description, /1\. Ostrava · 4 ks · 3000 × 1000 mm\nBannery a plachty · Plný banner · Zpevněný lem a oka · Počet motivů 2/);
  assert.match(batch.description, /4\. Opava · 4 ks · 2000 × 1000 mm\nFólie a samolepky · Polymerní fólie · Laminace a výřez · Počet motivů 2 · S montáží/);
  assert.equal(batch.description.match(/S montáží/g).length, 1);
});

test("one row, optional choices and mm² precision are preserved", () => {
  const tiny = { ...emptyAgencyOrder, product: "folie", width: "1", height: "2", quantity: "1", branch: "" };
  const batch = agencyBatch([tiny]);
  assert.equal(batch.areaLabel, "0,000002");
  assert.equal(batch.rozmer, "1 × 2 mm");
  assert.equal(batch.termin, "");
  assert.equal(agencyBatch([tiny, tiny, tiny]).area, 0.000006);
  assert.doesNotMatch(batch.description, /null|undefined|montáží/);
});

test("no partial order is submitted if one row is invalid or shared options differ", () => {
  for (const bad of [null, [], [null], {}, Array(MAX_AGENCY_LINES + 1).fill(first)]) assert.equal(agencyBatch(bad), null);
  for (const patch of [
    { quantity: "" }, { quantity: "0" }, { width: "1e2" }, { width: -1 }, { height: "0.3" },
    { motifs: "5" }, { product: null }, { product: "toString" }, { material: "monomer" }, { finish: "__proto__" },
    { branch: "X".repeat(MAX_AGENCY_BRANCH + 1) }, { branch: "A\tB" }, { branch: "A\nB" }, { branch: 1 },
    { date: "2027-02-29" }, { date: "2027-01-22" }, { delivery: null }, { artwork: "kontrola" }, { installation: "ano" },
  ]) assert.equal(agencyBatch([first, { ...first, ...patch }]), null, JSON.stringify(patch));
});

test("all 30 maximum-size rows fit the existing inquiry fields, with room for a note", () => {
  for (const product of Object.keys(agencyProducts)) {
    for (const material of [null, ...Object.keys(agencyMaterials[product])]) {
      for (const finish of Object.keys(agencyFinishes[product])) {
        const row = { ...first, quantity: "9999999", motifs: "9999999", width: "999999", height: "999999",
          product, material, finish, artwork: "kontrola", delivery: "klient", installation: true };
        const lines = Array.from({ length: MAX_AGENCY_LINES }, (_, i) => ({ ...row, branch: String(i).padStart(MAX_AGENCY_BRANCH, "ž") }));
        const batch = agencyBatch(lines);
        assert.ok(batch, [product, material, finish].join(", "));
        assert.ok(batch.description.length + 100 <= limits.popis);
        assert.ok(batch.rozmer.length <= limits.rozmer && batch.pocet.length <= limits.pocet);
        assert.equal(batch.count, 9999999 * MAX_AGENCY_LINES);
        for (const line of lines) assert.ok(batch.description.includes(line.branch));
        assert.ok(batch.description.includes(agencyFinishes[product][finish]));
        assert.equal(batch.description.match(/\t\+\t|S montáží/g).length, MAX_AGENCY_LINES);
      }
    }
  }
});

test("only the tab-local token travels to contact and back. The header reacts to unfinished rows", () => {
  const id = crypto.randomUUID();
  const link = agencyInquiryHref(id);
  const edit = editAgencyHref(id);
  saveAgencyDraft(id, [{ ...first, extra: "personal field" }, film]);
  assert.equal(link, "/kontakt?sluzba=pro-agentury&serie=" + id + "#poptavka");
  assert.equal(edit, "/pro-agentury?serie=" + id + "#zadani");
  assert.equal(agencyFields(params(link)), null);
  assert.equal(temaListy(page, "#zadani").href, "#zadani");
  assert.equal(temaListy(page, link).href, link);
  const query = params(link);
  query.set("utm_source", "test");
  assert.deepEqual(readAgencyDraft(query), { id, lines: [first, film] });
  assert.deepEqual(readAgencyDraft(params(edit), true), { id, lines: [first, film] });
  for (const name of ["serie", "sluzba", "misto", "lokalita", "plachty", "rezim", "vzor", "produkt", "predani", "rozmer"]) {
    const mixed = params(link);
    mixed.append(name, id);
    assert.equal(readAgencyDraft(mixed), null, name);
  }
  assert.equal(readAgencyDraft(params(link), true), null);
  assert.equal(readAgencyDraft(params(edit)), null);
  assert.equal(readAgencyDraft(params(agencyInquiryHref(crypto.randomUUID()))), null);
});

test("incomplete changes can be corrected but never silently substituted with the previous version", () => {
  const id = crypto.randomUUID();
  const read = () => readAgencyDraft(params(agencyInquiryHref(id)));
  const edit = () => readAgencyDraft(params(editAgencyHref(id)), true);
  saveAgencyDraft(id, [first]);
  assert.deepEqual(read()?.lines, [first]);
  const pending = { ...first, width: "" };
  saveAgencyDraft(id, [pending]);
  assert.equal(read(), null);
  assert.deepEqual(edit()?.lines, [pending]);
  saveAgencyDraft(id, [{ ...pending, finish: "lamino" }]);
  assert.equal(read(), null);
  assert.equal(edit(), null);
});
