import { printSize } from "./print-size";
import { bannerConfigHref, defaultBanner } from "./banner-order";

export const rollMaterials = {
  plna: "Plná plachta",
  sitovina: "Síťovina",
  folie: "Samolepicí fólie",
  papir: "Plakátový papír",
} as const;
export type RollMaterial = keyof typeof rollMaterials;

// Modelové stroje podle /technologie/rolovy-uv-tisk a /technologie/solventni-tisk.
// Šířka role ještě neurčuje využitelnou šířku ani dostupnost konkrétního materiálu.
const agfa = { machine: "Agfa", widthMm: 3200 } as const;
const epson = { machine: "Epson", widthMm: 1626 } as const;
const rolls = { plna: agfa, sitovina: agfa, folie: epson, papir: epson } as const;

export function largeFormatCount(quantity: string) {
  return /^\d{1,6}$/.test(quantity) ? Number(quantity) : 0;
}

function materialKey(key: string | null): key is RollMaterial {
  return key !== null && Object.hasOwn(rollMaterials, key);
}

function productLink(material: RollMaterial, w: number, h: number, count: number) {
  const width = Math.round(w * 10), height = Math.round(h * 10);
  const mm = `sirka=${width}&vyska=${height}&pocet=${count}`;
  if (material === "folie") {
    return Math.max(width, height) <= 9999
      ? { href: `/tisk/samolepky-a-folie?${mm}#serie`, label: "Vybrat tvar a počet motivů" } : null;
  }
  if (material === "papir") {
    return Math.max(width, height) <= 99999
      ? { href: `/tisk/plakaty?${mm}#formaty`, label: "Vybrat papír a další formáty" } : null;
  }
  if (count > 9999) return null;
  const href = bannerConfigHref({
    ...defaultBanner, width: String(w), height: String(h), quantity: String(count), material,
    place: material === "sitovina" ? "leseni" : "plot", finish: "poradit",
  });
  return { href, label: "Vybrat uchycení a předání" };
}

export function largeFormat(width: string, height: string, quantity: string, material: string | null) {
  const size = printSize(width, height);
  const count = largeFormatCount(quantity);
  if (!size || !materialKey(material) || !count) return null;
  const { w, h } = size;
  const roll = rolls[material];
  // Počítáme v celých mm, aby např. 3 × 162,6 cm nevyžadovalo čtvrtý díl.
  const widthMm = Math.round(w * 10), heightMm = Math.round(h * 10);
  const sqm = widthMm * heightMm * count / 1e6;
  const columns = Math.ceil(widthMm / roll.widthMm), rows = Math.ceil(heightMm / roll.widthMm);
  const panels = Math.min(columns, rows);
  // Při stejném počtu dílů volíme kratší spoj, jediný kus otočíme užší stranou napříč.
  const vertical = panels === 1 ? w <= h : columns < rows || (columns === rows && w >= h);
  const acrossMm = vertical ? widthMm : heightMm;
  return {
    ...size, count, material, roll, panels, vertical, atLimit: acrossMm === panels * roll.widthMm,
    total: sqm < .01 ? "< 0,01" : sqm.toLocaleString("cs-CZ", { maximumFractionDigits: 2 }),
    href: size.href.replace("#poptavka", `&pocet=${count}&material=${material}#poptavka`),
    product: productLink(material, w, h, count),
  };
}

type Params = Pick<URLSearchParams, "get" | "has" | "getAll">;

export function largeFormatFields(params: Params) {
  if (params.get("sluzba") !== "velkoformatovy-tisk" ||
      ["produkt", "vyber", "realizace", "tiskovina", "umisteni", "uchyceni", "motivy", "plakat"].some(k => params.has(k)) ||
      ["sluzba", "sirka", "vyska", "pocet", "material"].some(k => params.getAll(k).length > 1)) return null;
  const w = params.get("sirka") ?? "", h = params.get("vyska") ?? "";
  if (!params.has("material") && !params.has("pocet")) {
    const size = printSize(w, h);
    return size ? { rozmer: size.size, pocet: "", description: "" } : null;
  }
  const order = largeFormat(w, h, params.get("pocet") ?? "", params.get("material"));
  // Předběžný počet dílů ani vypočtený součet nejsou závazným výrobním zadáním.
  return order ? {
    rozmer: order.size, pocet: String(order.count),
    description: `Velkoformátový tisk – ${rollMaterials[order.material]}.\n`,
  } : null;
}
