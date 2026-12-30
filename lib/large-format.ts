import { agfa, epson, epsonPrint, rollLayout } from "./roll-layout";
import { printSize } from "./print-size";
import { bannerConfigHref, defaultBanner } from "./banner-order";

export const rollMaterials = {
  plna: "Plná plachta",
  sitovina: "Síťovina",
  folie: "Samolepicí fólie",
  papir: "Plakátový papír",
} as const;
export type RollMaterial = keyof typeof rollMaterials;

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
  return {
    ...size, count, material, roll, ...rollLayout(w, h, count, roll === epson ? epsonPrint : roll),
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
