import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith("./") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { branchDelivery, lineArea, printGroups, splitLine } = await import("./agency-allocation.ts");
const { agencyExample } = await import("./agency-order.ts");
const { agencyPasteExample, parseAgencyPaste } = await import("./agency-import.ts");
const { agencyBatch } = await import("./agency-batch.ts");
resolver.deregister();

const banner = { ...agencyExample, motifs: "1", branch: "Opava", installation: true };

test("branch allocation keeps collection, suggests delivery only when needed and clears a stale multi-address option", () => {
  for (const delivery of ["opava", "agentura", "klient", null]) {
    const source = { ...banner, delivery };
    const split = splitLine(source, "Ostrava", "1");
    const next = branchDelivery(split, [source], true);
    assert.deepEqual(next.map(row => row.delivery), [delivery ?? "pobocky", delivery ?? "pobocky"]);
    assert.equal(branchDelivery([next[0]], next)[0].delivery, delivery);
    assert.equal(branchDelivery([{ ...source, branch: "opava" }, source], [source], true)[0].delivery, delivery);
    assert.equal(source.delivery, delivery);
  }
});

test("moving part of a run preserves quantity, area, material, finishing and installation", () => {
  const parts = splitLine(banner, " Ostrava ", "4");
  assert.deepEqual(parts, [{ ...banner, quantity: "2" }, { ...banner, branch: "Ostrava", quantity: "4" }]);
  assert.equal(agencyBatch(parts).count, 6);
  assert.equal(agencyBatch(parts).area, lineArea(banner));
  const splitAgain = splitLine(parts[1], "Ostrava-Poruba", "1");
  assert.equal(agencyBatch([parts[0], ...splitAgain]).areaLabel, "18");
  assert.equal(banner.quantity, "6");
});

test("incomplete or ambiguous lines and invalid destinations cannot split", () => {
  for (const bad of [{ branch: " " }, { product: null }, { width: "" }, { motifs: "2" }, { motifs: "-" }, { height: "0" }]) {
    assert.equal(splitLine({ ...banner, ...bad }, "Opava-Jaktař", "2"), null);
  }
  for (const name of ["", " ", " opava ", "OPAVA", "x".repeat(37), "Opava\tjih"]) {
    assert.equal(splitLine(banner, name, "1"), null);
  }
  for (const quantity of ["0", "1.5", "-1", "", "6", "7"]) {
    assert.equal(splitLine(banner, "Krnov", quantity), null);
  }
});

test("campaign subtotals by material and branch agree with Excel and separate branches in one city", () => {
  const lines = parseAgencyPaste(agencyPasteExample).lines;
  lines[1].branch = " ostrava ";
  assert.deepEqual(printGroups(lines, "branch"), [
    { branch: "Ostrava", count: 10, area: 24 }, { branch: "Opava", count: 6, area: 14 },
  ]);
  assert.deepEqual(printGroups(lines, "material"), [
    { branch: "Plný banner", count: 6, area: 18 }, { branch: "Monomerní fólie", count: 10, area: 20 },
  ]);
  lines[1].branch = "Ostrava-Jih";
  assert.equal(printGroups(lines, "branch").length, 3);
  assert.equal(agencyBatch(lines).area, 38);
});
