import assert from "node:assert/strict";
import test from "node:test";
import snapshot from "./malfini-facets.json" with { type: "json" };
import { filterCatalog, indexModels } from "./malfini-filter.ts";

const catalog = {
  groups: [
    { name: "PÁNSKÉ", products: [
      { code: "813", colors: ["00", "01"] },
      { code: "F29", colors: ["01", "a1"] },
    ] },
    { name: "DÁMSKÉ", products: [{ code: "824", colors: ["05", "01"] }] },
  ],
  facets: [
    { code: "category", options: ["t-shirts", "sweatshirts", "outlet", "empty"].map(code => ({ code, name: code })) },
    { code: "trademark", options: [{ code: "malfini", name: "MALFINI®" }, { code: "rimeck", name: "RIMECK®" }] },
    { code: "color", options: ["00", "01", "05", "a1"].map(code => ({ code, name: code })) },
  ],
};

const index = indexModels(catalog, {
  category: { "t-shirts": ["813", "824"], sweatshirts: ["F29"], outlet: ["F29"] },
  trademark: { malfini: ["813", "824"], rimeck: ["F29"] },
});
const models = result => result.groups.flatMap(group => group.products.map(p => p.code));
const options = (result, key) => result.facets.find(f => f.code === key).options.map(o => o.code);

test("MALFINI keeps all assignments, supplier codes and the brand name on the card", () => {
  assert.deepEqual(index.categories.F29, ["sweatshirts", "outlet"]);
  assert.equal(index.brands.F29, "RIMECK®");
  const result = filterCatalog(catalog, index, { category: "outlet", color: "a1", trademark: "rimeck" });
  assert.deepEqual(models(result), ["F29"]);
  assert.deepEqual(options(result, "category"), ["sweatshirts", "outlet"]);
  assert.deepEqual(options(result, "color"), ["01", "a1"]);
  assert.deepEqual(models(catalog), ["813", "F29", "824"]);
});

test("MALFINI filters only colors carried by the model and keeps alternatives in each filter", () => {
  const result = filterCatalog(catalog, index, { category: "t-shirts", color: "00" });
  assert.deepEqual(models(result), ["813"]);
  assert.deepEqual(options(result, "color"), ["00", "01", "05"]);
  assert.deepEqual(options(result, "trademark"), ["malfini"]);
  assert.deepEqual(result.groups.map(g => g.name), ["PÁNSKÉ"]);
  assert.deepEqual(options(filterCatalog(catalog, index, {}), "category"), ["t-shirts", "sweatshirts", "outlet"]);
});

test("a missing assignment uses the supplier API, while direct color matching stays usable", () => {
  const partial = { ...index, categories: { F29: ["sweatshirts"] } };
  assert.equal(filterCatalog(catalog, partial, { category: "t-shirts" }), null);
  assert.equal(filterCatalog(catalog, { ...index, brands: {} }, { trademark: "malfini" }), null);
  assert.deepEqual(models(filterCatalog(catalog, partial, { color: "05" })), ["824"]);
});

test("a valid empty selection stays empty and the chosen filters can still be cleared", () => {
  const result = filterCatalog(catalog, index, { category: "outlet", trademark: "malfini" });
  assert.deepEqual(models(result), []);
  assert.ok(options(result, "category").includes("outlet"));
  assert.ok(options(result, "trademark").includes("malfini"));
});

test("the bundled snapshot covers each model with a brand and at least one category", () => {
  const brands = Object.values(snapshot.trademark).flat();
  assert.equal(new Set(brands).size, brands.length);
  assert.deepEqual(new Set(brands), new Set(Object.values(snapshot.category).flat()));
  assert.ok(snapshot.category["t-shirts"].includes("813"));
});

test("the textile preview covers bags and caps as well as clothing, and never invents a color", async () => {
  const { displayColor, featuredTextiles, textileCategories } = await import("./textile-range.ts");
  for (const [type] of textileCategories) assert.ok(snapshot.category[type]?.length);
  const preview = featuredTextiles.slice(0, 3);
  for (const category of ["t-shirts", "bags", "caps"]) {
    assert.ok(preview.some(([code]) => snapshot.category[category].includes(code)));
  }
  assert.equal(displayColor({ code: "900", colors: ["00", "10"] }), "10");
  assert.equal(displayColor({ code: "900", colors: ["01"] }), "01");
});

test("sharing filtered results retains both the search and recipient group", async () => {
  const { catalogCodebooks, readFilters, writeFilters } = await import("./katalog-url.ts");
  const books = catalogCodebooks(catalog);
  const filters = readFilters("?hledat=Edge&komu=panske&typ=t-shirts", books);
  assert.equal(filters.group, "PÁNSKÉ");
  assert.equal(filters.query, "Edge");
  assert.deepEqual(readFilters(writeFilters(filters, books, ""), books), filters);
});
