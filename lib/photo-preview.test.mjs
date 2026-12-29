import assert from "node:assert/strict";
import test from "node:test";
import { photoCrop, onWall } from "./photo-preview.ts";

test("Resolution matches all three published examples in the photo guide", () => {
  for (const [w, h, ppi] of [[40, 30, 254], [80, 60, 127], [120, 90, 85]]) {
    assert.deepEqual(photoCrop(4000, 3000, w, h, 100), { w: 1, h: 1, pixelsX: 4000, pixelsY: 3000, ppi });
  }
});
test("A square trims the longer edge. Enlarging reduces both dimensions", () => {
  assert.deepEqual(photoCrop(4000,3000,60,60,100), {w:.75, h:1, pixelsX:3000, pixelsY:3000, ppi:127});
  assert.deepEqual(photoCrop(3000,4000,60,60,200), {w:.5, h:.375, pixelsX:1500, pixelsY:1500, ppi:64});
});
test("Tall originals preserve proportion across crop formats and positions", () => {
  for (const zoom of [100, 145, 250]) for (const width of [10, 40, 123, 200]) {
    const {w,h}=photoCrop(1410,4000,width,86,zoom);
    assert.ok(w > 0 && w <= 1 && h > 0 && h <= 1);
    assert.ok(Math.abs((1410*w)/(4000*h) - width/86) < 1e-8);
  }
});
test("Room capacity limits the displayed copies without scaling the physical print", () => {
  assert.equal(onWall("hotel", 100,100,10).copies,3);
  assert.equal(onWall("obyvak", 100,100,10).copies,1);
  assert.equal(onWall("loznice", 100,100,10).copies,2);
  assert.equal(onWall("loznice", 100,100,1).copies,1);
  assert.equal(onWall("loznice", 100,100,1).width,onWall("loznice",100,100,5).width);
  assert.equal(onWall("obyvak", 80,120,1).fits,false);
  assert.equal(onWall("loznice", 80,120,1).fits,true);
});
