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
