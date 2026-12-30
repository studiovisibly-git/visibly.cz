import {
  agencyCount, agencyDimension, agencyFinishes, agencyMaterials, agencyProducts, emptyAgencyOrder, type AgencyProduct,
} from "./agency-order";
import { type AgencyLine, isAgencyBranch, MAX_AGENCY_BRANCH, MAX_AGENCY_LINES } from "./agency-batch";
import { posterFormats } from "./poster-order";

export const agencyPasteExample = [
  "Výrobek\tŠířka (mm)\tVýška (mm)\tKusy\tPobočka\tMateriál\tDokončení",
  "Banner\t3000\t1000\t4\tOstrava\tPlný banner\tLem s oky",
  "Fólie\t2000\t1000\t6\tOstrava\tMonomerní fólie\tLaminace a výřez",
  "Banner\t3000\t1000\t2\tOpava\tPlný banner\tLem s oky",
  "Fólie\t2000\t1000\t4\tOpava\tMonomerní fólie\tLaminace a výřez",
].join("\n");

type Unit = "mm" | "cm" | "m";
type Field = "product" | "width" | "height" | "quantity" | "branch" | "material" | "finish" | "motifs" | "size" | "unit";
type Head = { field: Field; unit?: Unit };
const defaults: Field[] = ["product", "width", "height", "quantity", "branch", "material", "finish", "motifs"];

const key = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
  .replace(/[-–()[\]./_×]+/g, " ").trim().replace(/\s+/g, " ");

const headers: Record<Field, string[]> = {
  product: ["vyrobek", "produkt", "druh tisku", "typ tisku", "tisk", "polozka", "produkt tisku"],
  width: ["sirka", "s"], height: ["vyska", "v"],
  size: ["rozmer", "rozmery", "format", "sxv", "s x v", "s v", "sirka vyska", "sirka x vyska"],
  quantity: ["ks", "kusy", "pocet", "pocet kusu", "pocet ks", "celkem kusu", "mnozstvi", "mnozstvi ks", "naklad"],
  branch: ["pobocka", "mesto", "pobocka mesto", "misto", "misto dodani", "prodejna", "adresa", "lokalita"],
  material: ["material", "typ materialu"], finish: ["dokonceni", "uprava", "zpracovani"],
  motifs: ["motivy", "motivu", "pocet motivu", "pocet grafik"], unit: ["jednotka", "jednotky", "mj"],
};

function header(s: string): Head | undefined {
  // V „Š × V (cm)“ je V výška. V „Š v cm“ je to předložka.
  const match = key(s.replaceAll("×", " x ")).match(/^(.+?)(?: (mm|cm|m))?$/);
  if (!match) return;
  const label = match[1];
  const name = match[2] && !label.endsWith(" x v") ? label.replace(/ v$/, "") : label;
  const field = (Object.keys(headers) as Field[]).find(k => headers[k].includes(name));
  if (!field || (match[2] && !["width", "height", "size"].includes(field))) return;
  return { field, unit: match[2] as Unit | undefined };
}

// Hodnoty z tabulky se smějí přeložit jen na existující volby pro daný druh tisku.
const aliases: Record<string, string[]> = {
  bannery: ["banner", "baner", "plachta", "plachty", "reklamni plachta", "reklamni plachty", "reklamni banner"],
  folie: ["samolepka", "samolepky", "samolepici folie", "tisk na folie"],
  desky: ["deska", "cedule", "uv tisk na desky"], plakaty: ["plakat"], tiskoviny: ["tiskovina"], jine: ["jiny", "ostatni"],
  plny: ["plna", "plna plachta", "plna bannerovina", "frontlit"], mesh: ["sitovina", "sitovana plachta"],
  monomer: ["monomerni"], polymer: ["polymerni"], vylep: ["vylepovy papir"],
  "lem-oka": ["lem s oky", "lem a oka", "lem + oka", "zpevneny lem s oky"],
  orez: ["orez na rozmer"],
};
function option(options: Record<string, string>, cell: string) {
  const name = key(cell);
  return Object.keys(options).find(k => name === key(options[k]) || name === key(k) || aliases[k]?.includes(name));
}

