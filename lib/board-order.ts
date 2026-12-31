import { printDimension, printSize } from "./print-size";
import { printPlannerLinks, type PlannerSource } from "./poptavka";

const slug = "uv-tisk-na-desky";
export const boardMaterials = {
  dibond: "Dibond", plexi: "Plexisklo", pvc: "Pěněné PVC", sklo: "Sklo", drevo: "Dřevo", poradit: "Poradit",
};
export const whiteOptions = { ano: "S bílou", ne: "Bez bílé", poradit: "Poradit" };
export const suppliers = { visibly: "Visibly", vlastni: "Dodám vlastní" };
export const deliveries = { odber: "Odběr v Opavě", doprava: "Doprava", montaz: "S montáží" };
export type BoardMaterial = Exclude<keyof typeof boardMaterials, "poradit">;
export type BoardConfig = {
  width: string;
  height: string;
  thickness: string;
  quantity: string;
  material: keyof typeof boardMaterials;
  white: keyof typeof whiteOptions;
  supplier: keyof typeof suppliers;
  delivery: keyof typeof deliveries;
};

export const defaultBoard: BoardConfig = {
  width: "120", height: "80", thickness: "", quantity: "1",
  material: "dibond", white: "poradit", supplier: "visibly", delivery: "odber",
};

// Čárka i tečka, měříme hotový rozměr v cm. Tloušťku může doporučit výroba.
export function boardErrors({ width, height, thickness, quantity }: BoardConfig) {
  const w = printDimension(width), h = printDimension(height), mm = printDimension(thickness);
  return {
    width: (!w || w > 9999.9) && "Šířku zadejte od 0,1 do 9 999,9 cm s nejvýš jedním desetinným místem.",
    height: (!h || h > 9999.9) && "Výšku zadejte od 0,1 do 9 999,9 cm s nejvýš jedním desetinným místem.",
    thickness: thickness !== "" && (!mm || mm > 45) &&
      "Pro přímý tisk zadejte tloušťku od 0,1 do 45 mm s nejvýš jedním desetinným místem. Pokud ji neznáte, nechte pole prázdné.",
    quantity: (!/^\d{1,6}$/.test(quantity) || !Number(quantity)) && "Počet kusů zadejte celým číslem od 1 do 999 999.",
  };
}

function known<T extends string>(choices: Record<T, string>, value: string): value is T {
  return typeof value === "string" && Object.hasOwn(choices, value);
}

// Agfa Anapurna M2050i. Tisk přes okraj má užší záběr. Délku posuzujeme
// podle standardních stolů. Rozměr sám nepotvrdí vhodnost konkrétní desky.
function fitMessage(w: number, h: number, own: boolean) {
  const across = Math.min(w, h);
  const long = Math.max(w, h);
  if (across > 205 || long > 320) {
    const limit = across > 205 ? "Obě strany přesahují tiskovou šířku 205 cm."
      : "Delší strana přesahuje délku stolů 320 cm.";
    return limit + (own ? " Než desku přivezete, domluvíme s vámi možný postup."
      : " Prověříme rozdělení na menší díly.");
  }
  const note = across > 199 ? "Pro tisk až do kraje ověříme řešení v dílně. Bez okrajů tiskneme do šířky 199 cm."
    : "Kratší strana se vejde do tiskové šířky i bez okrajů.";
  return (w > 205 || (w > 199 && h <= 199) ? "Při tisku můžeme motiv otočit. " : "") + note;
}

export function boardOrder(config: BoardConfig, source: PlannerSource = "technologie") {
  const { material, white, supplier, delivery, thickness } = config;
  const size = printSize(config.width, config.height);
  if (!size || Object.values(boardErrors(config)).some(Boolean) ||
      !known(boardMaterials, material) || !known(whiteOptions, white) ||
      !known(suppliers, supplier) || !known(deliveries, delivery)) return null;
  const { w, h } = size;
  const count = Number(config.quantity);
  const mm = printDimension(thickness);
  // Zaokrouhlit až za celou sérii, v celých milimetrech.
  const sqm = Math.round(w * 10) * Math.round(h * 10) * count / 1e6;
  const total = sqm < .01 ? "< 0,01" : sqm.toLocaleString("cs-CZ", { maximumFractionDigits: 2 });
  const params = new URLSearchParams({
    sirka: String(w), vyska: String(h), pocet: String(count), tloustka: mm ? String(mm) : "poradit",
    material, bila: white, deska: supplier, predani: delivery,
  });
  return {
    w, h, count, mm, size: size.size, total, fit: fitMessage(w, h, supplier === "vlastni"),
    ...printPlannerLinks(slug, params, source),
  };
}

