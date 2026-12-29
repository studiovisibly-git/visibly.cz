import assert from "node:assert/strict";
import test from "node:test";
import { ostravaWindowInquiry, paneValue, storefrontFields, storefrontInquiry } from "./storefront.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const pane = { width: "120,5", height: "200", count: "2" };

test("both storefront planners reject whole invalid entries and recover after correction", () => {
  for (const inquiry of [storefrontInquiry, ostravaWindowInquiry]) {
    for (const field of ["width", "height", "count"]) {
      for (const number of ["", "0", "999.1", "1000", "123456789", "120,50001", "1e2"]) {
        assert.equal(paneValue(field, number), 0);
        const invalid = inquiry("mlecna", [pane, { ...pane, [field]: number }]);
        assert.deepEqual(invalid.invalid, [1]);
        assert.equal(invalid.area, null);
        assert.equal(params(invalid.href).has("skla"), false);
      }
    }
    const valid = inquiry("mlecna", [pane, { width: "100", height: "100", count: "1" }]);
    assert.deepEqual(valid.invalid, []);
    assert.equal(valid.area, "5,82");
    assert.equal(storefrontFields(params(valid.href)).pocet, "A 2 ks / B 1 ks");
  }
});

test("glass sizes allow one decimal within 1–999 cm, quantities must be whole", () => {
  for (const field of ["width", "height", "count"]) {
    assert.equal(paneValue(field, "1"), 1);
    assert.equal(paneValue(field, "999"), 999);
    assert.equal(paneValue(field, "998,9"), field === "count" ? 0 : 998.9);
  }
});
