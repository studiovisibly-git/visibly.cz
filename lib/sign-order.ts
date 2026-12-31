export const SIGN_SLUG = "reklamni-cedule";

const materials = { dibond: "Dibond", pvc: "PVC", plexi: "Plexisklo" } as const;
const graphics = { uv: "přímý UV tisk", folie: "polep fólií" } as const;

export function signGraphic(params: Pick<URLSearchParams, "getAll">) {
  const values = params.getAll("grafika");
  const key = values[0];
  return values.length === 1 && (key === "uv" || key === "folie") ? key : null;
}

export type SignOrder = {
  graphic: keyof typeof graphics | null;
  material: keyof typeof materials | null;
  mount: "ano" | "ne" | null;
  width: string;
  height: string;
  distance: number | null;
};

function isMaterial(value: string | null): value is keyof typeof materials {
  return value !== null && Object.hasOwn(materials, value);
}

function signCm(value: string) {
  return /^\d{1,4}$/.test(value) ? Number(value) : 0;
}

export function signPlan(order: SignOrder) {
  const size = signSize(order.width, order.height);
  const started = Boolean(order.width || order.height);
  const invalidWidth = started && !signCm(order.width);
  const invalidHeight = started && !signCm(order.height);
  return { size, invalidWidth, invalidHeight, href: started && !size ? null : signInquiryUrl(order) };
}

/** Šířku a výšku v celých centimetrech přenášíme vždy jako pár. */
export function signSize(width: string, height: string) {
  const w = signCm(width), h = signCm(height);
  return w && h ? { w, h, size: `${w} × ${h} cm` } : null;
}

function isDistance(value: number | null): value is number {
  return value !== null && Number.isInteger(value) && value >= 3 && value <= 40;
}

export function signInquiryUrl(order: SignOrder | null): string {
  const query = new URLSearchParams({ sluzba: SIGN_SLUG });
  if (order) {
    if (order.graphic === "uv" || order.graphic === "folie") query.set("grafika", order.graphic);
    if (isMaterial(order.material)) query.set("material", order.material);
    if (order.mount === "ano" || order.mount === "ne") query.set("montaz", order.mount);
    const size = signSize(order.width, order.height);
    if (size) {
      query.set("sirka", String(size.w));
      query.set("vyska", String(size.h));
    }
    if (isDistance(order.distance)) query.set("vzdalenost", String(order.distance));
  }
  return `/kontakt?${query}#poptavka`;
}

export function signFields(params: Pick<URLSearchParams, "getAll" | "has">) {
  const single = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  if (single("sluzba") !== SIGN_SLUG ||
      ["produkt", "vyber", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo", "kalkulacka"]
        .some(key => params.has(key))) return null;

  const material = single("material"), mount = single("montaz");
  const size = signSize(single("sirka"), single("vyska"));
  const meters = single("vzdalenost");
  const distance = /^\d{1,2}$/.test(meters) ? Number(meters) : null;
  let description = "";
  const graphic = signGraphic(params);
  if (graphic) description += `Grafika: ${graphics[graphic]}\n`;
  if (isMaterial(material)) description += `Materiál: ${materials[material]}\n`;
  if (mount === "ano" || mount === "ne") description += `Montáž: ${mount}\n`;
  if (isDistance(distance)) description += `Čitelnost ze vzdálenosti ${distance} m\n`;
  return {
    description, rozmer: size?.size ?? "", pocet: "",
    question: "Kde bude cedule a co na ní má být?",
    hint: "Napište město a text na ceduli. Pokud znáte podklad a výšku montáže, připište je. Třeba „plot u vjezdu, 1,5 m nad zemí“.",
    files: "Vyfoťte místo z pohledu zákazníka, třeba z protějšího chodníku. Vložte odkaz na fotku nebo ji přiložte k odpovědi na potvrzovací e-mail.",
  };
}
