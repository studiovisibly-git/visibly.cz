import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { OSTATNI_STRANKY, oblastSluzby } from "../lib/poptavka.ts";
import { tiskServices } from "../lib/services-tisk.ts";
import { polepyServices } from "../lib/services-polepy.ts";
import { reklamaServices } from "../lib/services-reklama.ts";
import { studioServices } from "../lib/services-studio.ts";
import { posterFormats } from "../lib/poster-order.ts";
import { flyerFormats } from "../lib/flyer-order.ts";

// Stejný číselník jako na /kontakt. Zdroj i oblast jsou vstupy zákazníka.
// Ve výstupu proto použijeme výhradně název z číselníku.
const products = new Map();
const normalize = text => text.normalize("NFC").trim().replace(/\s+/g, " ");
function register(slug, label, oblast) {
  const key = normalize(label);
  products.set(key, products.has(key) ? null : { slug, label, oblast });
}
for (const { slug, navLabel, hub } of [...tiskServices, ...polepyServices, ...reklamaServices, ...studioServices]) {
  register(slug, navLabel, oblastSluzby(slug, hub));
}
for (const slug of ["uv-tisk-na-desky", "solventni-tisk"]) {
  const { label, oblast } = OSTATNI_STRANKY[slug];
  register(slug, label, oblast);
}

const referencePattern = /^(?:V-[1-9]\d{3,15}|VP-[A-F0-9]{16})$/;
const centimetres = new Set(["velkoformatovy-tisk", "uv-tisk-na-desky", "bannery-a-plachty", "solventni-tisk"]);
const mm2PerM2 = 1_000_000n;
const sqm = value => Number(value) / Number(mm2PerM2);

function rectangle(slug, size, count) {
  if (!/^[1-9]\d{0,5}$/.test(count)) return null;
  if (centimetres.has(slug)) {
    if (slug === "bannery-a-plachty" && count.length > 4) return null;
    const match = /^(\d{1,5}(?:[.,]\d)?) × (\d{1,5}(?:[.,]\d)?) cm$/.exec(size);
    if (!match) return null;
    const mm = n => BigInt(Math.round(Number(n.replace(",", ".")) * 10));
    return mm(match[1]) * mm(match[2]) * BigInt(count) || null;
  }
  const formats = slug === "plakaty" ? posterFormats : slug === "letaky" ? flyerFormats : null;
  if (!formats) return null;
  const named = /^([A-Z0-9]{2}) \((.+)\)$/.exec(size);
  const match = /^([1-9]\d{0,4}) × ([1-9]\d{0,4}) mm$/.exec(named?.[2] ?? size);
  if (!match) return null;
  if (named) {
    const dims = formats[named[1]];
    if (!dims || Math.min(...dims) !== Math.min(match[1], match[2]) ||
        Math.max(...dims) !== Math.max(match[1], match[2])) return null;
  }
  return BigInt(match[1]) * BigInt(match[2]) * BigInt(count);
}

// Rekonstruujeme celé mm² z rozpisu. Zobrazovaná plocha v záhlaví je zaokrouhlená.
function bannerBatch({ popis, pocet, rozmer }) {
  const [header, ...lines] = popis.split("\nPoznámka\n", 1)[0].trimEnd().split("\n\n");
  if (!lines.length || lines.length > 15) return null;
  let total = 0n, count = 0, size;
  for (const [index, line] of lines.entries()) {
    const match = /^(\d+)\. (?:.{1,48} · )?([1-9]\d{0,3}) ks · ([^\n]+)\nNa (?:plot|fasádu|lešení) · .+$/u.exec(line);
    if (!match || match[1] !== String(index + 1)) return null;
    size = match[3];
    const area = rectangle("bannery-a-plachty", size, match[2]);
    if (!area) return null;
    total += area;
    count += Number(match[2]);
  }
  const printed = total < 10000n ? "< 0,01" : (Number((total + 5000n) / 10000n) / 100).toLocaleString("cs-CZ");
  const expected = lines.length === 1 ? size : lines.length + (lines.length < 5 ? " položky · " : " položek · ") + printed + " m² celkem";
  if (rozmer !== expected || pocet !== String(count) || header !== "Reklamní plachty celkem · " + count + " ks · " + printed + " m²") return null;
  return total;
}

