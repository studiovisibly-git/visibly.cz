import type { VehicleScope } from "./poptavka";

/** Nabídka na mapě i přijatelná místa v zadání mají stejný zdroj. */
export const citiesByRegion = [
  { name: "Ostravsko", cities: ["Ostrava"] },
  { name: "Opavsko", cities: ["Opava", "Hlučín", "Kravaře", "Vítkov"] },
  { name: "Karvinsko", cities: ["Karviná", "Bohumín", "Havířov", "Orlová", "Český Těšín"] },
  { name: "Frýdecko-Místecko", cities: ["Frýdek-Místek", "Třinec", "Frýdlant nad Ostravicí"] },
  { name: "Novojičínsko", cities: ["Nový Jičín", "Kopřivnice", "Bílovec", "Studénka", "Odry", "Fulnek"] },
  { name: "Krnovsko a Bruntálsko", cities: ["Bruntál", "Krnov", "Rýmařov"] },
];

const cities = new Set(citiesByRegion.flatMap(region => region.cities));
// Rozpoznání názvu na začátku pobočky slouží jen mapě. Rozpis zachová přesný vstup.
function mapLabel(value: string) {
  return value.normalize("NFD").toLowerCase().replace(/\p{M}/gu, "").replace(/[\s\p{Pd},./()]+/gu, " ").trim();
}

const cityLabels = [...cities].map(name => ({ name, label: mapLabel(name) }));
export function branchCity(branch: string) {
  const text = mapLabel(branch);
  return cityLabels.find(({ label }) => text === label || text.startsWith(label + " "))?.name ?? null;
}

const signs = { box: "Světelný box", board: "Cedule", letters: "3D písmena" };

// Předáváme pouze město z mapy. Adresu ani způsob předání z něj neodvozujeme.
const products = new Set([
  "/technologie/uv-tisk-na-desky", "/technologie/solventni-tisk",
  "/tisk/velkoformatovy-tisk", "/tisk/bannery-a-plachty", "/tisk/samolepky-a-folie",
  "/tisk/letaky", "/tisk/plakaty", "/tisk/pos-materialy", "/tisk/roll-upy", "/tisk/tiskoviny",
  "/polepy/polepy-aut", "/polepy/polepy-dodavek", "/polepy/polepy-vyloh", "/polepy/interierove-polepy", "/polepy/rezana-grafika",
  "/reklama/reklamni-cedule",
]);
// Přehledy mají vlastní poptávku. Kalkulačka i rolový UV tisk předávají město konkrétnímu výrobku.
const paths = new Set([
  ...products, "/tisk", "/polepy", "/pruvodce/kolik-stoji-polep-auta", "/pro-agentury", "/technologie/rolovy-uv-tisk",
]);
const services = new Set(["tisk", "polepy", ...Array.from(products, path => path.split("/")[2])]);

type Params = Pick<URLSearchParams, "get" | "getAll" | "has">;

export function cityForOrder(params: Params) {
  const values = params.getAll("lokalita");
  return values.length === 1 && cities.has(values[0]) ? values[0] : null;
}

// Účel se přenáší jen z konkrétní ukázky, město samo žádné použití neurčuje.
export function printPurpose(params: Params) {
  const values = params.getAll("ucel");
  if (values.length !== 1 || !cityForOrder(params)) return null;
  return values[0] === "vyloha" || values[0] === "vylep" ? values[0] : null;
}

export function withRegion(href: string, city: string | null, purpose?: ReturnType<typeof printPurpose>) {
  if (!city || !cities.has(city)) return href;
  const [beforeHash, hash] = href.split("#");
  const [path, search] = beforeHash.split("?");
  const params = new URLSearchParams(search);
  if (["plachty", "serie", "vzor", "lokalita", "mesto", "misto", "realizace"].some(key => params.has(key))) return href;
  // Lokalitu předáme pouze do nového zadání. Vzor a rozpracovaný rozpis mají vlastní pobočky.
  if (path === "/pro-agentury" && search) return href;
  if (path === "/kontakt" ? !services.has(params.get("sluzba") ?? "") : !paths.has(path)) return href;
  params.set("lokalita", city);
  const service = path === "/kontakt" ? params.get("sluzba") : path.split("/")[2];
  if ((purpose === "vyloha" && service === "samolepky-a-folie") ||
      (purpose === "vylep" && service === "plakaty")) params.set("ucel", purpose);
  return path + "?" + params + (hash ? "#" + hash : "");
}

const wraps = {
  auto: "Polep osobního auta",
  dodavka: "Polep dodávky",
  vyloha: "Polep výlohy v Ostravě",
  interier: "Polep interiéru v Ostravě",
};

function isWrap(value: string | null): value is keyof typeof wraps {
  return value !== null && Object.hasOwn(wraps, value);
}

function isVehicleScope(value: string): value is VehicleScope {
  return value === "logo" || value === "castecny" || value === "celopolep";
}

export function regionInquiryUrl(
  slug: "polepy-ostrava" | "moravskoslezsky-kraj",
  choice: string,
  scope?: VehicleScope,
) {
  const query = new URLSearchParams();
  if (slug === "moravskoslezsky-kraj") {
    if (!cities.has(choice)) return "/kontakt#poptavka";
    query.set("misto", choice);
  } else {
    query.set("sluzba", slug);
    if (isWrap(choice)) query.set("polep", choice);
    if ((choice === "auto" || choice === "dodavka") && scope && isVehicleScope(scope)) {
      query.set("rozsah", scope);
    }
  }
  return `/kontakt?${query}#poptavka`;
}

/** Město neurčuje službu. U polepů zachováme místní zdroj i po volbě typu vozu. */
export function regionFields(params: Params) {
  if (params.has("lokalita")) {
    const city = cityForOrder(params);
    if (!city || params.getAll("sluzba").length !== 1 || !services.has(params.get("sluzba")!) ||
        ["misto", "mesto", "produkt", "vyber", "realizace", "oznaceni"].some(k => params.has(k))) return null;
    return { kind: "misto" as const, description: `Místo zakázky – ${city}\n` };
  }
  if (["produkt", "vyber", "realizace", "folie", "skla"].some(key => params.has(key))) return null;
  if (["sluzba", "misto", "polep", "rozsah"].some(key => params.getAll(key).length > 1)) return null;
  if (params.has("oznaceni")) {
    const id = params.get("oznaceni");
    if (params.get("sluzba") !== "reklama-ostrava" || params.getAll("oznaceni").length !== 1 ||
        params.has("polep") || params.has("misto") || params.has("rozsah") || !id || !Object.hasOwn(signs, id)) return null;
    return { kind: "oznaceni" as const, description: `${signs[id as keyof typeof signs]} v Ostravě\n` };
  }
  const city = params.get("misto");
  if (city !== null) {
    if (params.has("sluzba") || params.has("polep") || params.has("rozsah") || !cities.has(city)) return null;
    return { kind: "misto" as const, description: `Místo zakázky – ${city}\n` };
  }
  const wrap = params.get("polep");
  if (params.get("sluzba") !== "polepy-ostrava" || !isWrap(wrap)) return null;
  const scope = params.get("rozsah");
  if (scope !== null && (!isVehicleScope(scope) || (wrap !== "auto" && wrap !== "dodavka"))) return null;
  return { kind: wrap, description: `${wraps[wrap]}\n` };
}
