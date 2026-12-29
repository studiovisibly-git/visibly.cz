export const AGENCY_SLUG = "pro-agentury";
export const agencyPriceUrl = `/kontakt?sluzba=${AGENCY_SLUG}&rezim=cenik#poptavka`;

export const agencyProducts = {
  bannery: "Bannery a plachty",
  folie: "Fólie a samolepky",
  plakaty: "Plakáty",
  desky: "Tisk na desky",
  tiskoviny: "Tiskoviny",
  pos: "POS materiály",
  jine: "Jiný tisk",
};

export type AgencyProduct = keyof typeof agencyProducts;

export const agencyMaterials: Record<AgencyProduct, Record<string, string>> = {
  bannery: { plny: "Plný banner", mesh: "Síťovina (mesh)" },
  folie: { monomer: "Monomerní fólie", polymer: "Polymerní fólie", lita: "Litá fólie" },
  plakaty: { vylep: "Plakátový papír na výlep", matny: "Silnější matný papír", foto: "Fotopapír" },
  desky: { dibond: "Dibond", pvc: "Pěněné PVC", plexi: "Plexisklo" },
  tiskoviny: { ofset: "Nenatíraný papír", matny: "Matná křída", lesk: "Lesklá křída", pevny: "Pevný papír na vizitky" },
  pos: { karton: "Karton", papir: "Papír" },
  jine: {},
};

export const agencyFinishes: Record<AgencyProduct, Record<string, string>> = {
  bannery: { orez: "Ořez na rozměr", "lem-oka": "Zpevněný lem a oka", tunely: "Tunely na zavěšení" },
  folie: { role: "V roli", archy: "Násek na archu", kusy: "Výřez po kusech", lamino: "Laminace a výřez" },
  plakaty: { rovne: "Ořez a balení naplocho", role: "Ořez a stočení do role" },
  desky: { orez: "Ořez na rozměr", otvory: "Otvory pro montáž", tvar: "Výřez do tvaru" },
  tiskoviny: { orez: "Ořez na formát", sklad: "Skládání", lamino: "Laminace", vazba: "Vazba" },
  pos: { vysek: "Výsek", sestaveni: "Sestavení", sady: "Kompletace sad" },
  jine: { tisk: "Pouze tisk", domluva: "Dokončení podle zadání" },
};

export const agencyArtwork = {
  pdf: "Hotové tiskové PDF",
  kontrola: "Potřebujeme zkontrolovat data",
  pozdeji: "Data dodáme později",
};

export const agencyDelivery = {
  opava: "Vyzvednutí v Opavě",
  agentura: "Doručit do agentury",
  klient: "Přímo klientovi v neutrálním balení",
  pobocky: "Rozdělit na více adres",
};

export type AgencyArtwork = keyof typeof agencyArtwork;
export type AgencyDelivery = keyof typeof agencyDelivery;

export type AgencyOrder = {
  product: AgencyProduct | null;
  material: string | null;
  width: string;
  height: string;
  quantity: string;
  motifs: string;
  finish: string | null;
  artwork: AgencyArtwork | null;
  date: string;
  delivery: AgencyDelivery | null;
};

export const emptyAgencyOrder: AgencyOrder = {
  product: null, material: null, width: "", height: "", quantity: "", motifs: "",
  finish: null, artwork: null, date: "", delivery: null,
};

export const agencyExample: AgencyOrder = {
  product: "bannery", material: "plny", width: "3000", height: "1000", quantity: "6",
  motifs: "2", finish: "lem-oka", artwork: "pdf", date: "", delivery: "pobocky",
};
const exampleSplit = "Motiv 1 – Ostrava 4 ks, motiv 2 – Opava 2 ks.";
export function outdatedSplit(description: string, quantity: string) {
  const count = quantity.trim().match(/^(\d+)\s*(?:ks|kusů|kusy)?$/i);
  return !!count && Number(count[1]) !== Number(agencyExample.quantity) && description.includes(exampleSplit);
}

export const splitAgencyHref = `/kontakt?sluzba=${AGENCY_SLUG}&ukazka=ostrava-opava#poptavka`;

export function agencyCount(value: string) {
  return typeof value === "string" && /^[1-9]\d{0,6}$/.test(value) ? Number(value) : null;
}

export function agencyDimension(value: string) {
  return typeof value === "string" && /^[1-9]\d{0,5}$/.test(value) ? Number(value) : null;
}

export function agencyDate(value: string) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) return null;
  const day = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== value) return null;
  return value.split("-").reverse().join(". ");
}

function choice<K extends string>(labels: Record<K, string>, value: unknown): K | null {
  return typeof value === "string" && Object.hasOwn(labels, value) ? value as K : null;
}

