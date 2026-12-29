export const GIFT_SLUG = "reklamni-predmety";

const occasions = { klienti: "Dárky pro klienty", tym: "Dárky pro tým", akce: "Dárky na akci" };
const products = {
  sada: "Dárková sada se zápisníkem, lahví a propiskou", zapisnik: "Zápisník", lahev: "Láhev",
  propiska: "Propiska", privesek: "Přívěsek", metr: "Svinovací metr",
};
const places = { opava: "Opava", ostrava: "Ostrava", kraj: "Moravskoslezský kraj", jinde: "jinde" };

export type GiftOrder = {
  occasion: keyof typeof occasions | null;
  product: keyof typeof products | null;
  quantity: string;
  budget: string;
  date: string;
  delivery: keyof typeof places | null;
};

function option<T extends string>(labels: Record<T, string>, value: string | null): value is T {
  return typeof value === "string" && Object.hasOwn(labels, value);
}

export function giftCount(value: string): number | null {
  return typeof value === "string" && /^\d{1,6}$/.test(value) && Number(value) > 0 ? Number(value) : null;
}

/** Nejvyšší částka za celou zakázku v Kč bez DPH. */
export function giftBudget(value: string): number | null {
  return typeof value === "string" && /^\d{1,9}$/.test(value) && Number(value) > 0 ? Number(value) : null;
}

/** Ověří i přestupný rok a nepřevádí den předání do lokálního časového pásma. */
export function giftDate(value: string): string | null {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) return null;
  const date = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return null;
  const [year, month, day] = value.split("-");
  return `${day}. ${month}. ${year}`;
}

// Český zápis tisíců přijímáme jen v celých trojicích. „2 5“ není 25 kusů.
function wholeNumber(input: string) {
  const value = input.trim();
  return /^\d{1,3}(?:[ \u00a0\u202f]\d{3})+$/.test(value) ? value.replace(/\s/g, "") : value;
}

export function giftPlan(order: GiftOrder, today: string, incompleteDate = false) {
  const quantity = wholeNumber(order.quantity), budget = wholeNumber(order.budget);
  const count = giftCount(quantity), limit = giftBudget(budget);
  const wrongCount = quantity !== "" && !count;
  const wrongBudget = budget !== "" && !limit;
  const wrongDate = incompleteDate || (order.date !== "" && (!giftDate(order.date) || order.date < today));
  const each = limit && count ? Math.floor(100 * limit / count) / 100 : null;
  const href = wrongCount || wrongBudget || wrongDate ? null : giftInquiryUrl({ ...order, quantity, budget });
  return { href, wrongCount, wrongBudget, wrongDate, each };
}

export function giftInquiryUrl(order: GiftOrder | null) {
  const query = new URLSearchParams({ sluzba: GIFT_SLUG });
  if (order) {
    const { occasion, product, quantity, budget, date, delivery } = order;
    const count = giftCount(quantity), limit = giftBudget(budget);
    if (option(occasions, occasion)) query.set("prilezitost", occasion);
    if (option(products, product)) query.set("darek", product);
    if (count) query.set("pocet", String(count));
    if (limit) query.set("rozpocet", String(limit));
    if (giftDate(date)) query.set("termin", date);
    if (option(places, delivery)) query.set("predani", delivery);
  }
  return `/kontakt?${query}#poptavka`;
}

export function giftFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== GIFT_SLUG ||
      ["produkt", "vyber", "realizace", "predmety", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo", "kalkulacka"]
        .some(key => params.has(key))) return null;

  const occasion = single("prilezitost"), product = single("darek"), place = single("predani");
  const count = giftCount(single("pocet")), limit = giftBudget(single("rozpocet"));
  let description = "";
  if (option(occasions, occasion)) description += `${occasions[occasion]}.\n`;
  if (option(products, product)) description += `${products[product]}.\n`;
  if (limit) description += `Celkový rozpočet do ${limit.toLocaleString("cs-CZ").replaceAll("\u00a0", " ")} Kč bez DPH.\n`;
  if (option(places, place)) description += `Místo předání – ${places[place]}.\n`;

  let hint = option(products, product)
    ? "Připište, kam chcete umístit logo a jestli každý dárek zabalíme zvlášť."
    : "Stačí popsat příležitost. Vhodné předměty vám navrhneme.";
  if (!limit) hint += " Pomůže nám i přibližný rozpočet za celou zakázku.";
  if (place !== "ostrava" && place !== "opava") hint += " Doplňte prosím obec předání.";
  return {
    description, pocet: count ? String(count) : "", termin: giftDate(single("termin")) ?? "",
    question: "Jaké dárky pro vás připravíme?",
    hint,
    files: "Máte logo v PDF nebo SVG? Vložte odkaz nebo soubor přiložte k odpovědi na potvrzovací e-mail.",
  };
}
