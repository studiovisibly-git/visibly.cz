import test from "node:test";
import assert from "node:assert/strict";
import { qrSizes } from "./finishing-order.ts";
import { qrDimensions, qrPath } from "./qr-proof.ts";
import { finishingGuides } from "./guides-finishing.ts";
import { tiskServices } from "./services-tisk.ts";
import { temaListy, tematStranky } from "./poptavka.ts";

for (const [slug, study, ...services] of [
  ["jak-pripravit-samolepku-na-vyrez", "stickerCut", "samolepky-a-folie"],
  ["velikost-qr-kodu-pro-tisk", "qrProof", "tiskoviny", "plakaty", "samolepky-a-folie"],
]) {
  test(slug + " connects the guide, interactive example, services and inquiry", () => {
    const path = "/pruvodce/" + slug;
    const guide = finishingGuides.find(g => g.slug === slug);
    assert.deepEqual(guide.body.filter(block => block.study), [{ study }]);
    assert.equal(guide.service.href, "/tisk/" + services[0]);
    assert.equal(tematStranky(path).slug, services[0]);
    assert.equal(temaListy(path, null).href, "/kontakt?sluzba=" + services[0] + "#poptavka");
    for (const service of services) {
      assert.ok(tiskServices.find(s => s.slug === service).guides.some(link => link.href === path));
      assert.ok(guide.body.some(block => block.link?.href.startsWith("/tisk/" + service + "#")));
    }
  });
}

test("QR sizes on the sheet include a four-module margin on every side", () => {
  const sizes = new Set(Object.values(qrSizes).flat());
  assert.deepEqual([...sizes].sort((a, b) => a - b), [15, 20, 25, 30, 50, 80]);
  for (const side of sizes) {
    const { unit, margin } = qrDimensions(side);
    assert.equal(margin, 4 * unit);
    assert.ok(Math.abs(25 * unit + 2 * margin - side) < 1e-10);
  }
  assert.equal(qrDimensions(25).margin.toFixed(2), "3.03");
});

test("preview modules fit the photo and only the poster can move across a fold", () => {
  for (const [product, sizes] of Object.entries(qrSizes)) for (const side of sizes) {
    const normal = qrPath(product, side, false);
    const changed = qrPath(product, side, true);
    assert.equal(changed !== normal, product === "plakat");
    for (const d of [normal, changed]) {
      assert.doesNotMatch(d, /NaN|Infinity|-/);
      const points = Array.from(d.matchAll(/M([\d.]+) ([\d.]+)H([\d.]+)V([\d.]+)/g));
      assert.equal(new Set(points.map(m => m[2])).size, 25);
      for (const [, left, top, right, bottom] of points) {
        assert.ok(+left < +right && +right < 1000 && +top < +bottom && +bottom < 1000);
      }
    }
  }
});
