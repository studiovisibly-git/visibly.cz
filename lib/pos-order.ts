const durations = {
  akce: "Krátká kampaň.",
  trvale: "Dlouhodobé použití.",
  nevim: "S délkou použití si nechám poradit.",
} as const;

const products = {
  pult: "Kartonový pultový displej na zboží",
  regal: "Wobbler k regálu",
  plocha: "Podlahová stojka s grafikou",
} as const;

export type PosValues = {
  stores: string;
  pult: string;
  regal: string;
  plocha: string;
  duration: keyof typeof durations;
};

function isDuration(value: string | null): value is PosValues["duration"] {
  return value !== null && Object.hasOwn(durations, value);
}

/** Zadává se vždy obsah jedné sady. Prázdné pole vynechá daný druh výrobku. */
export function posOrder(values: PosValues) {
  if (!/^\d{1,4}$/.test(values.stores) || !isDuration(values.duration)) return null;
  if (![values.pult, values.regal, values.plocha].every(value => /^\d{0,4}$/.test(value))) return null;
  const stores = Number(values.stores);
  const pult = Number(values.pult), regal = Number(values.regal), plocha = Number(values.plocha);
  const perStore = pult + regal + plocha;
  if (!stores || !perStore) return null;

  const counts = { pult: pult * stores, regal: regal * stores, plocha: plocha * stores };
  const href = `/kontakt?sluzba=pos-materialy&pobocky=${stores}&pult=${pult}&regal=${regal}&plocha=${plocha}&doba=${values.duration}#poptavka`;
  return { href, total: stores * perStore, perStore, stores, counts };
}

const keys = ["pobocky", "pult", "regal", "plocha", "doba"];

/** V odkazu je jen počet poboček a složení sady. Celkový náklad vždy dopočítáme. */
export function posFields(params: Pick<URLSearchParams, "get" | "getAll" | "has">) {
  if (params.get("sluzba") !== "pos-materialy" || params.getAll("sluzba").length !== 1 ||
      ["produkt", "vyber", "realizace", "pocet", "porovnat", "papir", "sklad", "tiskovina", "sirka", "vyska"]
        .some(key => params.has(key))) return null;
  if (!keys.some(key => params.has(key))) return { description: "", rozmer: "", pocet: "" };
  if (keys.some(key => params.getAll(key).length !== 1 || !params.get(key))) return null;
  const duration = params.get("doba");
  if (!isDuration(duration)) return null;
  const order = posOrder({
    stores: params.get("pobocky")!, pult: params.get("pult")!, regal: params.get("regal")!,
    plocha: params.get("plocha")!, duration,
  });
  if (!order) return null;

  const { stores, counts, total } = order;
  const noun = stores === 1 ? "pobočku" : stores < 5 ? "pobočky" : "poboček";
  let description = `POS materiály pro ${stores} ${noun}. ${durations[duration]}\n`;
  for (const id of Object.keys(products) as (keyof typeof products)[]) {
    const count = counts[id];
    if (!count) continue;
    const split = stores === 1 ? "" : `${count / stores} ks na pobočku, celkem `;
    description += `${products[id]} – ${split}${count} ks.\n`;
  }
  return { description, rozmer: "", pocet: String(total) };
}
