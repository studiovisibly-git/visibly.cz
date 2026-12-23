import assert from "node:assert/strict";
import test from "node:test";
import { getProductDetail, productGallery, productImage } from "./malfini.ts";

const black = { views: ["c", "a", "e", "d", "b"] };
const almond = { views: ["c", "a", "e", "b"] };

test("Basic 129 never borrows the black D preview while almond is loading", () => {
  const details = new Map([["01", black]]);
  assert.deepEqual(productGallery(details, "01", "d"), { view: "d", views: black.views });
  assert.deepEqual(productGallery(details, "21", "d"), { view: "c", views: [] });
  details.set("21", almond);
  assert.deepEqual(productGallery(details, "21", "d"), { view: "c", views: almond.views });
  assert.deepEqual(productGallery(details, "01"), { view: "c", views: black.views });
});

test("late responses from another colour never replace the current gallery", () => {
  const details = new Map([["21", almond]]);
  details.set("01", black);
  assert.deepEqual(productGallery(details, "21", "b"), { view: "b", views: almond.views });
  assert.deepEqual(productGallery(details, "02"), { view: "c", views: [] });
});

test("a missing photo falls back to another listed view, then to a message", () => {
  const details = new Map([["36", { views: ["a", "b", "C"] }]]);
  assert.equal(productGallery(details, "36").view, "a");
  assert.deepEqual(productGallery(details, "36", "b", ["b"]), { view: "a", views: ["a", "C"] });
  assert.deepEqual(productGallery(details, "36", "a", ["a", "b", "C"]), { view: undefined, views: [] });
  assert.equal(productGallery(details, "21", undefined, ["c"]).view, undefined);
});

test("keep supplier filenames and order, ignoring duplicate and empty views", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({
    views: ["C", "A", "view_d", "B", null, "", "C", "A", "view_d", "B"],
  }));
  const detail = await getProductDetail("305", "01");
  assert.deepEqual(detail.views, ["C", "A", "view_d", "B"]);
  assert.match(productImage("305", "01", detail.views[2], 120), /305_01_view_d~w120\.jpg$/);
});
