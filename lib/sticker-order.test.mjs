import assert from "node:assert/strict";
import test from "node:test";
import { maxStickerBreakdown, stickerFields, stickerFromQuery, stickerOrder } from "./sticker-order.ts";
import { finishingBrief, finishingHref, readFinishing } from "./finishing-order.ts";
import { POPTAVKA_FIELD_LIMITS, temaListy } from "./poptavka.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;

test("three different print runs reach the inquiry in the original order", () => {
  const order = stickerOrder("kruh", "40", null, ["100", "50", "25"], "3");
  assert.equal(order.total, 175);
  assert.equal(temaListy("/tisk/samolepky-a-folie", order.href).href, order.href);
  const query = params(order.href);
  assert.equal(query.get("naklady"), "100,50,25");
  assert.equal(query.has("pocet"), false);
  assert.deepEqual(stickerFields(query), {
    rozmer: "Kruh, Ø 40 mm", pocet: "175 ks (3 motivy)",
    description: "Motiv 1 – 100 ks\nMotiv 2 – 50 ks\nMotiv 3 – 25 ks\n",
  });
});

test("a shared count still uses the original URL and supports 999 designs", () => {
  assert.deepEqual(stickerOrder("obdelnik", "50", "35", ["050", "50"], "2"),
    stickerOrder("obdelnik", "50", "35", "50", "2"));
  const shared = stickerOrder("obrys", "19", "20", "15", "999");
  assert.equal(shared.total, 14985);
  assert.equal(stickerFields(params(shared.href)).description, undefined);
});

test("mixed quantities preserve contour and QR choices from the guides", () => {
  for (const [shape, key] of [["obrys", "vyrez=lem"], ["obdelnik", "qr=25"]]) {
    const choice = readFinishing(new URLSearchParams(key), "etiketa");
    const order = stickerOrder(shape, "40,5", "30", ["12", "51"], "2");
    const query = params(finishingHref(order, choice, shape));
    assert.equal(finishingBrief(query), choice.description + "\n");
    const fields = stickerFields(query);
    assert.equal(fields.pocet, "63 ks (2 motivy)");
    assert.match(fields.rozmer, /40,5 × 30 mm/);
    assert.match(fields.description, /Motiv 2 – 51 ks/);
  }
});

test("unrelated, ambiguous or incomplete orders never yield a partial inquiry", () => {
  const href = stickerOrder("obrys", "80", "60", ["12", "51"], "2").href;
  for (const list of ["", "120", "12,51,3", "12,0", "12,", "1.5,2", "-1,1", "3,1000000", " ,2", "1,2e3", "1,abc"]) {
    const query = params(href);
    query.set("naklady", list);
    assert.equal(stickerFields(query), null);
  }
  for (const key of ["sirka", "vyska", "tvar", "motivy", "sluzba", "naklady"]) {
    const query = params(href);
    query.append(key, query.get(key));
    assert.equal(stickerFields(query), null);
    query.delete(key);
    assert.equal(stickerFields(query), null);
  }
  for (const key of ["pocet", "produkt", "vyber", "realizace", "tiskovina", "sluzba"]) {
    const query = params(href);
    query.set(key, "2");
    assert.equal(stickerFields(query), null);
  }
});

test("largest breakdown leaves room in all inquiry fields", () => {
  const list = Array.from({ length: maxStickerBreakdown }, (_, i) => String(999999 - i));
  const order = stickerOrder("obdelnik", "9999,9", "9999,9", list, String(list.length));
  const fields = stickerFields(params(order.href));
  assert.equal(fields.description.trim().split("\n").length, list.length);
  assert.ok(fields.description.length < POPTAVKA_FIELD_LIMITS.popis - 1000);
  assert.ok(fields.rozmer.length < POPTAVKA_FIELD_LIMITS.rozmer);
  assert.ok(fields.pocet.length < POPTAVKA_FIELD_LIMITS.pocet);
  list.push("1");
  assert.equal(stickerOrder("kruh", "15", null, list, String(list.length)), null);
});

test("large-format calculator supplies one rectangular design in millimetres", () => {
  const search = "sirka=1000&vyska=800&pocet=2";
  const read = query => stickerFromQuery(new URLSearchParams(query));
  const info = read(search);
  assert.deepEqual(info, { width: "1000", height: "800", pieces: "2", designs: "1" });
  const order = stickerOrder("obdelnik", info.width, info.height, info.pieces, info.designs);
  assert.deepEqual(stickerFields(params(order.href)), { rozmer: "Obdélník, 1000 × 800 mm", pocet: "2 ks (1 motiv)" });
  assert.equal(read("sirka=1.5&vyska=42&pocet=5").width, "1,5");
  for (const suffix of ["&pocet=3", "&vyska=22", "&etiketa=55x72", "&vyrez=lem", "&qr=30", "&motivy=3", "&tvar=kruh"]) {
    assert.equal(read(search + suffix), null);
  }
  for (const query of ["sirka=800&vyska=100", "sirka=800&pocet=2", "sirka=10000&vyska=42&pocet=1", "sirka=50&vyska=50&pocet=0"]) {
    assert.equal(read(query), null);
  }
});
