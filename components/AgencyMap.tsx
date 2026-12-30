"use client";

import { branchCity } from "@/lib/region-order";
import { RegionMap } from "./RegionMap";

type Props = {
  destinations: readonly { branch: string; count: number; area: number }[];
  selected: string;
  onSelect: (city: string) => void;
};

const decimal = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 6 });

export function AgencyMap({ destinations, selected, onSelect }: Props) {
  // Dvě pobočky ve stejném městě sdílejí bod na mapě, v rozpisu zůstávají zvlášť.
  const totals = new Map<string, { count: number; area: number }>();
  for (const { branch, count, area } of destinations) {
    const city = branchCity(branch);
    if (!city) continue;
    const prev = totals.get(city);
    totals.set(city, { count: count + (prev?.count ?? 0), area: area + (prev?.area ?? 0) });
  }
  const shipments = new Map<string, string>();
  for (const [city, { count, area }] of totals) {
    shipments.set(city, `${decimal.format(count)} ks · ${decimal.format(area)} m²`);
  }

  return <RegionMap selected={branchCity(selected)} onSelect={onSelect} shipments={shipments} />;
}
