import { bannerBatch, type BannerLine } from "./banner-batch";
import { defaultBanner } from "./banner-order";

type Params = Pick<URLSearchParams, "getAll" | "has">;
const conflicts = ["sirka", "vyska", "pocet", "umisteni", "material", "uchyceni", "roztec",
  "predani", "vzdalenost", "mesto", "misto", "lokalita", "produkt", "realizace", "vyber",
  "predmety", "polep", "zadani", "kalkulacka", "tiskovina", "pobocky"];

// Název pobočky ani vlastní motiv nepatří do adresy, analytiky nebo serverových logů.
// V prohlížeči bez sessionStorage lze rozpis přenést při navigaci uvnitř aplikace.
const memory = new Map<string, string>();
const prefix = "visibly:plachty:";
export const editBannerHref = (id: string) => "/tisk/bannery-a-plachty?plachty=" + id + "#cena";
export const bannerInquiryHref = (id: string) => "/kontakt?sluzba=bannery-a-plachty&plachty=" + id + "#poptavka";
export const regionalBannerHref = "/tisk/bannery-a-plachty?vzor=kraj#cena";

// Veřejný vzor nesmí přepsat vlastní zadání ani doplnit město do cizího rozpisu.
export function readBannerPreset(params: Params): BannerLine[] | null {
  const keys = params.getAll("vzor");
  if (keys.length !== 1 || keys[0] !== "kraj" || params.has("plachty") || params.has("sluzba") ||
      conflicts.some(key => params.has(key))) return null;
  return regionalBanners();
}

export function regionalBanners(): BannerLine[] {
  return [
    { branch: "Krnov", config: {
      ...defaultBanner, width: "300", quantity: "2", spacing: "poradit", delivery: "doprava",
    } },
    { branch: "Havířov", config: {
      ...defaultBanner, width: "400", height: "200", place: "fasada", spacing: "poradit", delivery: "montaz",
    } },
  ];
}

export function saveBannerDraft(id: string, lines: readonly BannerLine[]) {
  const json = JSON.stringify(lines.map(({ config, branch }) => ({ config, branch })));
  memory.set(id, json);
  try { sessionStorage.setItem(prefix + id, json); } catch { /* jen do opuštění aplikace */ }
}

export function readBannerDraft(params: Params, editing = false) {
  const ids = params.getAll("plachty");
  const services = params.getAll("sluzba");
  if (ids.length !== 1 || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(ids[0]) ||
      (editing ? services.length > 0 : services.length !== 1 || services[0] !== "bannery-a-plachty") ||
      conflicts.some(key => params.has(key))) return null;

  const id = ids[0];
  try {
    const raw = memory.get(id) ?? sessionStorage.getItem(prefix + id);
    if (!raw) return null;
    const lines: BannerLine[] = JSON.parse(raw);
    if (!Array.isArray(lines)) return null;
    // Při návratu k rozpracovanému řádku lze ještě opravovat čísla.
    // Kontakt vždy ověřuje celý rozpis včetně rozměrů a počtů.
    if (editing) {
      const check = lines.map(({ branch, config }) => {
        if (![config.width, config.height, config.quantity].every(v => typeof v === "string")) throw Error();
        return { branch, config: { ...config, width: "1", height: "1", quantity: "1" } };
      });
      if (!bannerBatch(check)) return null;
    } else if (!bannerBatch(lines)) return null;
    return { id, lines };
  } catch { return null; }
}
