import assert from "node:assert/strict";
import test from "node:test";
import { posterFields, posterFormats, posterOrder } from "./poster-order.ts";
import { guideFormats, photoPixels, posterFormatHref, posterResolution, readPosterFormat } from "./poster-resolution.ts";

const url = href => new URL(href, "https://www.visibly.cz");

test("the guide calculates effective PPI after filling each sheet without stretching", () => {
  const portrait = guideFormats.map(name => posterResolution(3000, 4000, posterFormats[name], false));
  assert.deepEqual(portrait.map(p => Math.round(p.ppi)), [242, 171, 121, 85]);
  const a2 = portrait[1];
  assert.equal(a2.cropWidth, 2828);
  assert.equal(a2.cropHeight, 4000);
  assert.ok(a2.widthRatio < 1 && a2.heightRatio === 1);
  const wide = posterResolution(3000, 4000, posterFormats.A2, true);
  assert.equal(wide.w, 594);
  assert.equal(wide.h, 420);
  assert.equal(Math.round(wide.ppi), 128);
  assert.equal(wide.cropHeight, 2121);
  assert.ok(wide.heightRatio < 1 && wide.widthRatio === 1);
  assert.equal(posterResolution(4000, 3000, posterFormats.A2, true).ppi, a2.ppi);
  const exact = posterResolution(2970, 4200, posterFormats.A3, false);
  assert.equal(exact.widthRatio, 1);
  assert.equal(exact.heightRatio, 1);
  assert.equal(exact.ppi, 254);
});

test("photo pixels accept grouped whole numbers, reject incomplete and invalid dimensions", () => {
  for (const n of ["3000", "3 000", "3 000", "3 000"]) assert.equal(photoPixels(n), 3000);
  for (const n of ["", "0", "000", "-12", "2e3", "2.5", "2,5", "1 00", "1000000", "500 px"]) {
    assert.equal(photoPixels(n), 0);
    assert.equal(posterResolution(photoPixels(n), 3000, posterFormats.A3, false), null);
    assert.equal(posterResolution(3000, photoPixels(n), posterFormats.A3, true), null);
  }
});

test("guide selections preserve orientation and size through the editable poster order", () => {
  for (const format of guideFormats) for (const landscape of [false, true]) {
    const link = url(posterFormatHref(format, landscape));
    assert.equal(link.pathname, "/tisk/plakaty");
    assert.equal(link.hash, "#formaty");
    assert.deepEqual([...link.searchParams.keys()], ["format", "orientace"]);
    const selection = readPosterFormat(link.searchParams);
    assert.deepEqual(selection, { format, landscape });
    const [a, b] = posterFormats[selection.format];
    const [width, height] = selection.landscape ? [b, a] : [a, b];
    const result = posterResolution(3000, 4000, posterFormats[format], landscape);
    const order = posterOrder(String(width), String(height), "25");
    assert.equal(posterFields(url(order.href).searchParams).rozmer, `${format} (${result.w} × ${result.h} mm)`);
  }
});

test("unknown, incomplete and ambiguous guide parameters leave the default poster untouched", () => {
  for (const qs of ["", "format=A1", "orientace=sirka", "format=B2&orientace=vyska", "format=constructor&orientace=sirka",
    "format=A1&orientace=", "format=A1&orientace=neco", "format=A2&format=A2&orientace=sirka",
    "format=A0&orientace=sirka&orientace=vyska"]) {
    assert.equal(readPosterFormat(new URLSearchParams(qs)), null);
  }
});