/** Do odkazu patří pouze zvolené parametry výroby. Kontakty a odkaz na data přijdou až do formuláře. */
function agencyParams(order: AgencyOrder | null) {
  const params = new URLSearchParams({ sluzba: AGENCY_SLUG });
  if (order) {
    const { width, height, quantity, motifs, date } = order;
    const product = choice(agencyProducts, order.product);
    const material = product && choice(agencyMaterials[product], order.material);
    const finish = product && choice(agencyFinishes[product], order.finish);
    const artwork = choice(agencyArtwork, order.artwork);
    const delivery = choice(agencyDelivery, order.delivery);
    const count = agencyCount(quantity), designs = agencyCount(motifs);
    if (product) params.set("tisk", product);
    if (material) params.set("material", material);
    if (agencyDimension(width) && agencyDimension(height)) {
      params.set("sirka", width);
      params.set("vyska", height);
    }
    if (count) params.set("pocet", quantity);
    if (designs && (!count || designs <= count)) params.set("motivy", motifs);
    if (finish) params.set("dokonceni", finish);
    if (artwork) params.set("data", artwork);
    if (agencyDate(date)) params.set("termin", date);
    if (delivery) params.set("predani", delivery);
  }
  return params;
}

export function agencyInquiryUrl(order: AgencyOrder | null) {
  return `/kontakt?${agencyParams(order)}#poptavka`;
}

const printKeys = ["tisk", "material", "sirka", "vyska", "pocet", "motivy", "dokonceni", "data", "termin", "predani"];

export function agencyFields(params: Pick<URLSearchParams, "get" | "getAll" | "keys" | "has">) {
  if (params.get("sluzba") !== AGENCY_SLUG) return null;
  const example = params.get("ukazka") === "ostrava-opava";
  const allowed = example ? ["sluzba", "ukazka"] : ["sluzba", "rezim", ...printKeys];
  for (const key of params.keys()) {
    if (/^(utm_|gclid$|fbclid$)/.test(key)) continue;
    if (params.getAll(key).length !== 1 || !allowed.includes(key)) return null;
  }
  // Jen výslovná volba ukázky přenese i rozpis zásilek. Vlastní objednávka ho nikdy nezdědí.
  if (example) params = agencyParams(agencyExample);
  if (params.has("rezim")) {
    if (params.get("rezim") !== "cenik" || printKeys.some(key => params.has(key))) return null;
    return {
      priceList: true,
      description: "Prosím o partnerský ceník.\n",
      rozmer: "", pocet: "", termin: "",
      question: "Co pro klienty tisknete nejčastěji?",
      hint: "Připište obvyklé formáty, počty kusů a jak často tisk zadáváte.",
      files: "Ceník pošleme vám do agentury. Tisková data zatím nepotřebujeme.",
    };
  }
  const product = choice(agencyProducts, params.get("tisk"));
  const material = product && choice(agencyMaterials[product], params.get("material"));
  const finish = product && choice(agencyFinishes[product], params.get("dokonceni"));
  const artwork = choice(agencyArtwork, params.get("data"));
  const delivery = choice(agencyDelivery, params.get("predani"));
  const quantity = agencyCount(params.get("pocet") ?? "");
  const motifs = agencyCount(params.get("motivy") ?? "");
  const width = agencyDimension(params.get("sirka") ?? "");
  const height = agencyDimension(params.get("vyska") ?? "");

  let description = product ? agencyProducts[product] + "\n" : "";
  if (product && material) description += `Materiál – ${agencyMaterials[product][material]}\n`;
  if (motifs && (!quantity || motifs <= quantity)) description += `Počet motivů – ${motifs}\n`;
  if (product && finish) description += `Dokončení – ${agencyFinishes[product][finish]}\n`;
  if (artwork) description += agencyArtwork[artwork] + "\n";
  if (delivery) description += `Předání – ${agencyDelivery[delivery]}\n`;
  if (example) description += exampleSplit + " Prosím o neutrální balení.\n";

  return {
    priceList: false, description,
    rozmer: width && height ? `${width} × ${height} mm` : "",
    pocet: quantity ? String(quantity) : "",
    termin: agencyDate(params.get("termin") ?? "") ?? "",
    question: "Co máme pro vašeho klienta vytisknout?",
    hint: example ? "Rozpis upravte podle svých poboček. Přesné adresy stačí dodat později."
      : delivery === "pobocky"
      ? "Připište počty kusů pro jednotlivé pobočky. Přesné adresy stačí dodat později."
      : material ? "U více motivů připište počty kusů od každého. Klienta nemusíte jmenovat."
      : "Připište, kam tisk přijde. Podle toho doporučíme materiál. Klienta nemusíte jmenovat.",
    files: "Vložte odkaz na tiskové PDF nebo ho pošlete v odpovědi na potvrzovací e-mail. Náhledy i změny domlouváme s vámi.",
  };
}
