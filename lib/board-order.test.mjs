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
const { boardFromFormat, boardOrder, boardFields, readBoardConfig, defaultBoard } = await import("./board-order.ts");
resolver.deregister();

const page = "/technologie/uv-tisk-na-desky";
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const order = (patch = {}) => boardOrder({ ...defaultBoard, ...patch });
const custom = {
  material: "plexi", width: "230,5", height: "170", thickness: "4,5", quantity: "3",
  supplier: "vlastni", delivery: "montaz", white: "ano",
};

test("transfer the board to the contact form and restore it from an edit link", () => {
  const plan = order(custom);
  assert.equal(plan.total, "11,76");
  assert.equal(plan.mm, 4.5);
  assert.equal(temaListy(page, plan.href).href, plan.href);
  assert.equal(temaListy(page, null).href, poptavkaTechnologie("uv-tisk-na-desky").href);
  assert.notEqual(temaListy("/technologie/rolovy-uv-tisk", plan.href).href, plan.href);
  const fields = boardFields(params(plan.href));
  assert.deepEqual([fields.rozmer, fields.pocet], ["230,5 × 170 cm", "3"]);
  for (const word of ["Plexisklo", "vlastní", "4,5 mm", "s krycí bílou", "montáže"]) {
    assert.ok(fields.description.includes(word), word);
  }
  assert.ok(fields.editHref.startsWith(page + "?") && fields.editHref.endsWith("#kalkulace"));
  const restored = readBoardConfig(params(fields.editHref));
  assert.deepEqual(restored, { ...custom, width: "230.5", thickness: "4.5" });
  assert.equal(boardOrder(restored).href, plan.href);
  assert.equal(readBoardConfig(params(plan.href)), null);
  assert.equal(boardFields(params(fields.editHref)), null);
});

test("unknown thickness, white ink and board type are advice requests, not zero or a fixed choice", () => {
  assert.equal(order().total, "0,96");
  assert.equal(order({ width: "0.1", height: "10", quantity: "1" }).total, "< 0,01");
  assert.equal(order({ width: "0.1", height: "10", quantity: "300" }).total, "0,03");
  const plan = order({ material: "poradit" });
  const fields = boardFields(params(plan.href));
  assert.match(fields.description, /Materiál si nechám doporučit/);
  assert.match(fields.description, /Tloušťku si nechám doporučit/);
  assert.ok(!fields.description.includes("0 mm"));
  assert.match(fields.description, /radu s krycí bílou/);
  assert.equal(readBoardConfig(params(fields.editHref)).thickness, "");
});

test("respect the separate borderless, print width, table length and thickness limits", () => {
  const fit = (width, height) => order({ width, height }).fit;
  assert.match(fit("199", "320"), /vejde/);
  assert.match(fit("320", "199"), /otočit/);
  assert.match(fit("199,1", "250"), /199 cm/);
  assert.match(fit("205", "320"), /199 cm/);
  assert.match(fit("320", "205"), /otočit/);
  assert.match(fit("205.1", "220"), /přesahují tiskovou šířku/);
  assert.match(fit("210", "205.1"), /díly/);
  assert.match(fit("320.1", "90"), /přesahuje délku/);
  assert.match(fit("90", "320,1"), /přesahuje délku/);
  assert.equal(order({ thickness: "45" }).mm, 45);
  assert.equal(order({ thickness: "45,1" }), null);
});

test("valid material, white, supplier and delivery choices survive a round trip", () => {
  for (const material of ["dibond", "sklo", "drevo", "pvc", "plexi", "poradit"]) {
    for (const white of ["ano", "ne", "poradit"]) {
      for (const supplier of ["vlastni", "visibly"]) {
        for (const delivery of ["odber", "doprava", "montaz"]) {
          const config = { ...defaultBoard, material, white, supplier, delivery };
          const fields = boardFields(params(boardOrder(config).href));
          assert.deepEqual(readBoardConfig(params(fields.editHref)), config);
        }
      }
    }
  }
});

test("a known city survives the return trip without selecting delivery or mounting", () => {
  const first = cityForOrder(params(withRegion(page + "#kalkulace", "Frýdek-Místek")));
  const query = params(withRegion(order().href, first));
  const fields = boardFields(query);
  assert.equal(regionFields(query).description, "Místo zakázky – Frýdek-Místek\n");
  assert.match(fields.description, /odběr v Opavě/);
  const back = params(withRegion(fields.editHref, cityForOrder(query)));
  assert.equal(cityForOrder(back), "Frýdek-Místek");
  assert.deepEqual(readBoardConfig(back), defaultBoard);
});

test("reject malformed and conflicting requests before populating any board fields", () => {
  for (const [field, values] of Object.entries({
    width: ["", "0", "99999", "2e2"], height: [" ", "0", "1.25", "-1"],
    thickness: ["0", "45.1", "1.02", "na", "  "], quantity: ["0", "", "2.5", "1e3", "1000000"],
    material: ["", "constructor"], white: ["ano\n", "toString"], supplier: ["other"], delivery: ["__proto__"],
  })) {
    for (const value of values) assert.equal(order({ [field]: value }), null);
  }
  const link = order(custom).href;
  for (const key of params(link).keys()) {
    const query = params(link);
    query.append(key, query.get(key));
    assert.equal(boardFields(query), null, key);
    query.delete(key);
    assert.equal(boardFields(query), null, key);
  }
  for (const key of ["produkt", "vyber", "realizace", "misto", "mesto", "polep", "zadani", "tiskovina", "uchyceni"]) {
    const query = params(link);
    query.set(key, "1");
    assert.equal(boardFields(query), null, key);
  }
});

test("carry dimensions, series and selected town from large format without inferring substrate or white", () => {
  const format = "/tisk/velkoformatovy-tisk";
  const { order, errors } = boardFromFormat("120", "80", "5");
  assert.ok(!errors.some(Boolean));
  assert.equal(order.total, "4,8");
  const incoming = params(withRegion(order.editHref, "Ostrava"));
  assert.equal(cityForOrder(incoming), "Ostrava");
  const config = readBoardConfig(incoming);
  assert.deepEqual(config, { ...defaultBoard, material: "poradit", quantity: "5" });
  assert.equal(temaListy(format, order.href).href, order.href);
  assert.equal(temaListy(format, order.href).slug, "uv-tisk-na-desky");
  assert.notEqual(temaListy("/technologie/rolovy-uv-tisk", order.href).href, order.href);
  const decimal = boardFromFormat("100,5", "320.1", "17").order;
  assert.equal(boardFields(params(decimal.href)).rozmer, "100,5 × 320,1 cm");
  assert.match(decimal.fit, /320 cm/);
});

test("reject invalid transfers instead of switching back to a roll or default dimensions", () => {
  for (const [w, h, n, index] of [["10000", "80", "5", 0], ["1", "0", "1", 1], ["1", "1", "2.5", 2]]) {
    const { order, errors } = boardFromFormat(w, h, n);
    assert.equal(order, null);
    assert.ok(errors[index]);
  }
  assert.equal(temaListy("/tisk/velkoformatovy-tisk", "#rozmer").href, "#rozmer");
  assert.equal(temaListy(page, "#kalkulace").href, "#kalkulace");
});
