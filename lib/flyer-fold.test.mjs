import test from "node:test";
import assert from "node:assert/strict";
import { angles, interpolate, panels, projectSheet } from "./flyer-fold.ts";

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} vs ${b}`);

test("the full sheet keeps both its width and the order of the panels", () => {
  for (const fold of ["bez", "pul", "z", "c"]) {
    const flat = projectSheet(fold, angles(fold, "flat", false), 297 / 210);
    near(flat.reduce((sum, p) => sum + p.size, 0), 1);
    let edge = -.5;
    for (const p of flat.sort((a,b) => a.x - b.x)) {
      near(p.x - p.size / 2, edge);
      assert.equal(p.back, false);
      edge += p.size;
    }
    near(edge, .5);
  }
  near(panels("z").width * 297, 99);
  near(panels("c").width * 297, 100);
});

test("folded covers face the viewer, with distinct back panels for a roll and a zigzag", () => {
  for (const fold of ["pul", "z", "c"]) {
    const closed = projectSheet(fold, angles(fold, "closed", false), 297 / 210);
    const reverse = projectSheet(fold, angles(fold, "closed", true), 297 / 210);
    assert.equal(closed.at(-1).id, "left");
    assert.equal(closed.at(-1).back, true);
    assert.equal(reverse.at(-1).id, fold === "z" ? "right" : "center");
    for (const panel of [...closed, ...reverse]) assert.ok(Math.abs(panel.x) < .02);
  }
});

test("the C flap folds first, the cover opens first and all faces stay readable", () => {
  const open = angles("c","flat",false), closed = angles("c","closed",false);
  assert.equal(interpolate(open, closed, 280, true).left, 0);
  assert.equal(interpolate(closed, open, 280, true).right, -180);
  for (const fold of ["pul", "z", "c"]) {
    const from = angles(fold, "bent", false), to = angles(fold, "closed", true);
    for (let ms = 0; ms <= 1100; ms += 20) {
      const current = interpolate(from, to, ms, fold === "c");
      for (const panel of projectSheet(fold, current, 1.4)) {
        assert.ok(panel.a >= 0 && panel.d > 0);
        assert.ok(Number.isFinite(panel.x + panel.y + panel.z));
      }
    }
  }
});
