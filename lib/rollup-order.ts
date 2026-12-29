export const ROLLUP_SLUG = "roll-upy";

const variants = { nova: "Nová sestava s tiskem.", vymena: "Výměna grafiky ve vlastní kazetě." };
const widths = ["85", "100", "120", "150", "jina", "nevim"] as const;
const views = { jedna: "Jednostranný roll-up.", obe: "Oboustranný roll-up." };
const graphics = { vlastni: "Mám vlastní podklady.", navrh: "Prosím o návrh grafiky." };
const places = { opava: "Opava", ostrava: "Ostrava", kraj: "Moravskoslezský kraj", jinde: "jinde" };

export type RollupOrder = {
  variant: keyof typeof variants | null;
  width: typeof widths[number] | null;
  sides: keyof typeof views | null;
  quantity: string;
  artwork: keyof typeof graphics | null;
  date: string;
  delivery: keyof typeof places | null;
};

function option<T extends string>(labels: Record<T, string>, value: string | null): value is T {
  return typeof value === "string" && Object.hasOwn(labels, value);
}

/** Široké nové sestavy nabízíme jednostranné. Vlastní kazetu nejprve ověříme. */
export function rollupSidesAllowed(variant: RollupOrder["variant"], width: RollupOrder["width"], sides: RollupOrder["sides"]) {
  return !(variant === "nova" && (width === "120" || width === "150") && sides === "obe");
}

export function rollupCount(value: string): number | null {
  return typeof value === "string" && /^\d{1,6}$/.test(value) && Number(value) > 0 ? Number(value) : null;
}

export function rollupDate(value: string): string | null {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) return null;
  const date = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return null;
  const [year, month, day] = value.split("-");
  return `${day}. ${month}. ${year}`;
}

export function rollupExampleOrder(params: Pick<URLSearchParams, "getAll">) {
  const variants = params.getAll("varianta"), widths = params.getAll("sirka");
  if (variants.length !== 1) return null;
  if (variants[0] === "vymena" && !widths.length) return { variant: "vymena", width: null } as const;
  if (variants[0] === "nova" && widths.length === 1 && widths[0] === "85") return { variant: "nova", width: "85" } as const;
  return null;
}

export function rollupInquiryUrl(order: RollupOrder | null) {
  const query = new URLSearchParams({ sluzba: ROLLUP_SLUG });
  if (order) {
    const { variant, width, sides, quantity, artwork, date, delivery } = order;
    const count = rollupCount(quantity);
    if (option(variants, variant)) query.set("varianta", variant);
    if (width && widths.includes(width)) query.set("sirka", width);
    if (option(views, sides) && rollupSidesAllowed(variant, width, sides)) query.set("strany", sides);
    if (count) query.set("pocet", String(count));
    if (option(graphics, artwork)) query.set("grafika", artwork);
    if (rollupDate(date)) query.set("akce", date);
    if (option(places, delivery)) query.set("predani", delivery);
  }
  return `/kontakt?${query}#poptavka`;
}

/** Prázdné pole necháváme k doplnění, chybně zadanou hodnotu nesmíme při přechodu zahodit. */
export function rollupPlan(order: RollupOrder, today: string, incompleteDate = false) {
  const count = rollupCount(order.quantity);
  const invalidCount = order.quantity !== "" && !count;
  const invalidDate = incompleteDate || (order.date !== "" && (!rollupDate(order.date) || order.date < today));
  return { count, invalidCount, invalidDate, link: invalidCount || invalidDate ? null : rollupInquiryUrl(order) };
}

export function rollupFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== ROLLUP_SLUG ||
      ["produkt", "vyber", "realizace", "predmety", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo",
        "kalkulacka", "tiskovina", "papir", "pobocky", "darek", "prilezitost"].some(key => params.has(key))) return null;

  const requested = single("varianta"), sides = single("strany"), artwork = single("grafika"), place = single("predani");
  const variant = option(variants, requested) ? requested : null;
  const requestedWidth = single("sirka");
  const width = widths.find(item => item === requestedWidth) ?? null;
  const count = rollupCount(single("pocet")), date = rollupDate(single("akce"));
  const replacement = variant === "vymena";
  let description = "";
  if (variant) description += variants[variant] + "\n";
  if (option(views, sides) && rollupSidesAllowed(variant, width, sides)) description += views[sides] + "\n";
  if (width === "nevim") description += "Se šířkou si nechám poradit.\n";
  if (width === "jina") description += "Potřebuji jinou šířku.\n";
  if (option(graphics, artwork)) description += graphics[artwork] + "\n";
  // Datum akce patří do zadání. Zákazník může potřebovat předání o několik dní dřív.
  if (date) description += `Datum akce – ${date}.\n`;
  if (option(places, place)) description += `Místo předání – ${places[place]}.\n`;

  let hint = replacement ? "Podle fotky a rozměrů ověříme, jestli můžeme původní kazetu použít."
    : !rollupSidesAllowed(variant, width, "obe") ? "U této šířky počítáme s jednostrannou sestavou. Provedení s vámi před tiskem ověříme."
    : variant === "nova" ? "Připište, kde bude roll-up stát a co má být vidět už z dálky."
    : "Napište, jestli potřebujete novou sestavu, nebo jen výměnu grafiky.";
  if (place !== "ostrava" && place !== "opava") hint += " Doplňte prosím obec předání.";
  return {
    description, pocet: count ? String(count) : "",
    rozmer: width && width !== "nevim" && width !== "jina" ? `šířka ${width} cm` : "",
    question: replacement ? "Co má být na nové grafice?" : "Jaký roll-up potřebujete?",
    hint,
    files: (replacement ? "Vyfoťte kazetu, horní lištu a celý rozvinutý roll-up."
      : artwork === "navrh" ? "Pošlete nám logo, text a fotografie pro návrh." : "Máte hotové PDF? Vložte odkaz na tisková data.")
      + " Soubory můžete přiložit i k odpovědi na potvrzovací e-mail.",
  };
}
