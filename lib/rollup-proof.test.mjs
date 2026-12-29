import assert from "node:assert/strict";
import test from "node:test";
import { rollupExample, rollupProof } from "./rollup-proof.ts";

test("the 85 × 200 cm example hides half of the 10 cm ticket strip", () => {
  assert.deepEqual(rollupProof("150", 100), { length: 2150, top: 1950, gap: -50, hidden: 50 });
});

test("the extra strip belongs to the file while the opening stays fixed", () => {
  for (const extra of [0, 1, 100, 145, 300]) {
    for (const offset of [0, 50, extra, extra + 1, 500]) {
      const result = rollupProof(String(extra), offset);
      assert.equal(result.length, 2000 + extra);
      assert.equal(result.top + rollupExample.strip + offset, result.length);
      assert.equal(result.gap, offset - extra);
      assert.equal(result.hidden, Math.min(Math.max(0, result.top + 100 - 2000), 100));
    }
  }
});

test("empty, malformed and unsupported dimensions cannot produce a preview", () => {
  for (const value of ["", "  ", "-1", "3e2", "100 mm", "5,5", "0.5", "301", "1000"]) assert.equal(rollupProof(value, 50), null);
  for (const offset of [-1, 1.5, 501, NaN, Infinity]) assert.equal(rollupProof("100", offset), null);
});