// Z velkoformátu přichází pouze rozměr a náklad. Podklad zatím zákazník nevybral.
export function boardFromFormat(width: string, height: string, quantity: string) {
  const config: BoardConfig = { ...defaultBoard, material: "poradit", width, height, quantity };
  const order = boardOrder(config);
  const errors = boardErrors(config);
  return { order, errors: [errors.width, errors.height, errors.quantity] };
}

type Params = Pick<URLSearchParams, "getAll" | "has">;

function single(params: Params, key: string) {
  const values = params.getAll(key);
  return values.length === 1 ? values[0] : "";
}

function parse(params: Params) {
  if (["produkt", "vyber", "realizace", "misto", "mesto", "polep", "zadani", "kalkulacka", "tiskovina",
    "predmety", "oznaceni", "uchyceni", "rozsah", "skla"].some(key => params.has(key))) return null;
  const material = single(params, "material"), white = single(params, "bila");
  const supplier = single(params, "deska"), delivery = single(params, "predani");
  const thickness = single(params, "tloustka");
  if (!thickness || !known(boardMaterials, material) || !known(whiteOptions, white) ||
      !known(suppliers, supplier) || !known(deliveries, delivery)) return null;
  const config = {
    width: single(params, "sirka"), height: single(params, "vyska"), quantity: single(params, "pocet"),
    thickness: thickness === "poradit" ? "" : thickness, material, white, supplier, delivery,
  };
  const order = boardOrder(config, single(params, "zdroj") === "tisk" ? "tisk" : "technologie");
  return order ? { config, order } : null;
}

export function readBoardConfig(params: Params) {
  return params.has("sluzba") ? null : parse(params)?.config ?? null;
}

export function boardFields(params: Params) {
  if (single(params, "sluzba") !== slug) return null;
  const parsed = parse(params);
  if (!parsed) return null;
  const { config: { material, white, supplier, delivery }, order } = parsed;
  const clear = material === "plexi" || material === "sklo";
  const own = supplier === "vlastni";
  return {
    editHref: order.editHref,
    rozmer: order.size, pocet: String(order.count),
    description: [
      material === "poradit" ? (own ? "Druh desky potřebuji ověřit." : "Materiál si nechám doporučit.")
        : `UV tisk na desku – ${boardMaterials[material]}.`,
      own ? "Dodám vlastní desku." : "Prosím o nabídku včetně desky.",
      order.mm ? `Tloušťka ${String(order.mm).replace(".", ",")} mm.` : (own ? "Tloušťku ještě upřesním." : "Tloušťku si nechám doporučit."),
      white === "poradit" ? "Prosím o radu s krycí bílou." : white === "ano" ? "Tisk s krycí bílou." : "Tisk bez krycí bílé.",
      delivery === "odber" ? "Osobní odběr v Opavě." : delivery === "doprava" ? "Prosím o nacenění dopravy." : "Prosím o nacenění dopravy a montáže.",
    ].join("\n") + "\n",
    question: "Co máme na desku vytisknout?",
    hint: (clear ? "Popište motiv a připište, ze které strany se na něj budete dívat." : "Popište motiv a místo použití.") +
      (delivery === "odber" ? "" : " Doplňte adresu předání."),
    files: own ? "Pomůže nám fotka desky zepředu i z boku a údaj o hmotnosti. Fotky můžete přiložit i k odpovědi na potvrzovací e-mail."
      : "Přiložte odkaz na grafiku nebo fotku místa. Soubory můžete poslat i v odpovědi na potvrzovací e-mail.",
  };
}
