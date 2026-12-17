import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { polepyServices } from "./services-polepy.ts";
import { reklamaServices } from "./services-reklama.ts";
import { studioServices } from "./services-studio.ts";
import { tiskServices } from "./services-tisk.ts";
import {
  POPTAVKA_FIELD_LIMITS, TEXTILE_FIELD_LIMITS, TEXTILE_DESCRIPTION_LIMIT,
  normalizeTextileProduct, textileInquiryDescription, tematStranky, temaListy, poptavkaUrl,
} from "./poptavka.ts";

test("textile submission keeps a long selected model and color independently of the source field", () => {
  const product = normalizeTextileProduct(`Polokošile ${"dlouhý název ".repeat(22)}, kód 259, barva námořní modrá (02)`);
  assert.ok(product.length > POPTAVKA_FIELD_LIMITS.source);
  const description = textileInquiryDescription({ produkt: product, umisteni: "Levá hruď", velikosti: "M 4×, L 4×", popis: "Stříbrné logo pro obsluhu." });
  assert.ok(description.includes(product));
  assert.ok(description.includes("námořní modrá (02)"));
  assert.ok(description.includes("Umístění potisku: Levá hruď"));
  assert.ok(description.includes("Velikosti a počty: M 4×, L 4×"));
});

test("every textile field at its UI limit fits the backend without cutting data", () => {
  const fields = {
    produkt: "p".repeat(TEXTILE_FIELD_LIMITS.produkt),
    umisteni: "u".repeat(TEXTILE_FIELD_LIMITS.umisteni),
    velikosti: "v".repeat(TEXTILE_FIELD_LIMITS.velikosti),
    popis: "z".repeat(TEXTILE_DESCRIPTION_LIMIT),
  };
  const description = textileInquiryDescription(fields);
  assert.equal(description.length, POPTAVKA_FIELD_LIMITS.popis);
  for (const value of Object.values(fields)) assert.ok(description.includes(value));
});

test("an inquiry without a chosen model does not invent model or size values", () => {
  assert.equal(textileInquiryDescription({ popis: "  Trička pro tým.  ", umisteni: "", velikosti: "" }), "Zadání:\nTrička pro tým.");
  assert.equal(normalizeTextileProduct("  Grand\n 259 \t modrá (02) "), "Grand 259 modrá (02)");
});

test("header and sticky CTAs keep textile context on catalog and color addresses", () => {
  for (const path of ["/reklama/reklamni-textil", "/reklama/reklamni-textil/katalog-malfini", "/reklama/reklamni-textil/katalog-malfini/259/02"]) {
    assert.deepEqual(tematStranky(path), { label: "Nacenit textil s potiskem", slug: "reklamni-textil" });
  }
  assert.deepEqual(tematStranky("/polepy/polepy-aut"), { label: "Poptat polep auta", slug: "polepy-aut" });
});

test("the floating bar and portfolio filter agree on every service and its photo", () => {
  for (const { hub, slug } of [...tiskServices, ...polepyServices, ...reklamaServices, ...studioServices]) {
    const path = hub ? `/${hub}/${slug}` : `/${slug}`;
    const topic = temaListy(path, null);
    assert.equal(topic.href, poptavkaUrl(slug), path);
    assert.ok(existsSync(new URL(`../public${topic.photo}`, import.meta.url)), topic.photo);
    assert.deepEqual(temaListy("/realizace", topic.href), topic);
  }
});

test("the floating bar keeps the model and color only in the catalog", () => {
  const choice = "/kontakt?sluzba=reklamni-textil&produkt=Grand+259+%2802%29#poptavka";
  assert.equal(temaListy("/reklama/reklamni-textil/katalog-malfini/259/02", choice).href, choice);
  assert.equal(temaListy("/kontakt", choice).href, "#poptavka");
  assert.equal(temaListy("/technologie/rezaci-ploter", choice).href, poptavkaUrl("rezana-grafika"));
  assert.equal(temaListy("/realizace/bbq-art", choice).href, poptavkaUrl());
});

test("size study accepts Czech units and limits dimension links to large format", async () => {
  const { printSize } = await import("./print-size.ts");
  for (const bad of [null, "", "-12", "0", "1.11", "1e2", "400cm"]) {
    assert.equal(printSize(bad, "20"), null);
    assert.equal(printSize("20", bad), null);
  }
  assert.equal(printSize("400", "200").area, "8");
  assert.equal(printSize("320", "400").short, 320);
  const study = printSize("365,5", "430");
  assert.equal(study.size, "365,5 × 430 cm");
  assert.deepEqual(study, printSize("365.5", "430"));
  assert.equal(study.area, "15,72");
  assert.equal(temaListy("/tisk/velkoformatovy-tisk", study.href).href, study.href);
  assert.equal(temaListy("/tisk/plakaty", study.href).href, poptavkaUrl("plakaty"));
});
