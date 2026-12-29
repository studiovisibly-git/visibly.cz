export const LETTER_SLUG = "3d-loga";

const materials = { pvc: "PVC", plexi: "plexisklo", hlinik: "hliník" };
const surfaces = { stena: "hladká stěna", lamely: "dřevěné lamely", fasada: "fasáda" };
const locations = { interier: "interiér", exterier: "exteriér" };

export type LetterOrder = {
  material: keyof typeof materials | null;
  surface: keyof typeof surfaces | null;
  location: keyof typeof locations | null;
  light: "ano" | "ne" | null;
  depth: number | null;
  width: string;
  height: string;
};

function cm(value: string) {
  return /^\d{1,4}$/.test(value) && Number(value) > 0;
}

export function letterPlan(order: LetterOrder) {
  const { width, height } = order;
  const invalidWidth = Boolean(width || height) && !cm(width);
  const invalidHeight = height !== "" && !cm(height);
  return { invalidWidth, invalidHeight, href: invalidWidth || invalidHeight ? null : letterInquiryUrl(order) };
}

/** Šířka stačí i sama o sobě. Výšku lze dopočítat z poměru stran dodaného loga. */
export function letterSize(width: string, height: string): string {
  if (!cm(width) || (height !== "" && !cm(height))) return "";
  return height ? `${Number(width)} × ${Number(height)} cm` : `šířka ${Number(width)} cm`;
}

function option<T extends string>(labels: Record<T, string>, value: string | null): value is T {
  return value !== null && Object.hasOwn(labels, value);
}

function validLocation(location: string | null, surface: string | null): location is keyof typeof locations {
  return option(locations, location) && !(surface === "fasada" && location === "interier");
}

function isDepth(value: number | null): value is number {
  return value !== null && Number.isInteger(value) && value >= 10 && value <= 100;
}

export function letterInquiryUrl(order: LetterOrder | null): string {
  const query = new URLSearchParams({ sluzba: LETTER_SLUG });
  if (order) {
    const { material, surface, location, light, depth, width, height } = order;
    if (option(materials, material)) query.set("material", material);
    if (option(surfaces, surface)) query.set("podklad", surface);
    if (validLocation(location, surface)) query.set("umisteni", location);
    if (light === "ano" || light === "ne") query.set("podsviceni", light);
    if (isDepth(depth)) query.set("hloubka", String(depth));
    if (letterSize(width, height)) {
      query.set("sirka", String(Number(width)));
      if (height) query.set("vyska", String(Number(height)));
    }
  }
  return `/kontakt?${query}#poptavka`;
}

export function letterFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== LETTER_SLUG ||
      ["produkt", "vyber", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo", "kalkulacka"]
        .some(key => params.has(key))) return null;

  const material = single("material"), surface = single("podklad"), location = single("umisteni");
  const light = single("podsviceni"), mm = single("hloubka");
  const depth = /^\d{2,3}$/.test(mm) ? Number(mm) : null;
  let description = "";
  let hint = "Napište město a přibližnou výšku montáže nad zemí.";
  if (option(materials, material)) description += `Materiál: ${materials[material]}\n`;
  if (option(surfaces, surface)) description += `Podklad: ${surfaces[surface]}\n`;
  else hint += " Pokud víte, z čeho je podklad, připište to.";
  if (validLocation(location, surface)) description += `Umístění: ${locations[location]}\n`;
  else if (surface !== "fasada") hint += " Bude logo uvnitř, nebo venku?";
  if (light === "ano" || light === "ne") description += `Zadní LED podsvícení: ${light}\n`;
  if (light !== "ne") hint += " U podsvícení pomůže informace o přívodu elektřiny.";
  if (isDepth(depth)) description += `Požadovaná hloubka písmen: ${depth} mm\n`;
  return {
    description, rozmer: letterSize(single("sirka"), single("vyska")), pocet: "",
    question: "Kam umístíme logo nebo plastická písmena?",
    hint,
    files: "Pošlete odkaz na fotku místa a logo v křivkách ve formátu PDF nebo SVG. Soubory můžete přiložit i k odpovědi na potvrzovací e-mail.",
  };
}
