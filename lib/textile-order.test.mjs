import assert from "node:assert/strict";
import test from "node:test";
import { selectedModels, invalidTextileQuantity } from "../components/textile-order.ts";
import { POPTAVKA_FIELD_LIMITS, textileInquiryDescription } from "./poptavka.ts";

const edge = { code: "813", name: "Tričko pánské Edge", colorName: "bílá", color: "00", quantity: "", sizes: "" };

test("the textile selection keeps variant codes together with the right optional sizes and counts", () => {
  assert.equal(selectedModels([]), "");
  const result = selectedModels([edge, { ...edge, color: "01", colorName: "černá", quantity: "5", sizes: "M 3×, L 2×" }]);
  assert.equal(result, "Tričko pánské Edge, kód 813, barva bílá (00)\nTričko pánské Edge, kód 813, barva černá (01), 5 ks, velikosti M 3×, L 2×");
});

test("twelve variants survive the inquiry description beyond the single-model URL limit", () => {
  const produkt = selectedModels(Array.from({ length: 12 }, (_, i) => ({
    ...edge, color: String(i).padStart(2, "0"), quantity: "99999", sizes: "S".repeat(120),
  })));
  const popis = textileInquiryDescription({ produkt, umisteni: "na záda", velikosti: "", popis: "Logo týmu." });
  assert.ok(produkt.length > 600);
  assert.ok(popis.includes(produkt));
  assert.equal(popis.split("kód 813").length, 13);
  assert.ok(popis.length < POPTAVKA_FIELD_LIMITS.popis);
});

test("textile quantity is optional and a pasted sixth digit is an error", () => {
  for (const value of ["", "1", "99999"]) assert.equal(invalidTextileQuantity(value), false);
  for (const value of ["0", "-1", "100000", "12345,6", "12 3"]) assert.equal(invalidTextileQuantity(value), true);
});
