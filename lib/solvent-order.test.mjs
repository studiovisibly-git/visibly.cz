import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import { cityForOrder, regionFields, withRegion } from "./region-order.ts";
import { poptavkaTechnologie, temaListy } from "./poptavka.ts";

const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith("./") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { defaultSolvent, readSolventConfig, solventFields, solventOrder } = await import("./solvent-order.ts");
const { largeFormat } = await import("./large-format.ts");
resolver.deregister();

const page = "/technologie/solventni-tisk";
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const order = (patch = {}) => solventOrder({ ...defaultSolvent, ...patch });
const custom = { width: "400,5", height: "200", quantity: "3", finish: "mat", delivery: "montaz" };

test("inquiry and edit links preserve the finished dimensions, finish and delivery without promising a panel layout", () => {
  const plan = order(custom);
  assert.equal(plan.total, "24,03");
  assert.equal(plan.panels, 2);
  assert.equal(temaListy(page, plan.href).href, plan.href);
  assert.equal(temaListy(page, "#kalkulace").href, "#kalkulace");
  assert.equal(temaListy(page, null).href, poptavkaTechnologie("solventni-tisk").href);
  assert.notEqual(temaListy("/technologie/uv-tisk-na-desky", plan.href).href, plan.href);
  const fields = solventFields(params(plan.href));
  assert.deepEqual([fields.rozmer, fields.pocet], ["400,5 × 200 cm", "3"]);
  for (const word of ["Samolepicí fólie", "Matná laminace", "montáže"]) assert.ok(fields.description.includes(word));
  assert.doesNotMatch(fields.description, /díl|Epson|spoj|24,03/);
  assert.match(fields.hint, /adresu montáže/);
  assert.ok(fields.editHref.startsWith(page + "?") && fields.editHref.endsWith("#kalkulace"));
  const restored = readSolventConfig(params(fields.editHref));
  assert.deepEqual(restored, { ...defaultSolvent, ...custom, width: "400.5" });
  assert.equal(solventOrder(restored).href, plan.href);
  assert.equal(readSolventConfig(params(plan.href)), null);
  assert.equal(solventFields(params(fields.editHref)), null);
});

test("only film offers lamination and every valid combination survives the return trip", () => {
  for (const material of ["folie", "papir", "plna", "tapeta"]) {
    for (const finish of ["mat", "lesk", "bez", "poradit"]) {
      for (const delivery of ["odber", "doprava", "montaz"]) {
        const config = { ...defaultSolvent, material, finish, delivery };
        const plan = order(config);
        if (material !== "folie" && finish !== "poradit") {
          assert.equal(plan, null);
          continue;
        }
        const fields = solventFields(params(plan.href));
        assert.equal(/laminac/.test(fields.description), material === "folie");
        assert.deepEqual(readSolventConfig(params(fields.editHref)), config);
      }
    }
  }
});

test("rotate before splitting and calculate one layout per copy on the Epson model for every material", () => {
  assert.deepEqual([order().vertical, order().panels, order().total], [false, 1, "2,88"]);
  for (const material of ["folie", "papir", "plna", "tapeta"]) {
    for (const [height, n, edge] of [["161,9", 1, false], ["162", 1, true], ["162,1", 2, false],
      ["162.6", 2, false], ["324", 2, true], ["486", 3, true], ["486.1", 4, false]]) {
      const row = order({ material, width: "900", height, quantity: "7" });
      const column = order({ material, width: height, height: "900", quantity: "7" });
      assert.deepEqual([row.panels, row.vertical, row.atLimit], [n, false, edge]);
      assert.deepEqual([column.panels, column.vertical, column.atLimit], [n, true, edge]);
      assert.equal(row.total, largeFormat("900", height, "7", "folie").total);
    }
  }
  // Both Epson planners reserve 3 mm on each edge.
  assert.equal(order({ width: "162,6", height: "250" }).panels, 2);
  assert.equal(largeFormat("162,6", "250", "1", "folie").panels, 2);
  assert.equal(order({ material: "plna", width: "400", height: "200" }).panels, 2);
  assert.equal(largeFormat("400", "200", "1", "plna").panels, 1);
  assert.equal(order({ width: "0,1", height: "10" }).total, "< 0,01");
  assert.equal(order({ width: "0.1", height: "10", quantity: "300" }).total, "0,03");
  assert.equal(order({ width: "9999,9", height: "9999,9", quantity: "999999" }).panels, 62);
});

test("a known regional location stays attached without choosing delivery", () => {
  const city = cityForOrder(params(withRegion(page + "#kalkulace", "Ostrava")));
  const query = params(withRegion(order().href, city));
  const fields = solventFields(query);
  assert.equal(regionFields(query).description, "Místo zakázky – Ostrava\n");
  assert.match(fields.description, /odběr v Opavě/);
  const back = params(withRegion(fields.editHref, cityForOrder(query)));
  assert.equal(cityForOrder(back), "Ostrava");
  assert.deepEqual(readSolventConfig(back), defaultSolvent);
});

test("reject malformed, ambiguous or incomplete solvent orders and mixed product queries", () => {
  for (const [field, values] of Object.entries({
    width: ["", "0", "10000", "2e2"], height: [" ", "0", "1.25", "-1"], quantity: ["0", "", "2.5", "1e3", "1000000"],
    material: ["", "constructor"], finish: ["mat\n", "toString"], delivery: ["__proto__"],
  })) {
    for (const value of values) assert.equal(order({ [field]: value }), null);
  }
  const link = order(custom).href;
  for (const key of params(link).keys()) {
    const query = params(link);
    query.append(key, query.get(key));
    assert.equal(solventFields(query), null, key);
    query.delete(key);
    assert.equal(solventFields(query), null, key);
  }
  for (const key of ["produkt", "vyber", "realizace", "misto", "mesto", "polep", "zadani", "tiskovina", "uchyceni", "plachty", "deska", "motivy"]) {
    const query = params(link);
    query.set(key, "1");
    assert.equal(solventFields(query), null, key);
  }
  for (const [key, value] of [["material", "papir"], ["predani", "other"], ["sluzba", "uv-tisk-na-desky"], ["laminace", "toString"]]) {
    const query = params(link);
    query.set(key, value);
    assert.equal(solventFields(query), null, key);
  }
});
