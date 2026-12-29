export const PHOTO_SLUG = "tisk-fotoobrazu";

export const photoFinishes = {
  "na-ramu": "Plátno na rámu",
  "do-ramu": "Fotka do rámu",
};
export type PhotoFinish = keyof typeof photoFinishes;

function validFinish(value: unknown): value is PhotoFinish {
  return typeof value === "string" && Object.hasOwn(photoFinishes, value);
}

export type PhotoOrder = {
  finish?: PhotoFinish;
  width: string;
  height: string;
  count: string;
  original: boolean;
  cropX: number;
  cropY: number;
  zoom: number;
  ppi: number | null;
};

function integer(value: string | null, min: number, max: number): number | null {
  if (typeof value !== "string" || !/^\d{1,5}$/.test(value)) return null;
  const n = Number(value);
  return n >= min && n <= max ? n : null;
}

export const photoCm = (value: string | null) => integer(value, 10, 200);
export const photoCount = (value: string | null) => integer(value, 1, 9999);

function validCrop(x: number, y: number, zoom: number) {
  return [x, y].every(n => Number.isInteger(n) && n >= 0 && n <= 100)
    && Number.isInteger(zoom) && zoom >= 100 && zoom <= 250;
}

/** Do kontaktu předáváme nastavení náhledu. Fotka i její název zůstávají v prohlížeči. */
export function photoInquiryUrl(order: PhotoOrder | null): string {
  const query = new URLSearchParams({ sluzba: PHOTO_SLUG });
  if (order) {
    const width = photoCm(order.width), height = photoCm(order.height), count = photoCount(order.count);
    if (width && height && count) {
      query.set("sirka", String(width));
      query.set("vyska", String(height));
      query.set("pocet", String(count));
      if (validFinish(order.finish)) query.set("provedeni", order.finish);
      if (order.original === true && validCrop(order.cropX, order.cropY, order.zoom)) {
        query.set("original", "1");
        query.set("x", String(order.cropX));
        query.set("y", String(order.cropY));
        query.set("zoom", String(order.zoom));
        const ppi = typeof order.ppi === "number" ? Math.round(order.ppi) : 0;
        if (ppi > 0 && ppi <= 99999) query.set("ppi", String(ppi));
      }
    }
  }
  return `/kontakt?${query}#poptavka`;
}

export function photoFields(params: Pick<URLSearchParams, "get" | "getAll" | "keys">) {
  if (params.get("sluzba") !== PHOTO_SLUG) return null;
  for (const key of params.keys()) {
    if (/^(utm_|gclid$|fbclid$)/.test(key)) continue;
    if (!["sluzba", "sirka", "vyska", "pocet", "provedeni", "original", "x", "y", "zoom", "ppi"].includes(key)
        || params.getAll(key).length !== 1) return null;
  }

  const finish = params.get("provedeni");
  if (finish !== null && !validFinish(finish)) return null;
  const width = photoCm(params.get("sirka")), height = photoCm(params.get("vyska")), count = photoCount(params.get("pocet"));
  const configured = width && height && count;
  const series = configured && count > 1;
  const x = integer(params.get("x"), 0, 100), y = integer(params.get("y"), 0, 100);
  const zoom = integer(params.get("zoom"), 100, 250), ppi = integer(params.get("ppi"), 1, 99999);
  const original = configured && params.get("original") === "1" && x !== null && y !== null && zoom !== null;

  const rozmer = configured ? `${width} × ${height} cm` : "";
  let description = "";
  if (configured) description = series ? "Prosím o nacenění série fotoobrazů.\n" : "Prosím o nacenění fotoobrazu.\n";
  if (configured && finish) description += photoFinishes[finish] + ".\n";
  if (original) {
    description += `Výřez vlastní fotky pro ${rozmer} – ${x} % zleva, ${y} % shora, přiblížení ${zoom} %.\n`;
    if (ppi) description += `Rozlišení po ořezu přibližně ${ppi} PPI.\n`;
  }

  return {
    rozmer, pocet: configured ? String(count) : "", description,
    question: series ? "Jakou sérii fotoobrazů potřebujete?" : "Jaký fotoobraz potřebujete?",
    hint: series ? "Připište, kolik různých motivů chcete a kolik kusů od každého."
      : !configured || !finish ? "Přejete si plátno na rámu, nebo fotku do rámu? Pokud váháte, poradíme vám."
      : finish === "do-ramu" ? "Pokud už máte rám, zkontrolujte rozměr podle původní fotky uvnitř."
      : "Napište, kam obraz přijde a co má na fotce zůstat i po ořezu.",
    files: (original ? "Fotka z náhledu se neodesílá. " : "") +
      "Vložte odkaz na originál v plném rozlišení nebo na složku s fotkami. Soubory můžete přiložit i k odpovědi na potvrzovací e-mail.",
  };
}
