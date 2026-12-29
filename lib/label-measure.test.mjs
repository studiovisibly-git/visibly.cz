import assert from "node:assert/strict";
import test from "node:test";
import { labelFromQuery, labelMeasure } from "./label-measure.ts";
import { stickerFields, stickerOrder } from "./sticker-order.ts";

const example = { basis: "obvod", around: "220", gap: "4", height: "55" };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;

test("subtract the chosen label gap from the circumference, keeping decimal tenths exact", () => {
  assert.deepEqual(labelMeasure(example), {
    width: 216, height: 55, circumference: 220, href: "/tisk/samolepky-a-folie?etiketa=216x55#serie",
  });
  assert.equal(labelMeasure({ ...example, around: "220,2", gap: "4.1" }).width, 216.1);
  assert.equal(labelMeasure({ ...example, gap: "0" }).width, 220);
  assert.equal(labelMeasure({ ...example, gap: "219.9" }).width, .1);
});

test("diameter conversion never narrows the gap and dimensions reach the inquiry", () => {
  const result = labelMeasure({ ...example, basis: "prumer", around: "70", height: "51,5" });
  assert.equal(result.width, 215.9);
  const { width, height } = labelFromQuery(params(result.href));
  assert.deepEqual([width, height], ["215,9", "51,5"]);
  const order = stickerOrder("obdelnik", width, height, "100", "3");
  assert.deepEqual(stickerFields(params(order.href)), { rozmer: "Obdélník, 215,9 × 51,5 mm", pocet: "300 ks (3 motivy po 100 ks)" });
});

test("invalid inputs, an oversized gap or an unsupported width yield no order", () => {
  for (const key of ["around", "height", "gap"]) {
    for (const bad of ["", " ", "10 ", "-1", "4.", "1.23", "1e2", "10000", "0x2", "5 mm", "3+2"]) {
      const result = labelMeasure({ ...example, [key]: bad });
      assert.equal(result.field, key);
      assert.equal(result.href, undefined);
    }
  }
  assert.equal(labelMeasure({ ...example, height: "0" }).field, "height");
  assert.equal(labelMeasure({ ...example, around: "0" }).field, "around");
  assert.equal(labelMeasure({ ...example, gap: "220" }).field, "gap");
  assert.equal(labelMeasure({ ...example, gap: "221" }).field, "gap");
  assert.equal(labelMeasure({ ...example, basis: "prumer", around: "5000" }).field, "around");
});

test("only one complete and valid pair of dimensions is used", () => {
  for (const value of ["", "10", "0x1", "2x", "20x0", "-2x1", "1x2x3", "2x1.02", "10000x1", "2x3&etiketa=2x3"]) {
    assert.equal(labelFromQuery(new URLSearchParams("etiketa=" + value)), null);
  }
  assert.equal(labelFromQuery(new URLSearchParams("tvar=kruh&sirka=52")), null);
});
