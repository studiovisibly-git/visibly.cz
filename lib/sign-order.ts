import type { BoardConfig } from "./board-order";

export const SIGN_SLUG = "reklamni-cedule";

const materials = { dibond: "Dibond", pvc: "PVC", plexi: "Plexisklo", sklo: "Sklo", drevo: "Dřevo" } as const;
const graphics = { uv: "přímý UV tisk", folie: "polep fólií" } as const;
const whiteOptions = { ano: "Tisk s krycí bílou.", ne: "Tisk bez krycí bílé.", poradit: "Prosím o radu s krycí bílou." };
const suppliers = { visibly: "Prosím o nabídku včetně desky.", vlastni: "Dodám vlastní desku." };
const deliveries = { odber: "Osobní odběr v Opavě.", doprava: "Prosím o nacenění dopravy.", montaz: "Prosím o nacenění dopravy a montáže." };
type Params = Pick<URLSearchParams, "getAll" | "has">;

export function signGraphic(params: Pick<URLSearchParams, "getAll">) {
  const values = params.getAll("grafika");
  const key = values[0];
  return values.length === 1 && (key === "uv" || key === "folie") ? key : null;
}

export type SignOrder = Pick<BoardConfig, "width" | "height" | "quantity" | "thickness"> & {
  graphic: keyof typeof graphics | null;
  material: keyof typeof materials | null;
  mount: "ano" | "ne" | null;
  distance: number | null;
  white: BoardConfig["white"] | null;
  supplier: BoardConfig["supplier"] | null;
  delivery: BoardConfig["delivery"] | null;
};

export const printSign = {
  graphic: "uv", material: "dibond", width: "120", height: "80", quantity: "5", thickness: "3",
  white: "poradit", supplier: "visibly", delivery: "odber", mount: null, distance: null,
} as const satisfies SignOrder;

function option<T extends string>(choices: Record<T, string>, value: string | null): value is T {
  return typeof value === "string" && Object.hasOwn(choices, value);
}

function measure(value: string) {
  return typeof value === "string" && /^\d{1,4}([.,]\d)?$/.test(value) ? Number(value.replace(",", ".")) : 0;
}

function count(value: string) {
  return /^\d{1,6}$/.test(value) ? Number(value) : 0;
}

function millimetres(value: string, uv: boolean) {
  const mm = measure(value);
  return uv && mm > 45 ? 0 : mm;
}

export function signPlan(order: SignOrder) {
  const size = signSize(order.width, order.height);
  const started = Boolean(order.width || order.height);
  const invalidWidth = started && !measure(order.width);
  const invalidHeight = started && !measure(order.height);
  const invalidQuantity = Boolean(order.quantity) && !count(order.quantity);
  const invalidThickness = Boolean(order.thickness) && !millimetres(order.thickness, order.graphic === "uv");
  const href = (started && !size) || invalidQuantity || invalidThickness ? null : signInquiryUrl(order);
  return { size, invalidWidth, invalidHeight, invalidQuantity, invalidThickness, href };
}

/** Stejně jako u UV tisku měříme na milimetry a rozměry přenášíme jako pár. */
export function signSize(width: string, height: string) {
  const w = measure(width), h = measure(height);
  return w && h ? { w, h, size: `${w} × ${h} cm`.replaceAll(".", ",") } : null;
}

function isDistance(value: number | null): value is number {
  return value !== null && Number.isInteger(value) && value >= 3 && value <= 40;
}

function signParams(order: SignOrder | null) {
  const query = new URLSearchParams();
  if (order) {
    if (order.graphic === "uv" || order.graphic === "folie") query.set("grafika", order.graphic);
    if (option(materials, order.material)) query.set("material", order.material);
    const delivery = option(deliveries, order.delivery) ? order.delivery : null;
    if (!delivery && (order.mount === "ano" || order.mount === "ne")) query.set("montaz", order.mount);
    const size = signSize(order.width, order.height);
    if (size) {
      query.set("sirka", String(size.w));
      query.set("vyska", String(size.h));
    }
    const quantity = count(order.quantity);
    const mm = millimetres(order.thickness, order.graphic === "uv");
    if (quantity) query.set("pocet", String(quantity));
    if (mm) query.set("tloustka", String(mm));
    if (option(suppliers, order.supplier)) query.set("deska", order.supplier);
    if (order.graphic === "uv" && option(whiteOptions, order.white)) query.set("bila", order.white);
    if (delivery) query.set("predani", delivery);
    if (isDistance(order.distance)) query.set("vzdalenost", String(order.distance));
  }
  return query;
}

