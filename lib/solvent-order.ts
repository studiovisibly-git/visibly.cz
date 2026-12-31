import { printDimension, printSize } from "./print-size";
import { printPlannerLinks, type PlannerSource } from "./poptavka";
import { epsonPrint, rollLayout } from "./roll-layout";

const slug = "solventni-tisk";
export const solventMaterials = {
  folie: "Samolepicí fólie", papir: "Plakátový papír", plna: "Plná plachta", tapeta: "Tapeta",
};
export const solventFinishes = { mat: "Matná", lesk: "Lesklá", bez: "Bez laminace", poradit: "Poradit" };
export const solventDeliveries = { odber: "Odběr v Opavě", doprava: "Doprava", montaz: "S montáží" };

export type SolventConfig = {
  width: string;
  height: string;
  quantity: string;
  material: keyof typeof solventMaterials;
  finish: keyof typeof solventFinishes;
  delivery: keyof typeof solventDeliveries;
};

export const defaultSolvent: SolventConfig = {
  width: "240", height: "120", quantity: "1",
  material: "folie", finish: "poradit", delivery: "odber",
};

export function solventErrors({ width, height, quantity }: SolventConfig) {
  const w = printDimension(width), h = printDimension(height);
  return {
    width: (!w || w > 9999.9) && "Šířku zadejte od 0,1 do 9 999,9 cm s nejvýš jedním desetinným místem.",
    height: (!h || h > 9999.9) && "Výšku zadejte od 0,1 do 9 999,9 cm s nejvýš jedním desetinným místem.",
    quantity: (!/^\d{1,6}$/.test(quantity) || !Number(quantity)) && "Počet kusů zadejte celým číslem od 1 do 999 999.",
  };
}

function validOptions(input: Record<keyof SolventConfig, string>): input is SolventConfig {
  const { material, finish, delivery } = input;
  return Object.hasOwn(solventMaterials, material) && Object.hasOwn(solventDeliveries, delivery) &&
    (material === "folie" ? Object.hasOwn(solventFinishes, finish) : finish === "poradit");
}

export function solventOrder(config: SolventConfig, source: PlannerSource = "technologie") {
  const size = printSize(config.width, config.height);
  if (!size || !validOptions(config) || Object.values(solventErrors(config)).some(Boolean)) return null;
  const { w, h } = size;
  const count = Number(config.quantity);
  const params = new URLSearchParams({
    sirka: String(w), vyska: String(h), pocet: String(count),
    material: config.material, laminace: config.finish, predani: config.delivery,
  });
  return {
    w, h, count, size: size.size, ...rollLayout(w, h, count, epsonPrint),
    ...printPlannerLinks(slug, params, source),
  };
}

type Params = Pick<URLSearchParams, "getAll" | "has">;

function single(params: Params, key: string) {
  const values = params.getAll(key);
  return values.length === 1 ? values[0] : "";
}

function parse(params: Params) {
  if (["produkt", "vyber", "realizace", "misto", "mesto", "polep", "zadani", "kalkulacka", "tiskovina",
    "predmety", "oznaceni", "uchyceni", "rozsah", "skla", "plachty", "deska", "bila", "tloustka",
    "motivy", "umisteni", "plakat"].some(key => params.has(key))) return null;
  const config = {
    width: single(params, "sirka"), height: single(params, "vyska"), quantity: single(params, "pocet"),
    material: single(params, "material"), finish: single(params, "laminace"), delivery: single(params, "predani"),
  };
  if (!validOptions(config)) return null;
  const order = solventOrder(config, single(params, "zdroj") === "tisk" ? "tisk" : "technologie");
  return order ? { config, order } : null;
}

export function readSolventConfig(params: Params) {
  return params.has("sluzba") ? null : parse(params)?.config ?? null;
}

const laminate = {
  mat: "Matná laminace.", lesk: "Lesklá laminace.", bez: "Bez laminace.", poradit: "Prosím o radu s laminací.",
};
const handover = {
  odber: "Osobní odběr v Opavě.", doprava: "Prosím o nacenění dopravy.", montaz: "Prosím o nacenění dopravy i montáže.",
};
const details = {
  folie: "Na co fólii nalepíte a jak dlouho tam má vydržet?",
  papir: "Budou plakáty viset v rámu, ve výloze, nebo venku na výlepové ploše?",
  plna: "Kam plachtu pověsíte a jak ji chcete uchytit?",
  tapeta: "Jaký povrch má stěna a kde jsou na ní okna nebo dveře?",
};

export function solventFields(params: Params) {
  if (single(params, "sluzba") !== slug) return null;
  const parsed = parse(params);
  if (!parsed) return null;
  const { config: { material, finish, delivery }, order } = parsed;
  // Do zadání patří rozměr hotového motivu. Dělení role ověříme ve výrobě.
  return {
    editHref: order.editHref,
    rozmer: order.size, pocet: String(order.count),
    description: [
      `Solventní tisk – ${solventMaterials[material]}.`,
      ...(material === "folie" ? [laminate[finish]] : []),
      handover[delivery],
    ].join("\n") + "\n",
    question: "Co máme vytisknout a kam tisk přijde?",
    hint: details[material] + (delivery === "odber" ? "" : delivery === "montaz" ? " Připište adresu montáže." : " Připište adresu dodání."),
    files: "Vložte odkaz na motiv nebo fotku místa. Soubory můžete poslat i v odpovědi na potvrzovací e-mail.",
  };
}
