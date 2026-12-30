import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith("./") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { agencyPasteExample, parseAgencyPaste } = await import("./agency-import.ts");
const { agencyProducts, agencyMaterials, agencyFinishes, emptyAgencyOrder } = await import("./agency-order.ts");
const { agencyBatch, MAX_AGENCY_BRANCH, MAX_AGENCY_LINES } = await import("./agency-batch.ts");
resolver.deregister();

function ok(text, unit) {
  const { lines, errors } = parseAgencyPaste(text, unit);
  assert.deepEqual(errors, []);
  assert.ok(lines.length);
  return lines;
}
function invalid(text, reason) {
  const { lines, errors } = parseAgencyPaste(text);
  assert.deepEqual(lines, []);
  assert.match(errors.join(" "), reason);
}

test("Excel sample imports a mixed campaign in millimetres, independent of the current units", () => {
  const lines = ok("\uFEFF" + agencyPasteExample.replaceAll("\n", "\r\n") + "\r\n", "m");
  assert.deepEqual(lines.map(l => [l.product, l.width, l.height, l.quantity, l.branch, l.material, l.finish]), [
    ["bannery", "3000", "1000", "4", "Ostrava", "plny", "lem-oka"],
    ["folie", "2000", "1000", "6", "Ostrava", "monomer", "lamino"],
    ["bannery", "3000", "1000", "2", "Opava", "plny", "lem-oka"],
    ["folie", "2000", "1000", "4", "Opava", "monomer", "lamino"],
  ]);
  const batch = agencyBatch(lines);
  assert.equal(batch.count, 16);
  assert.equal(batch.area, 38);
});

test("rows without headers accept TSV, optional fields, case, Czech decimals and thousands spaces", () => {
  const [banner, film] = ok("  PLACHTA\t2,15 m\t1\u00a0000 mm\t005 ks\t Opava \tSíťovina\tLem s oky\t2\nFolie\t90\t120,5\t1 500\t\t\t\t", "cm");
  assert.deepEqual(banner, { ...emptyAgencyOrder, product: "bannery", width: "2150", height: "1000", quantity: "5", branch: "Opava", material: "mesh", finish: "lem-oka", motifs: "2" });
  assert.deepEqual(film, { ...emptyAgencyOrder, product: "folie", width: "900", height: "1205", quantity: "1500", branch: "" });
});

test("headers allow reordered columns, quoted delimiters, per-column units and cell overrides", () => {
  const [row] = ok('Město;Ks;Výška v m;Šířka [cm];Produkt;Počet motivů\n"Opava; ""Centrum""";9;1,001;301,1;Banner;5');
  assert.deepEqual([row.width, row.height, row.branch, row.quantity, row.motifs], ["3011", "1001", 'Opava; "Centrum"', "9", "5"]);
  const [card] = ok("Výrobek\tVýška (m)\tPočet ks\tŠířka\tJednotka\nDesky\t25 mm\t02\t9,5\tCM");
  assert.deepEqual([card.width, card.height, card.quantity], ["95", "25", "2"]);
});

test("joined sizes and product-specific stock use real dimensions", () => {
  const [paper, sign, mesh] = ok("Druh tisku;Formát;Náklad;Materiál\nPlakát;a2;200;Fotopapír\nDibond;200 × 90 cm;3\nBaner;2.5 m x 1250 mm;1;Mesh");
  assert.deepEqual([paper.width, paper.height, paper.material], ["420", "594", "foto"]);
  assert.deepEqual([sign.product, sign.width, sign.height, sign.material], ["desky", "2000", "900", "dibond"]);
  assert.deepEqual([mesh.width, mesh.height, mesh.material], ["2500", "1250", "mesh"]);
  const [n] = ok("Plakát\tB1\t3\tHavířov");
  assert.deepEqual([n.width, n.height, n.branch], ["707", "1000", "Havířov"]);
});

test("all built-in materials and finishes round-trip by label without guessing stock", () => {
  for (const [product, label] of Object.entries(agencyProducts)) {
    for (const [material, stock] of Object.entries(agencyMaterials[product])) {
      const [row] = ok([label, 400, 200, 1, "", stock].join("\t"));
      assert.deepEqual([row.product, row.material, row.finish], [product, material, null]);
    }
    for (const [finish, finishing] of Object.entries(agencyFinishes[product])) {
      const [row] = ok([label, 400, 200, 1, "", "", finishing].join("\t"));
      assert.deepEqual([row.product, row.material, row.finish], [product, null, finish]);
    }
  }
});

test("no partial import, original row numbers survive skipped blank lines", () => {
  const result = parseAgencyPaste("Výrobek;Šířka;Výška;Počet\nBanner;20;20;6\n\nFólie;30;20;0\nBanner;0;20;2\n");
  assert.deepEqual(result.lines, []);
  assert.equal(result.errors.length, 2);
  assert.match(result.errors[0], /Řádek 4.*kusů/);
  assert.match(result.errors[1], /Řádek 5.*šířku/);
});

test("a branch named Tisk is data, a shared unit applies to both sides of a single size", () => {
  const [a, b] = ok("Plachta;3 m × 1;2;Tisk\nPlachta;3×90 cm;4;Prodejna");
  assert.deepEqual([a.width, a.height, a.branch], ["3000", "1000", "Tisk"]);
  assert.deepEqual([b.width, b.height, b.branch], ["30", "900", "Prodejna"]);
});