class ReportError extends Error {}
function check(ok, message) {
  if (!ok) throw new ReportError(message);
}

function confirmedOrders(items) {
  check(Array.isArray(items), "Očekávám seznam výrobních položek.");
  const seen = new Map(), areas = new Map();
  for (const item of items) {
    check(referencePattern.test(item?.reference) && typeof item.reference === "string" &&
      typeof item.itemId === "string" && item.itemId.trim() && typeof item.confirmed === "boolean",
      "Neplatná reference, identifikátor nebo stav výrobní položky.");
    const key = item.reference + "/" + item.itemId.trim();
    if (seen.has(key)) {
      check(isDeepStrictEqual(seen.get(key), item), "Rozporné verze výrobní položky.");
      continue;
    }
    seen.set(key, item);
    if (!item.confirmed) continue;
    const area = item.orderedM2;
    check(typeof area === "number" && area > 0 && /^\d{1,9}(?:\.\d{1,6})?$/.test(String(area)) &&
      (item.unit === undefined || item.unit === "m2" || item.unit === "m²"), "Očekávám kladnou plochu položky v m², nejvýše na šest desetinných míst.");
    const mm2 = BigInt(Math.round(area * 1_000_000));
    areas.set(item.reference, (areas.get(item.reference) ?? 0n) + mm2);
  }
  return areas;
}

export function report(inbox, orders = []) {
  const pages = Array.isArray(inbox) ? inbox : [inbox];
  check(pages.length && pages.every(p => Array.isArray(p?.items)), "Očekávám odpověď /inbox nebo seznam stránek.");
  const areas = confirmedOrders(orders);
  const seen = new Map(), groups = new Map();
  for (const page of pages) for (const item of page.items) {
    const { reference, submission: data } = item ?? {};
    check(typeof reference === "string" && referencePattern.test(reference) && data &&
      ["oblast", "source", "popis", "rozmer", "pocet"].every(field => typeof data[field] === "string"),
      "Neplatná reference nebo neúplná data poptávky.");
    if (seen.has(reference)) {
      check(isDeepStrictEqual(seen.get(reference), data), "Rozporné verze poptávky.");
      continue;
    }
    seen.set(reference, data);
    const source = normalize(data.source).replace(/^Realizace .+ · /, "");
    const candidate = products.get(source);
    const product = candidate?.oblast === data.oblast && !data.popis.startsWith("Více služeb najednou:") ? candidate : null;
    const label = product?.label ?? "Neurčeno / více služeb";
    const group = groups.get(label) ?? { label, slug: product?.slug ?? null, inquiries: 0, measured: 0, requested: 0n, matched: 0, ordered: 0n };
    group.inquiries++;
    const requested = product?.slug === "bannery-a-plachty" && data.popis.startsWith("Reklamní plachty celkem")
      ? bannerBatch(data) : rectangle(product?.slug, data.rozmer, data.pocet);
    if (requested) {
      group.measured++;
      group.requested += requested;
    }
    if (areas.has(reference)) {
      group.matched++;
      group.ordered += areas.get(reference);
      areas.delete(reference);
    }
    groups.set(label, group);
  }
  const rows = [...groups.values()].sort((a, b) => b.inquiries - a.inquiries).map(group => ({
    label: group.label, slug: group.slug, inquiries: group.inquiries, measured: group.measured,
    requestedM2: group.measured ? sqm(group.requested) : null,
    matched: group.matched, orderedM2: group.matched ? sqm(group.ordered) : null,
  }));
  return { rows, inquiries: seen.size, unmatchedReferences: areas.size, morePages: !!pages.at(-1).nextCursor };
}

const dayInPrague = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Prague", dateStyle: "short" });
function isDay(day) {
  return /^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(Date.parse(day)) &&
    new Date(day).toISOString().slice(0, 10) === day;
}