// Excel může používat mezery, tečky i čárky pro tisíce. Jediný oddělovač
// před třemi číslicemi je nejednoznačný. V metrech jsou tři místa milimetry.
function digits(text: string, decimals: number) {
  if (decimals < 3 && /^[1-9]\d{0,2}[.,]\d{3}$/.test(text)) return null;
  if (/^\d{1,3}(?:\.\d{3})+,\d+$|^\d{1,3}(?:\.\d{3}){2,}$/.test(text)) text = text.replaceAll(".", "");
  if (/^\d{1,3}(?:,\d{3})+\.\d+$|^\d{1,3}(?:,\d{3}){2,}$/.test(text)) text = text.replaceAll(",", "");
  const match = text.match(/^(\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[,.](\d+))?$/);
  if (!match) return "";
  const fraction = (match[2] || "").replace(/0+$/, "");
  if (fraction.length > decimals) return "";
  // Převod po číslicích neztratí ani nezaokrouhlí zlomek milimetru.
  return (match[1].replace(/\s/g, "") + fraction.padEnd(decimals, "0")).replace(/^0+/, "");
}

function measure(text: string, unit: Unit) {
  const suffix = text.toLowerCase().match(/(mm|cm|m)$/)?.[1] as Unit | undefined;
  const mm = digits(suffix ? text.slice(0, -suffix.length).trimEnd() : text, { mm: 0, cm: 1, m: 3 }[suffix || unit]);
  return mm === null || agencyDimension(mm) ? mm : "";
}

function dimensions(size: string, unit: Unit) {
  const code = size.toUpperCase();
  if (/^[AB][0-9]$/.test(code) && Object.hasOwn(posterFormats, code)) {
    return posterFormats[code as keyof typeof posterFormats].map(String);
  }
  const pair = size.split(/[x×]/i).map(v => v.trim());
  if (pair.length !== 2) return ["", ""];
  // V zápisu „300 × 100 cm“ platí jednotka na konci pro obě čísla.
  const suffix = pair.map(v => v.toLowerCase().match(/(mm|cm|m)$/)?.[1] as Unit | undefined);
  return [measure(pair[0], suffix[1] || unit), measure(pair[1], suffix[0] || unit)];
}

function count(text: string) {
  const n = digits(text.replace(/\s*(?:ks\.?|kus|kusy|kusů)$/i, ""), 0);
  return n === null || agencyCount(n) ? n : "";
}

// Kopírování z tabulky používá tabulátory. U českého CSV odděluje sloupce středník.
function cells(source: string, separator: string) {
  const values: string[] = [];
  let value = "", quoted = false;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (char === '"' && (quoted || !value)) {
      if (quoted && source[i + 1] === '"') { value += '"'; i++; }
      else quoted = !quoted;
    } else if (!quoted && char === separator) {
      values.push(value.trim());
      value = "";
    } else value += char;
  }
  if (quoted) return null;
  values.push(value.trim());
  while (values.length && !values.at(-1)) values.pop();
  return values;
}

function readLine(values: string[], columns: Head[], unit: Unit): AgencyLine | string {
  if (values.length > columns.length) return "Přebývá sloupec. Zkontrolujte pořadí a názvy sloupců.";
  if (values.some(v => v.length > 128 || /^[=+@-]/.test(v))) return "Vložte krátké hodnoty bez vzorců a znamének.";
  const get = (field: Field) => values[columns.findIndex(h => h.field === field)] || "";
  const rowUnit = get("unit").toLowerCase() as Unit;
  if (rowUnit && !["mm", "cm", "m"].includes(rowUnit)) return "Jednotku zadejte jako mm, cm nebo m.";
  const scale = (field: Field) => rowUnit || columns.find(h => h.field === field)?.unit || unit;
  const [width, height] = get("size")
    ? dimensions(get("size"), scale("size"))
    : [measure(get("width"), scale("width")), measure(get("height"), scale("height"))];
  if (width === null || height === null) return "Nejasný rozměr. Tisíce pište bez oddělovače nebo s mezerou, například 3000 mm nebo 3 000 mm.";
  if (!width || !height) {
    const field = get("size") || !width && !height ? "rozměry" : !width ? "šířku" : "výšku";
    return "Zkontrolujte " + field + ". Každá strana musí mít 1 až 999 999 celých mm.";
  }
  const quantity = count(get("quantity")), motifs = count(get("motifs"));
  if (quantity === null || motifs === null) return "Nejasný počet " + (quantity === null ? "kusů" : "motivů") + ". Tisíce pište jako 1000 nebo 1 000.";
  if (!quantity) return "Zadejte celý počet kusů od 1 do 9 999 999.";
  if (get("motifs") && (!motifs || Number(motifs) > Number(quantity))) return "Počet motivů musí být celé číslo od 1 do počtu kusů.";
  const branch = get("branch");
  if (!isAgencyBranch(branch)) return "Název pobočky napište na jeden řádek do " + MAX_AGENCY_BRANCH + " znaků.";
  const name = get("product");
  // Konkrétní výrobek „Dibond“ nebo „Síťovina“ už určuje i materiál.
  const fixed = (["desky", "bannery", "folie"] as const).find(p => option(agencyMaterials[p], name));
  const product = fixed || option(agencyProducts, name) as AgencyProduct | undefined;
  if (!product) return "Neznámý výrobek. Použijte název z nabídky, například Banner nebo Fólie.";
  const implied = fixed && option(agencyMaterials[fixed], name);
  const material = get("material") ? option(agencyMaterials[product], get("material")) : implied;
  if ((get("material") && !material) || (implied && implied !== material)) return "Materiál neodpovídá výrobku. Opravte ho nebo nechte pole prázdné.";
  if (product === "folie" && ["laminace", "lamino"].includes(key(get("finish")))) {
    return "Chcete fólii i vyříznout? Zadejte „Laminace a výřez“. Pro samotnou laminaci nechte dokončení prázdné a připište ji do poznámky.";
  }
  const finish = product === "folie" && key(get("finish")) === "laminace + vyrez"
    ? "lamino" : option(agencyFinishes[product], get("finish"));
  if (get("finish") && !finish) return "Zkontrolujte dokončení u zvoleného výrobku nebo nechte pole prázdné.";
  return { ...emptyAgencyOrder, product, material: material || null, finish: finish || null, width, height, quantity, motifs, branch };
}

