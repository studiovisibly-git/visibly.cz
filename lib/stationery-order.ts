/** Rozměry vizitky po ořezu v mm. */
export const cardFormats = {
  "90 × 50": [90, 50],
  "85 × 55": [85, 55],
} as const;

export const cardFinishes = {
  bez: "Bez úpravy",
  mat: "Matná laminace",
  lesk: "Lesklá laminace",
  soft: "Laminace soft touch",
  lak: "Matná laminace a parciální UV lak",
} as const;
export type CardFinish = keyof typeof cardFinishes;
export type CardSides = "1" | "2";

const inquiry = "/kontakt?sluzba=tiskoviny&tiskovina=";

/** URL přenáší jen klíč vzoru. Text i množství jsou společné pro stránku a formulář. */
export const stationeryExamples = {
  brozury: {
    label: "Brožury",
    rozmer: "A5 (148 × 210 mm)",
    pocet: "250",
    description: "Brožury, 16 stran včetně obálky. Matná křída a vazba V1 se dvěma skobkami ve hřbetu.",
    href: inquiry + "brozury#poptavka",
  },
  poukazy: {
    label: "Dárkové poukazy",
    rozmer: "210 × 99 mm",
    pocet: "100",
    description: "Dárkové poukazy s místem pro ruční dopsání. Jednostranný tisk na pevném nenatíraném papíru.",
    href: inquiry + "poukazy#poptavka",
  },
} as const;

export const cardMm = (value: string) => /^\d{1,5}$/.test(value) ? Number(value) : 0;
export const cardCount = (value: string) => /^\d{1,6}$/.test(value) ? Number(value) : 0;

function isFinish(value: string | null): value is CardFinish {
  return value !== null && Object.hasOwn(cardFinishes, value);
}

export function cardOrder(
  width: string, height: string, people: string, perPerson: string, sides: CardSides, finish: CardFinish,
) {
  const w = cardMm(width), h = cardMm(height);
  const names = cardCount(people), copies = cardCount(perPerson);
  if (!w || !h || !names || !copies || (sides !== "1" && sides !== "2") || !isFinish(finish)) return null;

  const href = `${inquiry}vizitky&sirka=${w}&vyska=${h}&osob=${names}&naOsobu=${copies}&strany=${sides}&uprava=${finish}#poptavka`;
  return { w, h, people: names, perPerson: copies, total: names * copies, href };
}

const cardKeys = ["sirka", "vyska", "osob", "naOsobu", "strany", "uprava"];

/** Počet kusů počítáme ze jmen a nákladu na osobu. V odkazu není druhý, nezávislý součet. */
export function stationeryFields(params: Pick<URLSearchParams, "get" | "getAll" | "has">) {
  if (params.get("sluzba") !== "tiskoviny" || params.getAll("sluzba").length !== 1 ||
      params.getAll("tiskovina").length > 1 ||
      ["produkt", "vyber", "realizace", "pocet", "porovnat", "papir", "sklad"].some(key => params.has(key))) return null;

  const product = params.get("tiskovina");
  if (product !== "vizitky") {
    if (cardKeys.some(key => params.has(key))) return null;
    if (product === null) return { description: "", rozmer: "", pocet: "" };
    if (product !== "brozury" && product !== "poukazy") return null;
    const { description, rozmer, pocet } = stationeryExamples[product];
    return { description: description + "\n", rozmer, pocet };
  }

  if (cardKeys.some(key => params.getAll(key).length !== 1)) return null;
  const sides = params.get("strany"), finish = params.get("uprava");
  if ((sides !== "1" && sides !== "2") || !isFinish(finish)) return null;
  const order = cardOrder(
    params.get("sirka") ?? "", params.get("vyska") ?? "", params.get("osob") ?? "", params.get("naOsobu") ?? "",
    sides, finish,
  );
  if (!order) return null;

  const people = order.people === 1 ? "1 osobu" : `${order.people} ${order.people < 5 ? "osoby" : "osob"}`;
  const print = sides === "1" ? "Jednostranný" : "Oboustranný";
  const description = `Vizitky pro ${people}, ${order.perPerson} ks na osobu.\n`
    + `${print} tisk na pevném papíru. ${cardFinishes[finish]}.\n`;
  return { description, rozmer: `${order.w} × ${order.h} mm`, pocet: String(order.total) };
}
