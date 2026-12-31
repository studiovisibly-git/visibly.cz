import type { SolventConfig } from "./solvent-order";

export type Film = "rezana" | "mlecna" | "tistena" | "perforovana";
export type OstravaFilm = Exclude<Film, "perforovana">;
export const filmLabels: Record<Film, string> = {
  rezana: "Řezaná grafika",
  mlecna: "Mléčná fólie",
  tistena: "Tištěná fólie",
  perforovana: "Perforovaná fólie",
};

export type PaneInput = { width: string; height: string; count: string };
export type StorefrontOptions = Partial<Pick<SolventConfig, "finish" | "delivery">>;
const finishes = {
  mat: "Matná laminace.", lesk: "Lesklá laminace.", bez: "Bez laminace.", poradit: "Prosím o radu s laminací.",
} satisfies Record<SolventConfig["finish"], string>;
const deliveries = {
  odber: "Osobní odběr v Opavě.", doprava: "Prosím o nacenění dopravy.", montaz: "Prosím o nacenění dopravy i montáže.",
} satisfies Record<SolventConfig["delivery"], string>;

const groupIds = "ABCDEF";
export const MAX_PANE_GROUPS = groupIds.length;

function isFilm(value: string | null): value is Film {
  return value !== null && Object.hasOwn(filmLabels, value);
}

function isOstravaFilm(value: string | null): value is OstravaFilm {
  return value === "rezana" || value === "mlecna" || value === "tistena";
}

export function paneValue(field: keyof PaneInput, value: string) {
  if (field === "count") return /^\d{1,3}$/.test(value) ? Number(value) : 0;
  if (!/^\d{1,3}([.,]\d)?$/.test(value)) return 0;
  const cm = Number(value.replace(",", "."));
  return cm >= 1 && cm <= 999 ? cm : 0;
}

function parsePane(input: PaneInput) {
  const width = paneValue("width", input.width);
  const height = paneValue("height", input.height);
  const count = paneValue("count", input.count);
  return width && height && count ? { width, height, count } : null;
}

export function storefrontInquiry(film: Film | null, panes: PaneInput[], options: StorefrontOptions = {}) {
  return windowInquiry(film, panes, new URLSearchParams({ sluzba: "polepy-vyloh" }), options);
}

export function ostravaWindowInquiry(film: OstravaFilm | null, panes: PaneInput[] = []) {
  const query = new URLSearchParams({ sluzba: "polepy-ostrava", polep: "vyloha" });
  return windowInquiry(isOstravaFilm(film) ? film : null, panes, query);
}

function windowInquiry(film: Film | null, panes: PaneInput[], query: URLSearchParams, options: StorefrontOptions = {}) {
  const invalid: number[] = [];
  const groups: string[] = [];
  let count = 0;
  let squareMillimetres = 0;
  panes.forEach((input, index) => {
    if (!input.width && !input.height && (!input.count || input.count === "1")) return;
    const pane = parsePane(input);
    if (!pane || index >= MAX_PANE_GROUPS) {
      invalid.push(index);
      return;
    }
    const { width, height, count: pieces } = pane;
    groups.push(`${width}x${height}x${pieces}`);
    count += pieces;
    // Počítáme z celých milimetrů, zaokrouhlujeme až součet všech skel.
    squareMillimetres += Math.round(width * 10) * Math.round(height * 10) * pieces;
  });

  if (isFilm(film)) query.set("folie", film);
  const complete = groups.length > 0 && !invalid.length;
  if (complete) query.set("skla", groups.join("_"));
  const { finish, delivery } = options;
  if (film === "tistena" && finish && Object.hasOwn(finishes, finish)) query.set("laminace", finish);
  if (delivery && Object.hasOwn(deliveries, delivery)) query.set("predani", delivery);
  const sqm = squareMillimetres / 1_000_000;
  return {
    href: `/kontakt?${query}#poptavka`,
    area: !complete ? null : sqm < .01 ? "< 0,01" : sqm.toLocaleString("cs-CZ", { maximumFractionDigits: 2 }),
    count: complete ? count : 0,
    invalid,
  };
}

type Params = Pick<URLSearchParams, "get" | "getAll" | "has">;
type StorefrontFields = { description: string; rozmer: string; pocet: string; editHref?: string };
const settings = ["folie", "skla", "laminace", "predani"];

function editStorefrontHref(params: Params) {
  const query = new URLSearchParams();
  for (const key of settings) {
    const value = params.get(key);
    if (value) query.set(key, value);
  }
  return `/polepy/polepy-vyloh?${query}#cena`;
}

