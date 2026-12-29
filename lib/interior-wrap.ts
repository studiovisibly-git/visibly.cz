export const INTERIOR_WRAP_SLUG = "interierove-polepy";

const surfaces = { sklo: "Polep skla v interiéru.", stena: "Polep stěny.", dvere: "Polep dveří." };
const films = {
  mlecna: "Mléčná fólie.",
  pruhy: "Čiré pásy v mléčné fólii.",
  motiv: "Řezaný motiv z mléčné fólie.",
};
const accessModes = {
  provoz: "Montáž za provozu.",
  mimo: "Montáž mimo provozní dobu.",
  domluva: "Na přístupu k místu montáže se domluvíme.",
};

export type InteriorWrap = {
  surface: keyof typeof surfaces;
  film: keyof typeof films;
  width: string;
  height: string;
  count: string;
  access: keyof typeof accessModes;
  rented: boolean;
};

function option<T extends string>(labels: Record<T, string>, value: string): value is T {
  return typeof value === "string" && Object.hasOwn(labels, value);
}

export function wrapCm(value: string): number | null {
  if (typeof value !== "string" || !/^\d{1,4}([.,]\d)?$/.test(value)) return null;
  const cm = Number(value.replace(",", "."));
  return cm > 0 ? cm : null;
}

export function wrapCount(value: string): number | null {
  return typeof value === "string" && /^\d{1,3}$/.test(value) && Number(value) > 0 ? Number(value) : null;
}

export function wrapArea(width: string, height: string, count: string): string | null {
  const w = wrapCm(width), h = wrapCm(height), n = wrapCount(count);
  if (!w || !h || !n) return null;
  // Sečteme celé mm², abychom u malých ploch nezaokrouhlovali každý kus zvlášť.
  const sqm = Math.round(w * 10) * Math.round(h * 10) * n / 1_000_000;
  return (sqm < 0.01 ? "< 0,01" : sqm.toLocaleString("cs-CZ", { maximumFractionDigits: 2 })) + " m²";
}

export function interiorWrapUrl(order: InteriorWrap | null): string {
  const query = new URLSearchParams({ sluzba: INTERIOR_WRAP_SLUG });
  if (order) {
    const { surface, film, access, rented } = order;
    const width = wrapCm(order.width), height = wrapCm(order.height), count = wrapCount(order.count);
    if (option(surfaces, surface)) query.set("podklad", surface);
    if (surface === "sklo" && option(films, film)) query.set("folie", film);
    if (width) query.set("sirka", String(width));
    if (height) query.set("vyska", String(height));
    if (count) query.set("pocet", String(count));
    if (option(accessModes, access)) query.set("pristup", access);
    if (rented === true) query.set("najem", "1");
  }
  return `/kontakt?${query}#poptavka`;
}

export function interiorWrapFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== INTERIOR_WRAP_SLUG ||
      ["produkt", "vyber", "predmety", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo",
        "kalkulacka", "skla", "tiskovina", "papir", "pobocky", "darek", "prilezitost", "varianta", "strany",
        "grafika", "material", "montaz", "podsviceni", "hloubka", "umisteni", "vzdalenost", "povrch",
        "motiv", "barva", "lepeni", "nosic", "predani", "vylep"].some(key => params.has(key))) return null;

  const surface = single("podklad"), film = single("folie"), access = single("pristup"), rented = single("najem") === "1";
  const width = single("sirka"), height = single("vyska"), count = single("pocet");
  const w = wrapCm(width)?.toString().replace(".", ","), h = wrapCm(height)?.toString().replace(".", ",");
  const area = wrapArea(width, height, count);
  let description = "";
  if (option(surfaces, surface)) description += surfaces[surface] + "\n";
  if (surface === "sklo" && option(films, film)) description += films[film] + "\n";
  if (area) description += `Celková plocha podle rozměrů – ${area}.\n`;
  if (option(accessModes, access)) description += accessModes[access] + "\n";
  if (rented) description += "Prostor je pronajatý.\n";

  let hint = surface === "sklo" ? "Napište, odkud má být skrz sklo vidět."
    : surface === "stena" ? "Je stěna hladká, nebo hrubá? Kdy jste naposledy malovali?"
    : surface === "dvere" ? "Popište povrch dveří a kterou stranu chcete polepit."
    : "Napište, co chcete polepit a jaký má plocha povrch.";
  hint += " Připište obec a možný čas montáže.";
  if (rented) hint += " Uveďte, co požaduje pronajímatel při odstranění polepu.";

  return {
    description, pocet: wrapCount(count)?.toString() ?? "",
    rozmer: w && h ? `${w} × ${h} cm` : w ? `šířka ${w} cm` : h ? `výška ${h} cm` : "",
    question: "Co a kde v interiéru polepíme?",
    hint,
    files: "Vyfoťte celou plochu i detail povrchu. Vložte odkaz na fotky nebo je přiložte k odpovědi na potvrzovací e-mail.",
  };
}
