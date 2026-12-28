import type { VehicleScope } from "./poptavka";

export type WrapBudget = {
  van: boolean;
  scope: VehicleScope;
  count: number;
  design: boolean;
  removal: boolean;
};

// Kč za jeden vůz bez DPH, včetně aplikace. Návrh a odstranění mají vlastní nabídku.
const rates = {
  logo: { min: 3_000 },
  carPartial: { min: 10_000, max: 25_000 },
  vanPartial: { min: 15_000, max: 25_000 },
  carFull: { min: 30_000 },
  vanFull: { min: 40_000 },
};

const currency = new Intl.NumberFormat("cs-CZ", { useGrouping: true });

function price({ min, max }: { min: number; max?: number }, count = 1) {
  const low = currency.format(min * count);
  return max === undefined ? `od ${low} Kč` : `${low}–${currency.format(max * count)} Kč`;
}

export const vehiclePrices = {
  logo: price(rates.logo),
  carPartial: price(rates.carPartial),
  vanPartial: price(rates.vanPartial),
  carFull: price(rates.carFull),
  vanFull: price(rates.vanFull),
};

const scopes: Record<VehicleScope, string> = {
  logo: "logo a kontakt",
  castecny: "částečný polep",
  celopolep: "celopolep",
};

function validBudget({ scope, count, van, design, removal }: WrapBudget) {
  return Object.hasOwn(scopes, scope) && Number.isInteger(count) && count >= 1 && count <= 99 &&
    typeof van === "boolean" && typeof design === "boolean" && typeof removal === "boolean";
}

/** Orientační cena za stejný rozsah na každém voze. */
export function wrapTotal(budget: WrapBudget): string {
  if (!validBudget(budget)) return "";
  const { van, scope, count } = budget;
  if (scope === "logo") return price(rates.logo, count);
  if (scope === "castecny") return price(van ? rates.vanPartial : rates.carPartial, count);
  return price(van ? rates.vanFull : rates.carFull, count);
}

export function wrapBudgetUrl(budget: WrapBudget): string {
  const query = new URLSearchParams({ sluzba: budget.van ? "polepy-dodavek" : "polepy-aut" });
  if (validBudget(budget)) {
    query.set("rozsah", budget.scope);
    query.set("kalkulacka", "polep");
    query.set("pocet", String(budget.count));
    if (budget.design) query.set("grafika", "1");
    if (budget.removal) query.set("odstraneni", "1");
  }
  return `/kontakt?${query}#poptavka`;
}

/** Ze zadaných voleb sestavíme upravitelný popis. Počet zůstává v samostatném poli. */
export function wrapBudgetFields(params: Pick<URLSearchParams, "get" | "getAll" | "has">) {
  if (params.get("kalkulacka") !== "polep" ||
      ["sluzba", "rozsah", "kalkulacka", "pocet", "grafika", "odstraneni"].some(key => params.getAll(key).length > 1) ||
      ["produkt", "vyber", "realizace", "misto", "polep", "folie", "skla"].some(key => params.has(key)) ||
      ["grafika", "odstraneni"].some(key => params.has(key) && params.get(key) !== "1")) return null;
  const slug = params.get("sluzba");
  const scope = params.get("rozsah");
  const pocet = params.get("pocet");
  if ((slug !== "polepy-aut" && slug !== "polepy-dodavek") || !scope || !Object.hasOwn(scopes, scope) ||
      !pocet || !/^[1-9]\d?$/.test(pocet)) return null;

  const van = slug === "polepy-dodavek";
  const extras = [];
  if (params.has("grafika")) extras.push("návrh grafiky");
  if (params.has("odstraneni")) extras.push("odstranění starého polepu");
  let description = `${van ? "Dodávka" : "Osobní auto"} – ${scopes[scope as VehicleScope]}.\n`;
  if (extras.length) description += `Prosím samostatně nacenit ${extras.join(" a ")}.\n`;
  return {
    description, pocet, rozmer: "",
    source: "Průvodce · Kolik stojí polep auta",
    question: pocet === "1" ? "Jaký vůz chcete polepit?" : "Jaké vozy chcete polepit?",
    hint: van
      ? "Připište značku, model a rok výroby. Pokud znáte délku karoserie a výšku střechy, doplňte je také."
      : "Připište značku, model a rok výroby. Co chcete na autě ukázat a které části máme polepit?",
  };
}
