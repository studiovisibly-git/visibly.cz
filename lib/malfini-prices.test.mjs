import assert from "node:assert/strict";
import test from "node:test";
import { getPrices, lowestPrice } from "./malfini.ts";

const small = { size: "S", value: 87.28, valueWithVat: 105.61, availability: 5 };
const large = { size: "3XL", value: 118.34, valueWithVat: 143.19, availability: 2 };

test("card quotes an available size and keeps gross and net from the same row", () => {
  const soldOut = { ...small, availability: 0 };
  assert.deepEqual(lowestPrice([large, small]), small);
  assert.deepEqual(lowestPrice([soldOut, large]), large);
  assert.deepEqual(lowestPrice([soldOut]), soldOut);
  assert.equal(lowestPrice([]), null);
  assert.equal(lowestPrice(null), null);
});

test("supplier price is for the chosen colour and a single piece, not bulk orders", async (t) => {
  const discount = { limit: 50, value: 50, valueWithVat: 60.5 };
  const request = t.mock.method(globalThis, "fetch", async () => Response.json([
    { size: { cs: "S" }, availability: 5, prices: [discount, { limit: 1, value: 87.28, valueWithVat: 105.61 }] },
    { size: { cs: "M" }, availability: 1, prices: [discount] },
    { size: { cs: "L" }, availability: 1, prices: [{ limit: 1, value: 0, valueWithVat: 0 }] },
    { size: { cs: "XL" }, availability: 1, prices: [{ limit: 1, value: 20 }] },
  ]));
  assert.deepEqual(await getPrices("F29", "A1"), [small]);
  assert.equal(request.mock.callCount(), 1);
  assert.equal(request.mock.calls[0].arguments[0], "https://onlinecatalog.malfini.com/api/v2/visibly.cz/product/f29/price/CZK?colorCode=a1");
});

test("pricing outages never manufacture a zero price", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 503 }));
  assert.equal(await getPrices("129", "00"), null);
});