test("a specific product keeps its stock and cannot be overwritten by another material", () => {
  const [a, b] = ok("Síťovina;2000;500;1,00 ks\nPolymerní fólie;700;500;1;;;Laminace + výřez");
  assert.deepEqual([a.product, a.material, a.quantity], ["bannery", "mesh", "1"]);
  assert.deepEqual([b.product, b.material, b.finish], ["folie", "polymer", "lamino"]);
  invalid("Plný banner;2000;500;1;;mesh", /Materiál/);
  invalid("Tiskovina;200;100;2;;;laminace + výřez", /dokončení/);
});

test("missing or ambiguous columns are reported", () => {
  invalid("", /alespoň/);
  invalid("Výrobek;Šířka;Výška;Kusy", /záhlaví/);
  invalid("Výrobek;Rozměr;Šířka;Kusy\nBanner;3x1 m;3000;1", /Šířka/);
  invalid("Produkt;Šířka;Výška;Kusy;Ks\nBanner;2;3;5;1", /opakuje/);
  invalid("Produkt;Šířka;Výška;Kusy;Faktura\nBanner;2;3;5;1", /sloupec číslo 5/);
  invalid("Produkt;Rozměr;Kusy\nBanner;3x1 m;3;Opava", /sloupec/);
  invalid('Banner;1000;1000;1;"Dílna', /uvozovky/);
});

test("unsupported numbers, units, combinations and unsafe inputs are rejected", () => {
  for (const width of ["0", "0,001 mm", "0,01 cm", "3,0001 m", "5.5", "1e2", "1 2", "1000m", "=A1", "2ft"]) {
    invalid("Banner;" + width + ";1000;4", /Řádek 1/);
  }
  for (const units of ["99,5", "0", "1e3", "10000000", "", "2m"]) invalid("POS;999;200;" + units, /kusů/);
  invalid("Banner;90;90;2;;;;3", /motivů/);
  invalid("Deska;100;200;1;;mesh", /Materiál/);
  invalid("Dibond;100;200;1;;plexi", /Materiál/);
  invalid("Fólie;100;200;1;;;lem s oky", /dokončení/);
  invalid("__proto__;100;200;1", /výrobek/);
  invalid("Banner;100;200;1;=SUM(A1)", /vzorců/);
  invalid("Banner;100;200;1;" + "A".repeat(MAX_AGENCY_BRANCH + 1), /pobočky/);
  invalid("Banner;100;200;1;A\u0000B", /pobočky/);
  invalid("Y".repeat(100000), /dlouhá/);
});

test("an overlong table cannot silently lose its last rows", () => {
  const t = "Banner;100;200;1\n";
  assert.equal(ok(t.repeat(MAX_AGENCY_LINES)).length, MAX_AGENCY_LINES);
  invalid(t.repeat(MAX_AGENCY_LINES + 1), /nejvýše/);
});

test("the multiplication sign distinguishes Š × V with units from the single column Š v cm", () => {
  for (const header of ["Š × V (cm)", "Š×V [cm]", "Š × V v cm", "ŠxV (cm)"]) {
    const [row] = ok("Výrobek;" + header + ";Ks\nPlachta;300x100;3");
    assert.deepEqual([row.width, row.height], ["3000", "1000"]);
  }
  const [row] = ok("Š v cm;V v mm;Výrobek;Ks\n300;900;Banner;2");
  assert.deepEqual([row.width, row.height], ["3000", "900"]);
});

test("the paste preview rejects ambiguous thousands and keeps unambiguous decimals", () => {
  for (const value of ["1,000", "1.000", "10.000", "100,000"]) {
    invalid("Banner;100;200;" + value + " ks", /Nejasný počet kusů.*1 000/);
    invalid("Banner;100;200;5000;;;;" + value, /Nejasný počet motivů/);
    invalid("Banner;" + value + ";200;4", /Nejasný rozměr/);
    invalid("Banner;300 × " + value + " mm;4", /Nejasný rozměr/);
  }
  invalid("Banner;3.500 cm;200;4", /Nejasný rozměr/);
  const [a, b] = ok("Banner;1,001 m;0.500 m;1,00 ks\nBanner;3.000m;0,100 m;1000");
  assert.deepEqual([a.width, a.height, a.quantity], ["1001", "500", "1"]);
  assert.deepEqual([b.width, b.height, b.quantity], ["3000", "100", "1000"]);
});

test("grouped numbers from Czech, US and German sheets stay exact without rounding", () => {
  const rows = ok("Banner;3.000,00;1.234,5 cm;2.300,00 ks\nBanner;3,000.00;1,234.5 cm;2,300.00\nBanner;3 000;1 234,5 cm;2 300");
  for (const row of rows) assert.deepEqual([row.width, row.height, row.quantity], ["3000", "12345", "2300"]);
  for (const n of ["1,234,567", "1.234.567", "1 234 567,00"]) {
    assert.equal(ok("Fólie;100;200;" + n)[0].quantity, "1234567");
  }
  for (const n of ["1.23.456", "1,23.00", "1.234,5", "1 23", "1,234,000.1"]) invalid("Banner;100;200;" + n, /počet kusů/);
});

test("film lamination alone never silently adds cutting", () => {
  invalid("Fólie;100;200;4;Ostrava;;Laminace", /Laminace a výřez.*poznámky/);
  invalid("Samolepky;100;200;4;;;lamino", /Laminace a výřez/);
  assert.equal(ok("Fólie;100;200;4;Ostrava;;Laminace a výřez")[0].finish, "lamino");
  assert.equal(ok("Tiskovina;100;200;4;;;Laminace")[0].finish, "lamino");
});