/** Vloží se celá ověřená tabulka. Při chybě zákazník opraví původní řádky v náhledu. */
export function parseAgencyPaste(text: string, unit: Unit = "mm"): { lines: AgencyLine[]; errors: string[] } {
  const fail = (message: string) => ({ lines: [], errors: [message] });
  if (text.length > 65536) return fail("Tabulka je příliš dlouhá. Zkopírujte pouze potřebné sloupce.");
  const rows = text.split(/\r\n?|\n/).map((text, i) => ({ text, row: i + 1 })).filter(r => /[^\s;]/.test(r.text));
  if (!rows.length) return fail("Vložte alespoň jeden řádek z tabulky.");
  const separator = rows[0].text.includes("\t") ? "\t" : ";";
  const first = cells(rows[0].text.replace(/^\uFEFF/, ""), separator);
  if (!first) return fail("Řádek " + rows[0].row + " má neuzavřené uvozovky. Každou položku vložte na jeden řádek.");
  const heads = first.map(header);
  let columns: Head[] | undefined;
  if (heads.filter(Boolean).length >= 2 || heads[0]?.field === "product") {
    const at = "Řádek " + rows[0].row + ". ";
    const bad = heads.findIndex(h => !h);
    if (bad >= 0) return fail(at + "Neznámý sloupec číslo " + (bad + 1) + ". Odeberte ho nebo opravte název.");
    columns = heads as Head[];
    const fields = new Set(columns.map(h => h.field));
    if (fields.size !== columns.length) return fail(at + "V záhlaví se opakuje stejný sloupec.");
    if (!fields.has("product") || !fields.has("quantity")) return fail(at + "V záhlaví musí být výrobek a počet kusů.");
    if (fields.has("size") ? fields.has("width") || fields.has("height") : !fields.has("width") || !fields.has("height")) {
      return fail(at + "Použijte sloupce Šířka a Výška, nebo jeden sloupec Rozměr.");
    }
    rows.shift();
    if (!rows.length) return fail("Za záhlaví vložte alespoň jednu položku.");
  }
  if (rows.length > MAX_AGENCY_LINES) return fail("Najednou lze vložit nejvýše " + MAX_AGENCY_LINES + " položek.");
  const lines: AgencyLine[] = [], errors: string[] = [];
  for (const { text, row } of rows) {
    const values = cells(text, separator);
    if (!values) { errors.push("Řádek " + row + ". Zkontrolujte uvozovky a zalomení řádku."); continue; }
    const compact = /^[AB]\d$|[×x]/i.test(values[1] || "");
    const fields: Field[] = compact ? ["product", "size", ...defaults.slice(3)] : defaults;
    const line = readLine(values, columns || fields.map(field => ({ field })), unit);
    if (typeof line === "string") errors.push("Řádek " + row + ". " + line);
    else lines.push(line);
  }
  return errors.length ? { lines: [], errors } : { lines, errors };
}