export const printPane = { width: "200", height: "100", count: "2" } as const;
export const printStorefrontHref = editStorefrontHref(new URLSearchParams({
  folie: "tistena", skla: `${printPane.width}x${printPane.height}x${printPane.count}`, laminace: "mat", predani: "montaz",
}));

function readOptions(params: Params, film: Film | null) {
  const finish = params.get("laminace"), delivery = params.get("predani");
  if (settings.some(key => params.getAll(key).length > 1) ||
      (finish !== null && (film !== "tistena" || !Object.hasOwn(finishes, finish))) ||
      (delivery !== null && !Object.hasOwn(deliveries, delivery))) return null;
  return { finish: finish ?? undefined, delivery: delivery ?? undefined } as StorefrontOptions;
}

export function readStorefrontConfig(params: Params) {
  if (params.has("sluzba") || !settings.some(key => params.has(key))) return null;
  const film = params.get("folie");
  if (film !== null && !isFilm(film)) return null;
  const options = readOptions(params, film);
  const raw = params.get("skla");
  const panes = raw === null ? [] : readPanes(raw);
  return options && panes ? { film, panes, ...options } : null;
}

export function storefrontFields(params: Params): StorefrontFields | null {
  if (params.getAll("sluzba").length !== 1 || params.has("produkt") || params.has("realizace")) return null;

  const film = params.get("folie");
  const raw = params.get("skla");
  if (params.get("sluzba") === "polepy-ostrava") {
    // Samotnou volbu „Výloha“ bez fólie a rozměrů už vyplňuje regionFields.
    if ((film === null && raw === null) || params.get("polep") !== "vyloha" ||
        ["polep", "folie", "skla"].some(key => params.getAll(key).length > 1) ||
        ["vyber", "misto", "rozsah", "kalkulacka"].some(key => params.has(key)) ||
        (film !== null && !isOstravaFilm(film))) return null;
    const description = "Polep výlohy v Ostravě\n" + (film ? `${filmLabels[film]}\n` : "");
    return raw === null ? { description, rozmer: "", pocet: "" } : paneFields(raw, description);
  }
  if (params.get("sluzba") !== "polepy-vyloh") return null;
  let description = isFilm(film) && params.getAll("folie").length === 1 ? `${filmLabels[film]}\n` : "";
  const detailed = params.has("laminace") || params.has("predani");
  const options = film === null || isFilm(film) ? readOptions(params, film) : null;
  const empty = { description, rozmer: "", pocet: "" };
  // U starších odkazů ponecháme platnou část výběru i při chybě v druhém poli.
  // Zadání s dokončením a předáním musí být platné jako celek.
  if (!options) {
    if (detailed) return null;
    return raw && params.getAll("skla").length === 1 ? paneFields(raw, description) ?? empty : empty;
  }
  if (options.finish) description += finishes[options.finish] + "\n";
  if (options.delivery) description += deliveries[options.delivery] + "\n";
  const fields = raw === null ? { description, rozmer: "", pocet: "" } : paneFields(raw, description);
  if (!fields) return detailed ? null : empty;
  return settings.some(key => params.has(key)) ? { ...fields, editHref: editStorefrontHref(params) } : fields;
}

/** Rozměry a počty musí vždy patřit k sobě. Neúplný rozpis proto nepřebíráme ani zčásti. */
function readPanes(raw: string) {
  const rows = raw.split("_", MAX_PANE_GROUPS + 1);
  if (rows.length > MAX_PANE_GROUPS) return null;
  const panes: PaneInput[] = [];
  for (const row of rows) {
    const fields = row.split("x", 4);
    if (fields.length !== 3) return null;
    const pane = parsePane({ width: fields[0], height: fields[1], count: fields[2] });
    if (!pane) return null;
    panes.push({
      width: String(pane.width).replace(".", ","), height: String(pane.height).replace(".", ","), count: String(pane.count),
    });
  }
  return panes;
}

function paneFields(raw: string, description: string) {
  const panes = readPanes(raw);
  if (!panes) return null;
  const dimensions: string[] = [];
  const counts: string[] = [];
  for (const { width, height, count } of panes) {
    if (panes.length === 1) {
      return { description, rozmer: `${width} × ${height} cm`, pocet: count };
    }
    // Písmeno propojí obě upravitelná pole i po odeslání. Šest rozměrů zabere nejvýše 96 znaků.
    const id = groupIds[dimensions.length];
    dimensions.push(`${id} ${width}×${height}`);
    counts.push(`${id} ${count} ks`);
  }
  return { description, rozmer: dimensions.join(" / ") + " cm", pocet: counts.join(" / ") };
}