export function signInquiryUrl(order: SignOrder | null): string {
  const query = new URLSearchParams({ sluzba: SIGN_SLUG });
  signParams(order).forEach((value, key) => query.set(key, value));
  return `/kontakt?${query}#poptavka`;
}

function signEditHref(order: SignOrder) {
  const query = signParams(order);
  return query.size ? `/reklama/${SIGN_SLUG}?${query}#zadani` : null;
}

export const printSignHref = signEditHref(printSign)!;

export function readSignOrder(params: Params): SignOrder {
  const single = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : "";
  };
  const material = single("material"), mount = single("montaz");
  const size = signSize(single("sirka"), single("vyska"));
  const meters = single("vzdalenost");
  const distance = /^\d{1,2}$/.test(meters) ? Number(meters) : null;
  const graphic = signGraphic(params);
  const white = single("bila"), supplier = single("deska"), delivery = single("predani");
  const mm = millimetres(single("tloustka"), graphic === "uv");
  return {
    graphic, material: option(materials, material) ? material : null,
    width: size ? String(size.w).replace(".", ",") : "", height: size ? String(size.h).replace(".", ",") : "",
    quantity: String(count(single("pocet")) || ""), thickness: String(mm || "").replace(".", ","),
    white: graphic === "uv" && option(whiteOptions, white) ? white : null,
    supplier: option(suppliers, supplier) ? supplier : null,
    delivery: option(deliveries, delivery) ? delivery : null,
    mount: !option(deliveries, delivery) && (mount === "ano" || mount === "ne") ? mount : null,
    distance: isDistance(distance) ? distance : null,
  };
}

export function signFields(params: Params) {
  const slugs = params.getAll("sluzba");
  if (slugs.length !== 1 || slugs[0] !== SIGN_SLUG ||
      ["produkt", "vyber", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo", "kalkulacka"]
        .some(key => params.has(key))) return null;

  const order = readSignOrder(params);
  const { graphic, material, mount, distance, quantity, thickness, white, supplier, delivery } = order;
  let description = "";
  if (graphic) description += `Grafika: ${graphics[graphic]}\n`;
  if (material) description += `Materiál: ${materials[material]}\n`;
  if (thickness) description += `Tloušťka ${thickness} mm.\n`;
  if (supplier) description += suppliers[supplier] + "\n";
  if (white) description += whiteOptions[white] + "\n";
  if (delivery) description += deliveries[delivery] + "\n";
  if (mount) description += `Montáž: ${mount}\n`;
  if (distance) description += `Čitelnost ze vzdálenosti ${distance} m\n`;
  return {
    description, rozmer: signSize(order.width, order.height)?.size ?? "", pocet: quantity,
    editHref: signEditHref(order),
    question: "Kde bude cedule a co na ní má být?",
    hint: delivery === "odber" || delivery === "doprava"
      ? "Popište motiv a místo použití." + (delivery === "doprava" ? " Připište adresu předání." : "")
      : "Napište město a text na ceduli. Pokud znáte podklad a výšku montáže, připište je. Třeba „plot u vjezdu, 1,5 m nad zemí“.",
    files: supplier === "vlastni" ? "Pošlete odkaz na fotky desky zepředu i z boku a připište hmotnost. Fotky můžete přiložit i k odpovědi na potvrzovací e-mail."
      : "Vyfoťte místo z pohledu zákazníka, třeba z protějšího chodníku. Vložte odkaz na fotku nebo ji přiložte k odpovědi na potvrzovací e-mail.",
  };
}
