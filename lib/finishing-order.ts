export const qrSizes = {
  vizitka: [15, 20, 25, 30],
  etiketa: [20, 25, 30, 50],
  plakat: [30, 50, 80],
} as const;

const cuts = {
  lem: "Výřez po obrysu s bílým lemem.",
  tesne: "Těsný řez kolem motivu bez bílého lemu.",
  pripravit: "Prosím o přípravu ořezové cesty pro výřez po obrysu.",
};

type Product = keyof typeof qrSizes;
type Params = Pick<URLSearchParams, "get" | "has" | "getAll">;
export type Finishing =
  | { key: "qr"; value: number; description: string }
  | { key: "vyrez"; value: keyof typeof cuts; description: string };

/** Průvodce předává vždy právě jednu volbu. Volný text z URL nepřebíráme. */
export function readFinishing(params: Params, product: Product): Finishing | null {
  const qr = params.getAll("qr");
  const cut = params.getAll("vyrez");
  if (qr.length + cut.length !== 1) return null;
  if (qr.length) {
    const value = qrSizes[product].find(size => String(size) === qr[0]);
    return value ? { key: "qr", value, description: `QR kód ${value} × ${value} mm včetně ochranného okraje.` } : null;
  }
  const value = cut[0];
  if (product !== "etiketa" || (value !== "lem" && value !== "tesne" && value !== "pripravit")) return null;
  return { key: "vyrez", value, description: cuts[value] };
}

// Z Průvodce přichází rozměr nebo zpracování. Ukázková série patří jen samostatnému konfigurátoru.
export const guideStickerDefaults = { designs: "1", pieces: "1" } as const;
export const guideCardDefaults = { people: "1", perPerson: "1", sides: "1", finish: "bez" } as const;

export function sampleLabelSize(side: number) {
  return { width: String(side + 20), height: String(side + 10) };
}

// Do kruhové etikety se musí vejít i úhlopříčka kódu. U vlastního obrysu
// jde o nutnou podmínku, přesné umístění závisí na dodané grafice.
function finishingFits(choice: Finishing, w: number, h: number, shape?: string | null) {
  if (choice.key === "vyrez") return shape === "obrys";
  return shape === "kruh" ? w > choice.value * Math.SQRT2 : Math.min(w, h) > choice.value;
}

export function finishingHref(
  order: { w: number; h: number; href: string } | null,
  choice: Finishing | null, shape?: string,
) {
  if (!order || !choice) return order?.href;
  if (!finishingFits(choice, order.w, order.h, shape)) return;
  return order.href.replace("#poptavka", `&${choice.key}=${choice.value}#poptavka`);
}

/** Přidáváme jen k již ověřené objednávce daného produktu ve formuláři. */
export function finishingBrief(params: Params) {
  if (params.getAll("sluzba").length !== 1 || ["vyber", "produkt", "realizace"].some(key => params.has(key)) ||
      ["sirka", "vyska", "tvar", "motivy", "pocet"].some(key => params.getAll(key).length > 1)) return "";
  const service = params.get("sluzba");
  const product = service === "samolepky-a-folie" ? "etiketa" : service === "plakaty" ? "plakat" :
    service === "tiskoviny" && params.get("tiskovina") === "vizitky" ? "vizitka" : null;
  if (!product || params.getAll("tiskovina").length !== (product === "vizitka" ? 1 : 0)) return "";
  const choice = readFinishing(params, product);
  if (!choice) return "";
  const shape = params.get("tvar");
  if (product === "etiketa" ? !["obdelnik", "kruh", "obrys"].includes(shape ?? "") : shape !== null) return "";
  const w = Number(params.get("sirka")?.replace(",", "."));
  const h = shape === "kruh" ? w : Number(params.get("vyska")?.replace(",", "."));
  if (!w || !h || !finishingFits(choice, w, h, shape)) return "";
  return choice.description + "\n";
}
