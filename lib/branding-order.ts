export const BRANDING_SLUG = "interierova-reklama";

export const brandingSpaces = {
  recepce: "Recepce", kancelar: "Kancelář", prodejna: "Prodejna", jine: "Jiný prostor",
};
export const brandingParts = {
  logo: "3D logo", sklo: "Polep skla", znaceni: "Směrovky", stena: "Grafika na stěnu", pult: "Označení pultu",
};

export type BrandingSpace = keyof typeof brandingSpaces;
export type BrandingPart = keyof typeof brandingParts;
export type BrandingOrder = {
  space: BrandingSpace | null;
  parts: BrandingPart[];
  rented: boolean;
  afterHours: boolean;
};

function isSpace(value: unknown): value is BrandingSpace {
  return typeof value === "string" && Object.hasOwn(brandingSpaces, value);
}

// Pořadí v zadání zůstává stejné i po opakovaném zapnutí prvku v náhledu.
function selectedParts(values: string[]) {
  return (Object.keys(brandingParts) as BrandingPart[]).filter(id => values.includes(id));
}

export function brandingInquiryUrl(order: BrandingOrder | null) {
  const query = new URLSearchParams({ sluzba: BRANDING_SLUG });
  if (order) {
    if (isSpace(order.space)) query.set("prostor", order.space);
    const parts = Array.isArray(order.parts) ? selectedParts(order.parts) : [];
    if (parts.length) query.set("prvky", parts.join(","));
    if (order.rented === true) query.set("pronajem", "ano");
    if (order.afterHours === true) query.set("mimoProvoz", "ano");
  }
  return `/kontakt?${query}#poptavka`;
}

export function brandingFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (name: string) => {
    const values = params.getAll(name);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== BRANDING_SLUG ||
      ["produkt", "vyber", "predmety", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo",
        "kalkulacka", "folie", "skla", "tiskovina", "papir", "pobocky", "darek", "prilezitost", "varianta", "strany",
        "grafika", "material", "podklad", "montaz", "podsviceni", "hloubka", "sirka", "vyska", "pocet", "povrch",
        "motiv", "barva", "lepeni", "nosic", "predani", "vylep", "umisteni", "vzdalenost", "objekt", "podlazi",
        "dvere", "tabule", "smerovky", "jmenovky", "piktogramy", "instalace", "navrh"].some(name => params.has(name))) return null;

  const space = single("prostor");
  const values = single("prvky").split(",");
  const parts = selectedParts(values);
  let description = isSpace(space) ? `Prostor – ${brandingSpaces[space]}\n` : "";
  if (parts.length === values.length) description += `Prvky – ${parts.map(id => brandingParts[id]).join(", ")}\n`;
  if (single("pronajem") === "ano") description += "Prostor máme v pronájmu.\n";
  if (single("mimoProvoz") === "ano") description += "Potřebujeme montáž mimo provozní dobu.\n";
  return {
    description,
    question: "Které části interiéru chcete označit?",
    hint: "Připište město, přibližné rozměry ploch a případná omezení při montáži.",
    files: "Pomůže půdorys, fotka od vstupu i detail plochy. Vložte odkaz na podklady nebo je pošlete v odpovědi na potvrzovací e-mail.",
  };
}
