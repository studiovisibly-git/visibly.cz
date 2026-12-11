import assert from "node:assert/strict";
import test from "node:test";
import {
  POPTAVKA_FIELD_LIMITS, TEXTILE_FIELD_LIMITS, TEXTILE_DESCRIPTION_LIMIT,
  normalizeTextileProduct, textileInquiryDescription, tematStranky,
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
