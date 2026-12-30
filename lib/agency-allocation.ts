import { type AgencyLine, isAgencyBranch } from "./agency-batch";
import { agencyCount, agencyDimension, agencyMaterials, agencyProducts, emptyAgencyOrder } from "./agency-order";

export const blankLine: AgencyLine = { ...emptyAgencyOrder, branch: "" };
export const branchKey = (name: string) => name.trim().replace(/\s+/g, " ").toLocaleLowerCase("cs");

// Rozdělení do balíků je možné i při osobním odběru. Předání proto
// doplníme jen tehdy, když zákazník žádný způsob nevybral.
export function branchDelivery(next: AgencyLine[], previous: AgencyLine[], suggest = false) {
  const destinations = (items: AgencyLine[]) => new Set(items.map(item => branchKey(item.branch)).filter(Boolean)).size;
  const delivery = next[0].delivery;
  if (!delivery && suggest && destinations(next) > 1) {
    return next.map(item => ({ ...item, delivery: "pobocky" as const }));
  }
  if (delivery === "pobocky" && destinations(previous) > 1 && destinations(next) < 2 && next.every(item => item.branch.trim())) {
    return next.map(item => ({ ...item, delivery: null }));
  }
  return next;
}

export function lineArea(line: AgencyLine) {
  const count = agencyCount(line.quantity);
  const width = agencyDimension(line.width);
  const height = agencyDimension(line.height);
  return count && width && height ? width * height * count / 1e6 : null;
}

export function printGroups(lines: readonly AgencyLine[], by: "material" | "branch") {
  const result = new Map<string, { branch: string; count: number; area: number }>();
  for (const line of lines) {
    const { product, material } = line;
    const label = by === "branch" ? line.branch.trim() : product
      ? (material && agencyMaterials[product][material]) || agencyProducts[product] + " · dle domluvy"
      : "Jiný tisk";
    const key = (by === "material" ? product + ":" : "") + branchKey(label);
    const group = result.get(key) ?? { branch: label, count: 0, area: 0 };
    group.area += lineArea(line) ?? 0;
    group.count += agencyCount(line.quantity) ?? 0;
    result.set(key, group);
  }
  return [...result.values()];
}

export function splitLine(line: AgencyLine, destination: string, quantity: string): AgencyLine[] | null {
  const count = agencyCount(line.quantity);
  const moved = agencyCount(quantity);
  if (!line.product || !lineArea(line) || !count || !moved || moved >= count || !destination.trim() || !line.branch.trim()
    || !isAgencyBranch(destination) || !isAgencyBranch(line.branch)
    || branchKey(line.branch) === branchKey(destination) || (line.motifs && line.motifs !== "1")) return null;
  return [
    { ...line, quantity: String(count - moved) },
    { ...line, quantity, branch: destination.trim() },
  ];
}
