import type { VehicleScope } from "./poptavka";

/** Nabídka na mapě i přijatelná místa v zadání mají stejný zdroj. */
export const citiesByRegion = [
  { name: "Ostravsko", cities: ["Ostrava"] },
  { name: "Opavsko", cities: ["Opava", "Hlučín", "Kravaře", "Vítkov"] },
  { name: "Karvinsko", cities: ["Karviná", "Bohumín", "Havířov", "Orlová", "Český Těšín"] },
  { name: "Frýdecko-Místecko", cities: ["Frýdek-Místek", "Třinec", "Frýdlant nad Ostravicí"] },
  { name: "Novojičínsko", cities: ["Nový Jičín", "Kopřivnice", "Bílovec", "Studénka", "Odry", "Fulnek"] },
  { name: "Krnovsko a Bruntálsko", cities: ["Bruntál", "Krnov", "Rýmařov"] },
];

const cities = new Set(citiesByRegion.flatMap(region => region.cities));
const wraps = {
  auto: "Polep osobního auta",
  dodavka: "Polep dodávky",
  vyloha: "Polep výlohy v Ostravě",
  interier: "Polep interiéru v Ostravě",
};

function isWrap(value: string | null): value is keyof typeof wraps {
  return value !== null && Object.hasOwn(wraps, value);
}

function isVehicleScope(value: string): value is VehicleScope {
  return value === "logo" || value === "castecny" || value === "celopolep";
}

export function regionInquiryUrl(
  slug: "polepy-ostrava" | "moravskoslezsky-kraj",
  choice: string,
  scope?: VehicleScope,
) {
  const query = new URLSearchParams();
  if (slug === "moravskoslezsky-kraj") {
    if (!cities.has(choice)) return "/kontakt#poptavka";
    query.set("misto", choice);
  } else {
    query.set("sluzba", slug);
    if (isWrap(choice)) query.set("polep", choice);
    if ((choice === "auto" || choice === "dodavka") && scope && isVehicleScope(scope)) {
      query.set("rozsah", scope);
    }
  }
  return `/kontakt?${query}#poptavka`;
}

/** Město neurčuje službu. U polepů zachováme místní zdroj i po volbě typu vozu. */
export function regionFields(params: Pick<URLSearchParams, "get" | "getAll" | "has">) {
  if (["produkt", "vyber", "realizace", "folie", "skla"].some(key => params.has(key))) return null;
  if (["sluzba", "misto", "polep", "rozsah"].some(key => params.getAll(key).length > 1)) return null;
  const city = params.get("misto");
  if (city !== null) {
    if (params.has("sluzba") || params.has("polep") || params.has("rozsah") || !cities.has(city)) return null;
    return { kind: "misto" as const, description: `Místo zakázky – ${city}\n` };
  }
  const wrap = params.get("polep");
  if (params.get("sluzba") !== "polepy-ostrava" || !isWrap(wrap)) return null;
  const scope = params.get("rozsah");
  if (scope !== null && (!isVehicleScope(scope) || (wrap !== "auto" && wrap !== "dodavka"))) return null;
  return { kind: wrap, description: `${wraps[wrap]}\n` };
}
