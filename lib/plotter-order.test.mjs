import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import { temaListy } from "./poptavka.ts";
import { withRegion } from "./region-order.ts";

const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith("./") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { plotterHref, plotterInquiry, readPlotter, plotterSamples } = await import("./plotter-order.ts");
resolver.deregister();

for (const mode of ["obrys", "napis"]) {
  test("Řezací plotr přenáší desetinné rozměry a počet kusů jen do vybraného výrobku – " + mode, () => {
    const order = { ...plotterSamples[mode], width: "72,5", count: "125" };
    const url = new URL(plotterHref(mode, order), "https://www.visibly.cz");
    assert.equal(url.pathname + url.hash, mode === "obrys" ? "/tisk/samolepky-a-folie#serie" : "/polepy/rezana-grafika#cena");
    url.searchParams.set("misto", "ostrava");
    assert.deepEqual(readPlotter(url.searchParams, mode), order);
    assert.equal(readPlotter(url.searchParams, mode === "obrys" ? "napis" : "obrys"), null);
    url.searchParams.append("sirka", "10");
    assert.equal(readPlotter(url.searchParams, mode), null);
  });
  test("Řezací plotr neposílá neúplné a neplatné zadání – " + mode, () => {
    for (const invalid of [{ width: "0" }, { height: "" }, { width: "24.33" }, { count: "1.5" }, { count: "1000000" }]) {
      assert.equal(plotterHref(mode, { ...plotterSamples[mode], ...invalid }), null);
    }
    const query = new URLSearchParams({ plotr: mode, sirka: "80", pocet: "5" });
    assert.equal(readPlotter(query, mode), null);
    query.set("vyska", "20");
    query.set("vyrez", "kruh");
    assert.equal(readPlotter(query, mode), null);
  });
}

test("Aktivní zakázka na plotru určí produkt také pro hlavičku a plovoucí tlačítko", () => {
  const page = "/technologie/rezaci-ploter";
  for (const [mode, slug] of [["obrys", "samolepky-a-folie"], ["napis", "rezana-grafika"]]) {
    const order = { ...plotterSamples[mode], width: "72,5", count: "56" };
    const contact = plotterInquiry(mode, order);
    const topic = temaListy(page, contact);
    assert.equal(topic.slug, slug);
    assert.equal(topic.href, contact);
    const query = new URL(withRegion(contact, "Opava"), "https://www.visibly.cz").searchParams;
    assert.equal(query.get("sirka"), "72.5");
    assert.equal(query.get("pocet"), "56");
    assert.equal(query.get("lokalita"), "Opava");
    assert.equal(query.get("sluzba"), slug);
    assert.equal(temaListy(page, plotterInquiry(mode, { ...order, count: "0" })).href, "#moznosti");
  }
});
