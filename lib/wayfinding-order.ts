export const WAYFINDING_SLUG = "orientacni-systemy";

export const buildings = { firma: "Firma", hotel: "Hotel", ordinace: "Ordinace", skola: "Škola", areal: "Areál", jine: "Jiné" };
export const plaques = { pevne: "Pevné", vymenne: "Výměnné" };
export const installation = { ano: "Včetně montáže", ne: "Jen výroba" };
export const design = { ano: "Navrhne Visibly", ne: "Mám vlastní" };
export const symbols = { wc: "WC", vytah: "Výtah", schody: "Schody", recepce: "Recepce", parkovani: "Parkování", pristup: "Bezbariérový vstup" };
export const quantities = { podlazi: "Podlaží", dvere: "Dveře", tabule: "Vstupní tabule", smerovky: "Směrovky" };

export type WayCount = keyof typeof quantities;
export type WaySymbol = keyof typeof symbols;
export type WayOrder = Record<WayCount, string> & {
  objekt: keyof typeof buildings | null;
  jmenovky: keyof typeof plaques | null;
  instalace: keyof typeof installation | null;
  navrh: keyof typeof design | null;
  piktogramy: WaySymbol[];
  poradit: boolean;
};

function key<T extends string>(choices: Record<T, string>, value: unknown): T | null {
  return typeof value === "string" && Object.hasOwn(choices, value) ? value as T : null;
}

// Nula je výslovný požadavek vynechat prvek. Prázdné pole znamená, že počet zatím není znám.
export function wayCount(name: WayCount, value: string): string | null {
  if (typeof value !== "string" || !/^\d{1,5}$/.test(value)) return null;
  const count = Number(value);
  return name === "podlazi" && (count === 0 || count > 999) ? null : String(count);
}

export function wayfindingPlan(order: WayOrder) {
  const invalid = (Object.keys(quantities) as WayCount[]).filter(id =>
    !(id === "smerovky" && order.poradit) && order[id] !== "" && wayCount(id, order[id]) === null,
  );
  return { invalid, href: invalid.length ? null : wayfindingInquiryUrl(order) };
}

function selectedSymbols(values: WaySymbol[]) {
  return (Object.keys(symbols) as WaySymbol[]).filter(id => Array.isArray(values) && values.includes(id));
}

export function wayfindingInquiryUrl(order: WayOrder | null) {
  const query = new URLSearchParams({ sluzba: WAYFINDING_SLUG });
  if (order) {
    const building = key(buildings, order.objekt);
    const names = key(plaques, order.jmenovky);
    const mount = key(installation, order.instalace);
    const artwork = key(design, order.navrh);
    if (building) query.set("objekt", building);
    for (const id of Object.keys(quantities) as WayCount[]) {
      const count = id === "smerovky" && order.poradit === true ? "poradit" : wayCount(id, order[id]);
      if (count) query.set(id, count);
    }
    if (names) query.set("jmenovky", names);
    const icons = selectedSymbols(order.piktogramy);
    if (icons.length) query.set("piktogramy", icons.join(","));
    if (mount) query.set("instalace", mount);
    if (artwork) query.set("navrh", artwork);
  }
  return `/kontakt?${query}#poptavka`;
}

export function wayfindingFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (name: string) => {
    const values = params.getAll(name);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== WAYFINDING_SLUG ||
      ["produkt", "vyber", "predmety", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo",
        "kalkulacka", "folie", "skla", "tiskovina", "papir", "pobocky", "darek", "prilezitost", "varianta", "strany",
        "grafika", "material", "podklad", "montaz", "podsviceni", "hloubka", "sirka", "vyska", "pocet", "povrch",
        "motiv", "barva", "lepeni", "nosic", "predani", "vylep", "umisteni", "vzdalenost"].some(name => params.has(name))) return null;

  const building = key(buildings, single("objekt"));
  const names = key(plaques, single("jmenovky"));
  const icons = single("piktogramy").split(",").map(value => key(symbols, value));
  const mount = key(installation, single("instalace"));
  const artwork = key(design, single("navrh"));

  let description = building ? `Typ objektu – ${buildings[building]}\n` : "";
  for (const id of Object.keys(quantities) as WayCount[]) {
    const value = single(id);
    const count = wayCount(id, value);
    if (id === "smerovky" && value === "poradit") description += "Prosím o návrh počtu a rozmístění směrovek.\n";
    else if (count) description += `${quantities[id]} – ${count}\n`;
  }
  if (names) description += `Jmenovky – ${plaques[names]}\n`;
  if (icons.every(icon => icon !== null) && new Set(icons).size === icons.length) {
    description += `Piktogramy – ${icons.map(id => symbols[id]).join(", ")}\n`;
  }
  if (mount) description += installation[mount] + "\n";
  if (artwork) description += `Grafický návrh – ${design[artwork]}\n`;

  return {
    description,
    question: "Kde potřebujete značení a kam mají lidé dojít?",
    hint: "Připište město, termín a místa, kde návštěvníci hledají cestu. Pokud znáte počty dveří a podlaží, zkontrolujte je nebo doplňte.",
    files: "Pomůže půdorys nebo fotka vstupu a každého rozcestí. Vložte odkaz na podklady nebo je pošlete v odpovědi na potvrzovací e-mail.",
  };
}
