export const EXTERIOR_SLUG = "venkovni-reklama";

const places = { fasada: "Na fasádě", vchod: "U vchodu", vjezd: "U vjezdu", plot: "Na plotě" };
export type ExteriorPlace = keyof typeof places;
export type ExteriorOrder = { place: ExteriorPlace | null; distance: number | null };

const signs = {
  fasada: ["Cedule u vchodu", "Fasádní nápis", "Velké 3D logo"],
  vchod: ["Polep dveří", "Výstrč nad vchodem", "Nápis nad vstupem"],
  vjezd: ["Směrovka u brány", "Směrová cedule", "Poutač u příjezdu"],
  plot: ["Plakát na desce", "Reklamní banner", "Velkoplošná plachta"],
} as const;

// Pásma modelové ukázky sdílí náhled i poptávka.
export function exteriorBand(distance: number) {
  return distance < 8 ? 0 : distance <= 20 ? 1 : 2;
}

export function exteriorSign(place: ExteriorPlace, distance: number): string {
  return signs[place][exteriorBand(distance)];
}

function isPlace(value: string | null): value is ExteriorPlace {
  return typeof value === "string" && Object.hasOwn(places, value);
}

function isDistance(value: number | null): value is number {
  return value !== null && Number.isInteger(value) && value >= 2 && value <= 50;
}

export function exteriorInquiryUrl(order: ExteriorOrder | null) {
  const query = new URLSearchParams({ sluzba: EXTERIOR_SLUG });
  if (order) {
    if (isPlace(order.place)) query.set("umisteni", order.place);
    if (isDistance(order.distance)) query.set("vzdalenost", String(order.distance));
  }
  return `/kontakt?${query}#poptavka`;
}

export function exteriorFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== EXTERIOR_SLUG ||
      ["produkt", "vyber", "predmety", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo",
        "kalkulacka", "folie", "skla", "tiskovina", "papir", "pobocky", "darek", "prilezitost", "varianta", "strany",
        "grafika", "material", "podklad", "montaz", "podsviceni", "hloubka", "sirka", "vyska", "pocet", "povrch",
        "motiv", "barva", "lepeni", "nosic", "predani", "vylep"].some(key => params.has(key))) return null;

  const place = single("umisteni");
  const meters = single("vzdalenost");
  const distance = /^[1-9]\d?$/.test(meters) ? Number(meters) : null;
  let description = isPlace(place) ? places[place] + "\n" : "";
  if (isDistance(distance)) {
    description += `Pozorovací vzdálenost ${distance} m\n`;
    if (isPlace(place)) description += `Doporučení z ukázky – ${exteriorSign(place, distance)}\n`;
  }
  return {
    description, rozmer: "", pocet: "",
    question: "Kde bude reklama a co má zákazníkům ukázat?",
    hint: "Uveďte obec a popište svůj cíl. Chcete navést řidiče ke vjezdu, nebo upozornit chodce na akci?",
    files: "Pomůžou dvě fotky. Vyfoťte plochu zblízka a pak z místa, odkud zákazník uvidí provozovnu. Vložte odkaz na fotky nebo je přiložte k odpovědi na potvrzovací e-mail.",
  };
}
