import test from "node:test";
import assert from "node:assert/strict";
import { OBLASTI } from "../lib/poptavka.ts";
import { period, report } from "./mereni-poptavek.mjs";

const lead = (id, fields = {}) => ({
  reference: "V-" + id,
  submission: {
    oblast: OBLASTI.tisk, source: "UV tisk na desky", popis: "Citlivý text",
    rozmer: "120,5 × 80 cm", pocet: "2", email: "private@example.test", ...fields,
  },
});
const order = { reference: "V-1234", itemId: "a", confirmed: true, orderedM2: 1.25 };

test("Opakovaný export i změna stavu e-mailu se počítají jen jednou. Plochu objednávky určuje výroba.", () => {
  const item = lead(1234);
  const pages = [{ items: [item], nextCursor: "abc" }, { items: [{ ...item, officeEmail: "sent" }], nextCursor: null }];
  const output = report(pages, [
    order, order, { ...order, itemId: "b", orderedM2: 0.125 },
    { ...order, itemId: "c", confirmed: false }, { ...order, reference: "V-1235" },
  ]);
  assert.equal(output.inquiries, 1);
  assert.equal(output.morePages, false);
  assert.equal(output.unmatchedReferences, 1);
  const [row] = output.rows;
  assert.equal(row.slug, "uv-tisk-na-desky");
  assert.equal(row.requestedM2, 1.928);
  assert.equal(row.matched, 1);
  assert.equal(row.orderedM2, 1.375);
  assert.doesNotMatch(JSON.stringify(output), /private|Citlivý|V-1234/);
});

test("Rozpis bannerů zahrne i malé položky před zaokrouhlením a ignoruje poznámku", () => {
  const banner = {
    source: "Bannery a plachty", rozmer: "2 položky · 4 m² celkem", pocet: "3",
    popis: "Reklamní plachty celkem · 3 ks · 4 m²\n\n1. Jih · 2 ks · 200 × 100 cm\nNa plot · plná plachta\n\n2. 1 ks · 1 × 1 cm\nNa fasádu · síťovina\n\nPoznámka\nDalších 20 m²?",
  };
  const page = { items: [lead(1234, banner), lead(1235, { ...banner, pocet: "10" })], nextCursor: "abc" };
  const result = report(page);
  assert.equal(result.morePages, true);
  assert.equal(result.rows[0].requestedM2, 4.0001);
  assert.equal(result.rows[0].measured, 1);
  assert.equal(result.rows[0].orderedM2, null);
});

test("Jen jednoznačné rozměry tiskovin, včetně formátu v milimetrech", () => {
  const poster = { source: "Plakáty", rozmer: "A2 (420 × 594 mm)", pocet: "200" };
  const { rows } = report({ items: [
    lead(1234, poster), lead(1235, { ...poster, pocet: "Porovnat 25 a 100 ks" }),
    lead(1236, { ...poster, rozmer: "A3 (420 × 594 mm)" }),
    lead(1237, { rozmer: "120 × 80" }), lead(1238, { pocet: "" }),
    lead(1239, { source: "Solventní tisk z role", rozmer: "20 × 10 cm", pocet: "5" }),
  ] });
  assert.equal(rows[0].measured, 1);
  assert.equal(rows[0].requestedM2, 49.896);
  assert.equal(rows[1].requestedM2, null);
  assert.equal(rows[2].requestedM2, 0.1);
});

test("Rozcestník, více služeb, neznámý zdroj a nesoulad oblasti bez přiřazení", () => {
  const { rows } = report({ items: [
    lead(1234, { source: "Neznámé jméno" }), lead(1235, { oblast: OBLASTI.polep }),
    lead(1236, { source: "Tisk — Ostrava" }), lead(1237, { popis: "Více služeb najednou: A + B" }),
  ] });
  assert.equal(rows.length, 1);
  assert.equal(rows[0].label, "Neurčeno / více služeb");
  assert.equal(rows[0].measured, 0);
});

test("Rozporné duplicity, chybná data a nesprávné jednotky zastaví výpočet", () => {
  const page = { items: [lead(1234)] };
  assert.throws(() => report({ items: [lead(1234), lead(1234, { pocet: "20" })] }));
  assert.throws(() => report(page, [order, { ...order, orderedM2: 2 }]));
  assert.throws(() => report(page, [{ ...order, confirmed: undefined }]));
  assert.throws(() => report(page, [{ ...order, unit: "cm²" }]));
  for (const orderedM2 of ["1,25", -1, 0, 0.0000001, NaN, Infinity, undefined]) {
    assert.throws(() => report(page, [{ ...order, orderedM2 }]));
  }
  assert.throws(() => report({ items: [{}] }));
});

test("Výběr podle českého data započte oba krajní dny a čte jen potřebné stránky", async () => {
  const withTime = (id, receivedAt) => ({ ...lead(id), receivedAt });
  const pages = [
    { items: [withTime(1237, "2026-12-28T23:00:00Z"), withTime(1236, "2026-12-28T22:59:59Z")], nextCursor: "more" },
    { items: [withTime(1234, "2026-11-30T23:00:00Z"), withTime(1233, "2026-11-30T22:59:59Z")], nextCursor: "older" },
  ];
  const dates = ["2026-12-01", "2026-12-28"];
  const result = await period(...dates, "example", async (url, opts) => {
    assert.equal(url.origin, "https://www.visibly.cz");
    assert.equal(url.pathname, "/api/poptavka/inbox");
    assert.equal(url.searchParams.get("before"), pages.length === 2 ? null : "more");
    assert.equal(opts.redirect, "error");
    return Response.json(pages.shift());
  });
  assert.equal(pages.length, 0);
  assert.deepEqual(result.items.map(x => x.reference), ["V-1236", "V-1234"]);
  assert.ok(result.items.every(x => !("email" in x.submission)));
  const summary = report(result, [order]);
  assert.equal(summary.inquiries, 2);
  assert.equal(summary.rows[0].orderedM2, 1.25);
});

test("Bez přístupu, při chybném datu či stránkování nevykázat zavádějící nulový výsledek", async () => {
  const from = "2026-12-01", to = "2026-12-28";
  const request = async () => Response.json({
    items: [{ ...lead(1234), receivedAt: "2026-12-10T12:00:00Z" }], nextCursor: "loop",
  });
  await assert.rejects(period(from, to, "", request), /přístup/);
  await assert.rejects(period("2026-02-31", to, "example", request), /období/);
  await assert.rejects(period(from, to, "example", request), /stránkování/);
  await assert.rejects(period(from, to, "example", async () => new Response(null, {status: 401})), /selhalo/);
});