// The inbox is sorted newest first. Keep only the fields needed for grouping
// and discard the response before going to the next page. Never follow URLs
// supplied in pagination or redirect the read token to a different host.
export async function period(from, to, readToken, request = fetch) {
  check(isDay(from) && isDay(to) && from <= to, "Zadejte platné období od a do ve formátu RRRR-MM-DD.");
  check(readToken && /^[A-Za-z0-9._~+/-]+=*$/.test(readToken), "Chybí přístup ke čtení VISIBLY_WEB_LEADS_READ_TOKEN.");
  const items = [], visited = new Set();
  let cursor, previous = Infinity;
  do {
    const url = new URL("https://www.visibly.cz/api/poptavka/inbox");
    if (cursor) url.searchParams.set("before", cursor);
    let response;
    try {
      response = await request(url, {
        headers: { Authorization: "Bearer " + readToken, Accept: "application/json" },
        cache: "no-store", redirect: "error", signal: AbortSignal.timeout(12000),
      });
    } catch { throw new ReportError("Schránka poptávek není dostupná."); }
    check(response.ok, "Čtení schránky selhalo. Zkontrolujte přístup a dostupnost služby.");
    const page = await response.json();
    check(Array.isArray(page?.items) && page.items.length <= 25, "Neznámý formát schránky.");
    for (const row of page.items) {
      const stamp = Date.parse(row.receivedAt);
      check(Number.isFinite(stamp) && stamp <= previous, "Neplatné řazení nebo datum poptávky.");
      previous = stamp;
      const day = dayInPrague.format(stamp);
      if (day < from) return { items };
      if (day > to) continue;
      const { oblast, source, rozmer, pocet, popis } = row.submission;
      items.push({ reference: row.reference, submission: { oblast, source, rozmer, pocet, popis } });
    }
    cursor = page.nextCursor;
    if (cursor === null) break;
    check(typeof cursor === "string" && /^[!-~]{1,256}$/.test(cursor) && !visited.has(cursor) &&
      page.items.length > 0, "Neplatné stránkování. Přehled by nebyl úplný.");
    visited.add(cursor);
  } while (cursor);
  return { items };
}

if (import.meta.main) {
  try {
    const args = process.argv.slice(2);
    const web = args[0] === "--web";
    check(web ? [3, 4].includes(args.length) : [1, 2].includes(args.length),
      "Použijte node scripts/mereni-poptavek.mjs (inbox.json | --web OD DO) [objednavky.json]");
    const read = path => JSON.parse(readFileSync(path, "utf8"));
    const orders = args[web ? 3 : 1];
    const inbox = web ? await period(args[1], args[2], process.env.VISIBLY_WEB_LEADS_READ_TOKEN) : read(args[0]);
    const result = report(inbox, orders ? read(orders) : []);
    if (web) console.log("Poptávky přijaté od", args[1], "do", args[2], "včetně, český čas");
    const format = value => value === null ? "—" : value.toLocaleString("cs-CZ", { maximumFractionDigits: 6 });
    console.table(result.rows.map(row => ({
      "Služba poptávky": row.label, "Kód": row.slug ?? "—", "Přijato": row.inquiries, "Se známou plochou": row.measured,
      "Poptáno m²": format(row.requestedM2), "S objednávkou": row.matched, "Objednáno m²": format(row.orderedM2),
    })));
    console.log("Unikátních poptávek ve vstupu", result.inquiries);
    if (!orders) console.log("Objednávky nebyly dodány. Pomlčka označuje chybějící údaje.");
    if (result.morePages) console.log("Export pokračuje na další stránce. Součet platí pouze pro dodané stránky.");
    if (result.unmatchedReferences) console.log("Potvrzených referencí mimo výběr", result.unmatchedReferences);
  } catch (error) {
    console.error(error instanceof ReportError ? error.message : "Vstup se nepodařilo načíst. Zkontrolujte formát souborů JSON.");
    process.exitCode = 1;
  }
}
