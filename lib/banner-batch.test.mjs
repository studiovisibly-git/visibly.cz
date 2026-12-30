import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith("./") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { bannerBatch, MAX_BANNER_LINES, MAX_BRANCH_LENGTH } = await import("./banner-batch.ts");
const { defaultBanner } = await import("./banner-order.ts");
resolver.deregister();

const line = (branch = "", config = {}) => ({ branch, config: { ...defaultBanner, ...config } });
const digits = value => value.replace(/\s/g, "");

test("three branches share one 42 m² inquiry but keep their own delivery, fastening and reading distance", () => {
  const lines = [
    line(" Opava ", { quantity: "4" }),
    line("Ostrava", { width: "400", height: "200", quantity: "2", place: "fasada",
      delivery: "doprava", finish: "tunel", distance: 10 }),
    line("Havířov", { width: "600", height: "300", material: "sitovina", place: "leseni",
      delivery: "montaz", spacing: "25" }),
  ];
  const result = bannerBatch(lines);
  assert.deepEqual(result.rows.map(row => row.area), ["8", "16", "18"]);
  assert.deepEqual([result.count, result.area, result.hasHem, result.hem], [7, "42", true, "42"]);
  assert.equal(result.rozmer, "3 položky · 42 m² celkem");
  assert.equal(result.pocet, "7");
  assert.match(result.description, /^Reklamní plachty celkem · 7 ks · 42 m²/);
  assert.match(result.description, /1\. Opava · 4 ks · 200 × 100 cm\nNa plot .*plná plachta.*rozteč do 50 cm.*odběr v Opavě/);
  assert.match(result.description, /2\. Ostrava · 2 ks · 400 × 200 cm\nNa fasádu .*tunel na tyč.*doprava.*čitelnost z 10 m/);
  assert.match(result.description, /3\. Havířov · 1 ks · 600 × 300 cm\nNa lešení .*síťovina.*rozteč do 25 cm.*doprava a montáž/);
  assert.doesNotMatch(result.rows[1].details, /rozteč|oky/);
  assert.match(result.hint, /adresy.*průměr tyče/);
});

test("duplicate sizes, advice requests and a single remaining branch stay explicit", () => {
  const option = { material: "poradit", finish: "poradit", ostrava: true };
  const result = bannerBatch([line(" ", option), line("Nový Jičín", option)]);
  assert.equal(result.rows.length, 2);
  assert.equal(result.area, "4");
  assert.equal(result.hasHem, false);
  assert.equal(result.hem, "0");
  assert.match(result.description, /1\. Ostrava/);
  assert.match(result.description, /2\. Nový Jičín/);
  assert.equal(result.description.match(/Ostrava/g).length, 1);
  assert.match(result.rows[0].details, /materiál doporučit.*uchycení doporučit/);
  assert.doesNotMatch(result.rows[0].details, /rozteč|oky|tunel/);
  const only = bannerBatch([line("", { spacing: "poradit" })]);
  assert.equal(only.rozmer, "200 × 100 cm");
  assert.match(only.description, /1\. 1 ks · 200 × 100 cm/);
  assert.match(only.rows[0].details, /rozteč doporučit/);
});

test("round square millimetres and perimeter only once per batch", () => {
  const tiny = line("", { width: "0,1", height: "0.1" });
  assert.equal(bannerBatch([tiny]).hem, "< 0,01");
  assert.equal(bannerBatch([tiny, tiny, tiny, tiny]).hem, "0,02");
  assert.equal(bannerBatch([tiny]).area, "< 0,01");
  const small = line("", { width: "0.1", height: "100", quantity: "5" });
  assert.equal(bannerBatch([small, small]).area, "0,01");
  assert.equal(bannerBatch([small, small, small]).area, "0,02");
  assert.equal(bannerBatch([line("", { width: "230,5", height: "170", quantity: "3" })]).area, "11,76");
});

test("the largest briefing leaves room for free text and keeps every row", () => {
  const max = line("ř".repeat(MAX_BRANCH_LENGTH), {
    width: "99999,9", height: "99999.9", quantity: "9999", place: "fasada",
    material: "poradit", spacing: "poradit", delivery: "montaz", distance: 20,
  });
  const result = bannerBatch(Array(MAX_BANNER_LINES).fill(max));
  assert.equal(result.count, 149985);
  assert.equal(digits(result.area), "149984700030,15");
  assert.equal(digits(result.hem), "599939400,06");
  assert.equal(result.rows.length, MAX_BANNER_LINES);
  assert.match(result.description, /15\. ř{48} · 9999 ks/);
  assert.ok(result.description.length <= 3400);
  assert.ok(result.rozmer.length <= 100 && result.pocet.length <= 100);
});

test("invalid or tampered storage cannot turn into a partial or truncated inquiry", () => {
  for (const invalid of [null, 0, {}, [], "[]", Array(3), Array(MAX_BANNER_LINES + 1).fill(line())]) {
    assert.equal(bannerBatch(invalid), null);
  }
  for (const invalid of [
    null, {}, { config: defaultBanner }, { branch: "Opava", config: null }, line(42), line("a".repeat(MAX_BRANCH_LENGTH + 1)),
    line("Opava\nOstrava"), line("A\u0000B"), line("A\u2028B"), line("A\u2029B"),
    ...[{ width: 10 }, { width: ["20"] }, { height: null }, { quantity: 3 }, { quantity: "0" },
      { quantity: "10000" }, { height: "1.11" }, { width: "0" }, { distance: "10" }, { distance: 12 },
      { place: "constructor" }, { finish: "bad" }, { material: "__proto__" }, { delivery: ["odber"] },
      { spacing: 50 }, { ostrava: "true" }].map(patch => line("", patch)),
  ]) {
    assert.equal(bannerBatch([line(), invalid, line()]), null, JSON.stringify(invalid));
  }
});
