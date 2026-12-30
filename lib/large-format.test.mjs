import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import { stickerFromQuery } from "./sticker-order.ts";
import { temaListy } from "./poptavka.ts";

const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith("./") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { largeFormat, largeFormatFields } = await import("./large-format.ts");
const { readBannerConfig } = await import("./banner-order.ts");
resolver.deregister();
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const parse = order => largeFormatFields(params(order.href));

test("rotate before splitting, preserve roll boundary and minimum panels per copy", () => {
  for (const [width, height, panels, edge] of [[420, 230, 1, false], [320, 400, 1, true], [321, 410, 2, false], [900, 720, 3, false], [641, 640, 2, true]]) {
    const order = largeFormat(String(width), String(height), "5", "plna");
    assert.equal(order.panels, panels);
    assert.equal(order.atLimit, edge);
    assert.ok((order.vertical ? width : height) / panels <= 320);
  }
  assert.equal(largeFormat("512", "400", "3", "plna").vertical, true);
  assert.equal(largeFormat("990", "400", "3", "plna").vertical, false);
});

test("roll quantities, exact area before rounding and the main inquiry", () => {
  const order = largeFormat("400", "200", "2", "sitovina");
  assert.equal(order.total, "16");
  assert.equal(largeFormat("0,1", "10", "300", "papir").total, "0,03");
  assert.equal(temaListy("/tisk/velkoformatovy-tisk", order.href).href, order.href);
  assert.deepEqual(parse(order), { rozmer: "400 × 200 cm", pocet: "2", description: "Velkoformátový tisk – Síťovina.\n" });
  const banner = readBannerConfig(params(order.product.href));
  assert.deepEqual([banner.width, banner.height, banner.quantity, banner.material], ["400", "200", "2", "sitovina"]);
  assert.equal(largeFormatFields(params("?sluzba=velkoformatovy-tisk&sirka=100&vyska=90")).pocet, "");
});

test("UV roll preview keeps the mesh and the job size through all inquiry buttons", () => {
  const page = "/technologie/rolovy-uv-tisk";
  const mesh = largeFormat("900", "720", "1", "sitovina");
  assert.deepEqual([mesh.total, mesh.panels, mesh.vertical], ["64,8", 3, true]);
  assert.equal(temaListy(page, mesh.href).href, mesh.href);
  assert.equal(temaListy(page, null).href, "/kontakt?sluzba=velkoformatovy-tisk#poptavka");
  const config = readBannerConfig(params(mesh.product.href));
  assert.deepEqual([config.width, config.height, config.quantity, config.place, config.material],
    ["900", "720", "1", "leseni", "sitovina"]);
  assert.deepEqual(parse(mesh), { rozmer: "900 × 720 cm", pocet: "1", description: "Velkoformátový tisk – Síťovina.\n" });
});

test("send mm to the paper or film planner and keep direct pricing beyond their limits", () => {
  const film = largeFormat("128,7", "80.2", "25", "folie");
  assert.deepEqual(stickerFromQuery(params(film.product.href)), { width: "1287", height: "802", pieces: "25", designs: "1" });
  assert.equal(largeFormat("42", "59,4", "200", "papir").product.href, "/tisk/plakaty?sirka=420&vyska=594&pocet=200#formaty");
  for (const [material,width,n] of [["folie","1000","3"],["papir","10000","2"],["plna","150","10000"]]) {
    const order = largeFormat(width, "80", n, material);
    assert.equal(order.product, null);
    assert.equal(parse(order).pocet, n);
  }
});

test("do not import ambiguous or corrupted orders", () => {
  const base = largeFormat("42","59.4","200","papir");
  for (const key of ["pocet","material","sirka","vyska","sluzba","produkt","realizace","tiskovina","motivy"]) {
    const query = params(base.href);
    query.append(key,"1");
    assert.equal(largeFormatFields(query),null);
  }
  for (const quantity of ["","0","2,1","1e3","1111111"]) assert.equal(largeFormat("40","200",quantity,"folie"),null);
  for (const key of ["pocet","material","sirka","vyska"]) {
    const query = params(base.href);
    query.delete(key);
    assert.equal(largeFormatFields(query),null);
  }
  assert.equal(largeFormat("40","20","2","constructor"),null);
});

test("a 4 × 2 m design fits the model Agfa roll, but requires two panels on the Epson", () => {
  for (const material of ["plna", "sitovina", "folie", "papir"]) {
    const wide = material === "plna" || material === "sitovina";
    for (const [w, h] of [["400", "200"], ["200", "400"]]) {
      const result = largeFormat(w, h, "3", material);
      assert.equal(result.roll.machine, wide ? "Agfa" : "Epson");
      assert.equal(result.roll.widthMm, wide ? 3200 : 1626);
      assert.equal(result.panels, wide ? 1 : 2);
      assert.equal(result.vertical, w === "200");
      assert.equal(result.total, "24");
      assert.equal(parse(result).rozmer, w + " × " + h + " cm");
      assert.doesNotMatch(parse(result).description, /Epson|Agfa|díl/);
    }
  }
});

test("roll edges use integer millimetres and distinguish exact multiples", () => {
  for (const material of ["folie", "papir"]) {
    for (const [height, n, edge] of [["161,9", 1, false], ["162", 1, true], ["162,1", 2, false],
      ["162.6", 2, false], ["162,7", 2, false], ["324", 2, true], ["325,2", 3, false],
      ["486", 3, true], ["487,8", 4, false], ["487.9", 4, false]]) {
      const result = largeFormat("900", height, "1", material);
      assert.equal(result.panels, n);
      assert.equal(result.atLimit, edge);
    }
    const proof = largeFormat("900", "720", "1", material);
    assert.equal(proof.panels, 5);
    assert.equal(proof.total, "64,8");
  }
  assert.equal(largeFormat("99999,9", "2", "999999", "folie").count, 999999);
  assert.equal(largeFormat("99999,99", "2", "1", "folie"), null);
  assert.equal(largeFormat("400", "200", "1000000", "plna"), null);
});
