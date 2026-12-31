/**
 * Předvyplnění poptávkového formuláře podle stránky, ze které člověk přišel.
 *
 * Tenhle soubor musí zůstat lehký — sahá na něj i klientský kód (formulář,
 * sticky CTA, hlavička). Proto tu nejsou data služeb; mapu slug → oblast
 * skládá kontaktní stránka na serveru z `allServices` a předá ji formuláři.
 * Kdyby se sem `allServices` naimportovalo, přibalí se do JS bundle všech
 * pětadvacet stránek textu.
 */

/** Volby v selectu „Co řešíte?". Musí přesně sedět s <option> ve formuláři. */
export const OBLASTI = {
  tisk: "Tisk (banner, samolepky, plakáty, tiskoviny…)",
  polep: "Polep (auto, výloha, interiér…)",
  reklama: "Reklama (cedule, světelná reklama, 3D logo…)",
  textil: "Reklamní textil (potisk trik, mikin…)",
  studio: "Logo / identita / web",
  poradit: "Nevím — potřebuji poradit",
} as const;

export type Oblast = (typeof OBLASTI)[keyof typeof OBLASTI];

export const POPTAVKA_FIELD_LIMITS = {
  oblast: 100,
  source: 220,
  popis: 4000,
  rozmer: 100,
  pocet: 100,
  termin: 100,
  odkaz: 1500,
  jmeno: 120,
  firma: 120,
  email: 254,
  telefon: 40,
} as const;

// Text in all valid fields still fits if JSON escapes each UTF-16 code unit.
export const POPTAVKA_MAX_BODY_BYTES = 48 * 1024;

export const POPTAVKA_REQUIRED_FIELDS = ["oblast", "popis", "jmeno", "email"] as const;

/** Textilní doplňky putují v popisu; backend tak používá stejné ověřené schéma. */
export const TEXTILE_FIELD_LIMITS = { produkt: 600, umisteni: 180, velikosti: 240 } as const;
const TEXTILE_LABELS = {
  produkt: "Vybraný textil z katalogu: ",
  umisteni: "Umístění potisku: ",
  velikosti: "Velikosti a počty: ",
  popis: "Zadání:\n",
};
// Rezerva pro všechny doplňky brání oříznutí modelu nebo zákazníkova zadání.
export const TEXTILE_DESCRIPTION_LIMIT = POPTAVKA_FIELD_LIMITS.popis
  - Object.values(TEXTILE_FIELD_LIMITS).reduce((sum, length) => sum + length, 0)
  - Object.values(TEXTILE_LABELS).join("").length - 6;

export function normalizeTextileProduct(value?: string | null): string {
  return value?.replace(/\s+/g, " ").trim().slice(0, TEXTILE_FIELD_LIMITS.produkt) ?? "";
}

export function textileInquiryDescription(fields: {
  produkt?: string;
  umisteni: string;
  velikosti: string;
  popis: string;
}): string {
  return (Object.keys(TEXTILE_LABELS) as (keyof typeof TEXTILE_LABELS)[])
    .filter((name) => fields[name]?.trim())
    .map((name) => `${TEXTILE_LABELS[name]}${fields[name]?.trim()}`)
    .join("\n\n");
}

/** Co formulář předvyplní: oblast do selectu, název stránky do e-mailu. */
export type PoptavkaSluzba = { oblast: Oblast; label: string };

/** Reklamní textil má v poptávce vlastní volbu. Ostatní služby přebírají svůj obor. */
export function oblastSluzby(slug: string, hub: string | null): Oblast {
  if (slug === "reklamni-textil") return OBLASTI.textil;
  if (hub === "tisk") return OBLASTI.tisk;
  if (hub === "polepy") return OBLASTI.polep;
  if (hub === "reklama") return OBLASTI.reklama;
  return OBLASTI.studio;
}

/**
 * Stránky bez záznamu ve službách: rozcestí a krajské varianty. Klíč je
 * poslední segment cesty, stejně jako u služeb — a s žádným slugem služby
 * se nekříží.
 */
export const OSTATNI_STRANKY: Record<string, PoptavkaSluzba> = {
  tisk: { oblast: OBLASTI.tisk, label: "Tisk" },
  polepy: { oblast: OBLASTI.polep, label: "Polepy" },
  reklama: { oblast: OBLASTI.reklama, label: "Reklama" },
  "uv-tisk-na-desky": { oblast: OBLASTI.tisk, label: "UV tisk na desky" },
  "solventni-tisk": { oblast: OBLASTI.tisk, label: "Solventní tisk z role" },
  "tiskarna-ostrava": { oblast: OBLASTI.tisk, label: "Tisk — Ostrava" },
  "polepy-ostrava": { oblast: OBLASTI.polep, label: "Polepy — Ostrava" },
  "reklama-ostrava": { oblast: OBLASTI.reklama, label: "Reklama — Ostrava" },
  "reklamni-plochy-opava": { oblast: OBLASTI.reklama, label: "Reklamní plochy Opava" },
  "pro-agentury": { oblast: OBLASTI.tisk, label: "Tisk pro agentury" },
};

/**
 * Odkaz na formulář s předvyplněnou oblastí.
 *
 * Neznámý slug formulář jen ignoruje. Přesto ho sem nepouštíme: v adrese
 * by pak strašilo `?sluzba=cookies` a v měření by přibyl šum.
 */
export function poptavkaUrl(slug?: string): string {
  return slug ? `/kontakt?sluzba=${encodeURIComponent(slug)}#poptavka` : "/kontakt#poptavka";
}

type VehicleService = "polepy-aut" | "polepy-dodavek";
const vehicleScopes = {
  logo: "Logo a kontakt",
  castecny: "Částečný polep",
  celopolep: "Celopolep",
};
export type VehicleScope = keyof typeof vehicleScopes;

export function vehicleInquiryUrl(slug: VehicleService, scope: VehicleScope): string {
  return `/kontakt?sluzba=${slug}&rozsah=${scope}#poptavka`;
}

/** I bez výběru rozsahu ukážeme, které údaje o voze pomohou s naceněním. */
export function vehicleFields(slug: string, scope: string | null) {
  if (slug !== "polepy-aut" && slug !== "polepy-dodavek") return null;
  const choice = scope && Object.hasOwn(vehicleScopes, scope) ? vehicleScopes[scope as VehicleScope] : "";
  const van = slug === "polepy-dodavek";
  return {
    description: choice ? `${choice}\n` : "",
    question: van ? "Jaké dodávky chcete polepit?" : "Jaké auto chcete polepit?",
    hint: van
      ? "Uveďte značky, modely a počet vozů. Co má být na dodávkách vidět a jak dlouho se bez nich obejdete?"
      : "Připište značku, model a rok výroby. Co chcete na autě ukázat a které části máme polepit?",
  };
}

/** Slug z cesty. Poslední segment, stejně jako klíče v mapě služeb. */
export function slugZCesty(pathname: string): string | undefined {
  return pathname.split("/").filter(Boolean).pop();
}

/** Sdílený obsah poptávky. U strojů odkazuje slug na odpovídající službu,
 * null nechává výběr otevřený. Jinak platí poslední segment cesty. */
type Stranka = {
  label: string;
  hint: string;
  photo: string;
  slug?: string | null;
};

const POTISK_PREDMETU: Stranka = {
  label: "Nacenit potisk předmětů", slug: "potisk-predmetu", hint: "Z čeho je předmět?",
  photo: "/images/technologie/vzorek-primeho-potisku.webp",
};

const STRANKY: Record<string, Stranka> = {
  "/tisk/velkoformatovy-tisk": {
    label: "Nacenit velkoformátový tisk", hint: "Jak velký bude tisk?",
    photo: "/images/technologie/solvent-pohled-ze-stroje.webp",
  },
  "/tisk/bannery-a-plachty": {
    label: "Nacenit banner", hint: "Kam ho zavěsíte?",
    photo: "/images/realizace-andante-hero-optimized.jpg",
  },
  "/tisk/samolepky-a-folie": {
    label: "Nacenit samolepky", hint: "Na jaký povrch je nalepíte?",
    photo: "/images/realizace-bbqart-samolepky-optimized.jpg",
  },
  "/tisk/potisk-predmetu": POTISK_PREDMETU,
  "/tisk/tapety": {
    label: "Nacenit tapetu", hint: "Jak široká a vysoká je stěna?",
    photo: "/images/tapety/detail.webp",
  },
  "/tisk/roll-upy": {
    label: "Poptat roll-up", hint: "Kdy začíná vaše akce?",
    photo: "/images/rollupy/kazeta.webp",
  },
  "/tisk/billboardy-a-citylighty": {
    label: "Poptat tisk plochy", hint: "Jaký formát má vaše plocha?",
    photo: "/images/billboardy/detail.webp",
  },
  "/tisk/plakaty": {
    label: "Nacenit plakáty", hint: "Jaký formát a kolik kusů?",
    photo: "/images/plakaty/serie.webp",
  },
  "/tisk/letaky": {
    label: "Nacenit letáky", hint: "Kolik letáků potřebujete?",
    photo: "/images/letaky/serie.webp",
  },
  "/tisk/tiskoviny": {
    label: "Nacenit tiskoviny", hint: "Co a kolik kusů vytiskneme?",
    photo: "/images/tiskoviny/vizitky.webp",
  },
  "/tisk/pos-materialy": {
    label: "Nacenit POS materiály", hint: "Kolik prodejen vybavíme?",
    photo: "/images/pos/regal.webp",
  },
  "/tisk/tisk-fotoobrazu": {
    label: "Poptat fotoobraz", hint: "Jak velký má být obraz?",
    photo: "/images/visibly-service-fotoobrazy-optimized.jpg",
  },
  "/tiskarna-ostrava": {
    label: "Poptat tisk", hint: "Kam v Ostravě tisk doručíme?",
    photo: "/images/technologie/solvent-pohled-ze-stroje.webp",
  },
  "/tisk": {
    label: "Nacenit tisk", hint: "Jaký formát a kolik kusů?",
    photo: "/images/technologie/solvent-pohled-ze-stroje.webp",
  },

  "/polepy/polepy-aut": {
    label: "Poptat polep auta", hint: "Jakou značku a model máte?",
    photo: "/images/realizace-ps-green-polep-optimized.jpg",
  },
  "/polepy/polepy-dodavek": {
    label: "Poptat polep dodávky", hint: "Jen boky, nebo i zadní dveře?",
    photo: "/images/realizace-rezani-betonu-dodavka-optimized.jpg",
  },
  "/polepy/polepy-vyloh": {
    label: "Poptat polep výlohy", hint: "Kolik skel má výloha?",
    photo: "/images/realizace-reformlab-polep-optimized.jpg",
  },
  "/polepy/interierove-polepy": {
    label: "Poptat polep interiéru", hint: "Na sklo, stěnu, nebo dveře?",
    photo: "/images/realizace-andante-dvere-optimized.jpg",
  },
  "/polepy/rezana-grafika": {
    label: "Nacenit řezaný nápis", hint: "Kam přijde nápis nebo logo?",
    photo: "/images/realizace-witwit-logo-optimized.jpg",
  },
  "/polepy-ostrava": {
    label: "Nacenit polep pro Ostravu", hint: "Co chcete polepit?",
    photo: "/images/vylohy-ostrava/montaz.webp",
  },
  "/polepy": {
    label: "Poptat polep", hint: "Pomůže nám fotka plochy.",
    photo: "/images/visibly-service-polepy-optimized.jpg",
  },

  "/reklama/reklamni-cedule": {
    label: "Nacenit ceduli", hint: "Kam ji připevníte?",
    photo: "/images/realizace-rezani-betonu-hero-optimized.jpg",
  },
  "/reklama/svetelna-reklama": {
    label: "Poptat světelnou reklamu", hint: "Odkud má být vidět?",
    photo: "/images/svetlo/pismeno.webp",
  },
  "/reklama/3d-loga": {
    label: "Nacenit 3D logo", hint: "Kam ho připevníme?",
    photo: "/images/realizace-ribenhouse-3d-logo-optimized.jpg",
  },
  "/reklama/venkovni-reklama": {
    label: "Poptat venkovní reklamu", hint: "Kam reklamu umístíte?",
    photo: "/images/realizace-ribenhouse-hero-optimized.jpg",
  },
  "/reklama/interierova-reklama": {
    label: "Poptat interiérovou reklamu", hint: "Který prostor chcete označit?",
    photo: "/images/realizace-andante-kavarna-optimized.jpg",
  },
  "/reklama/orientacni-systemy": {
    label: "Nacenit značení budovy", hint: "Kam mají směrovky vést?",
    photo: "/images/realizace-ribenhouse-cedulky-optimized.jpg",
  },
  "/reklama/reklamni-textil": {
    label: "Nacenit textil s potiskem", hint: "Kolik kusů a kam přijde logo?",
    photo: "/images/visibly-service-textil-optimized.jpg",
  },
  "/reklama/reklamni-predmety": {
    label: "Poptat dárky", hint: "Komu uděláte radost?",
    photo: "/images/darky/sada.webp",
  },
  "/reklamni-plochy-opava": {
    label: "Ověřit volný termín", hint: "Od kdy a na jak dlouho?",
    photo: "/images/reklamni-plocha-opava.webp",
  },
  "/reklama-ostrava": {
    label: "Poptat reklamu pro Ostravu", hint: "Co chystáte a na kdy?",
    photo: "/images/realizace-rezani-betonu-brand-480.jpg",
  },
  "/reklama": {
    label: "Poptat výrobu reklamy", hint: "Kde vás mají zákazníci najít?",
    photo: "/images/realizace-ribenhouse-montaz-optimized.jpg",
  },

  "/navrh-loga-a-vizualni-identity": {
    label: "Probrat logo a identitu", hint: "Kde budete logo používat?",
    photo: "/images/realizace-rezani-betonu-brand-optimized.jpg",
  },
  "/webdesign": {
    label: "Poptat web", hint: "Co má web umět?",
    photo: "/images/realizace-ps-green-optimized.jpg",
  },
  "/pro-agentury": {
    label: "Nacenit zakázku pro klienta", hint: "Co pro vás vytiskneme?",
    photo: "/images/technologie/solvent-pohled-ze-stroje.webp",
  },

  "/technologie/solventni-tisk": {
    label: "Poptat tisk z role", slug: "solventni-tisk", hint: "Na fólii, papír, nebo plachtu?",
    photo: "/images/technologie/solvent-pohled-ze-stroje.webp",
  },
  "/technologie/uv-tisk-na-desky": {
    label: "Poptat tisk na desku", slug: "uv-tisk-na-desky", hint: "Jak silná je deska?",
    photo: "/images/realizace-ribenhouse-cedulky-optimized.jpg",
  },
  "/technologie/rolovy-uv-tisk": {
    label: "Poptat velkoformát", slug: "velkoformatovy-tisk", hint: "Jak široký má být tisk?",
    photo: "/images/realizace-andante-hero-optimized.jpg",
  },
  "/technologie/uv-tisk-na-predmety": POTISK_PREDMETU,
  "/technologie/rezaci-ploter": {
    label: "Poptat řezanou grafiku", slug: "rezana-grafika", hint: "Jaký tvar vyřízneme?",
    photo: "/images/technologie/arch-po-vyrezu.webp",
  },
  "/technologie": {
    label: "Probrat výrobu", slug: null, hint: "Na co budeme tisknout?",
    photo: "/images/technologie/prehled-stroj.webp",
  },

  "/moravskoslezsky-kraj": {
    label: "Poptat zakázku v kraji", slug: null, hint: "Do které obce přijedeme?",
    photo: "/images/realizace-ps-green-optimized.jpg",
  },
  "/realizace": {
    label: "Poptat podobnou zakázku", slug: null, hint: "Který detail vás zaujal?",
    photo: "/images/realizace-bbqart-hero-optimized.jpg",
  },
  "/pruvodce": {
    label: "Probrat zadání", slug: null, hint: "S čím potřebujete poradit?",
    photo: "/images/letaky/hero.webp",
  },
  "/o-nas": {
    label: "Probrat zakázku", slug: null, hint: "Co pro vás v Opavě vyrobíme?",
    photo: "/images/technologie/prehled-stroj.webp",
  },
  "/mapa-webu": {
    label: "Poradit s výběrem", slug: null, hint: "Jakou službu hledáte?",
    photo: "/images/visibly-home-hero-colors.jpg",
  },
  "/kontakt": {
    label: "Začít poptávku", slug: null, hint: "Stačí krátký popis.",
    photo: "/images/visibly-home-hero-colors.jpg",
  },
  "/cookies": {
    label: "Nastavení cookies", slug: null, hint: "Co smíme ukládat?",
    photo: "/images/visibly-home-hero-colors.jpg",
  },
  "/": {
    label: "Poptat výrobu", slug: null, hint: "Co pro vás vyrobíme?",
    photo: "/images/visibly-home-hero-colors.jpg",
  },
};

const TEXTILE = "/reklama/reklamni-textil";
const CATALOG = TEXTILE + "/katalog-malfini";
const printGuideServices: Record<string, string> = {
  "/pruvodce/jak-pripravit-samolepku-na-vyrez": "/tisk/samolepky-a-folie",
  "/pruvodce/velikost-qr-kodu-pro-tisk": "/tisk/tiskoviny",
  "/pruvodce/uv-tisk-na-desku-nebo-polep": "/reklama/reklamni-cedule",
  "/pruvodce/jak-pripravit-grafiku-na-roll-up": "/tisk/roll-upy",
  "/pruvodce/velikost-pisma-na-banner": "/tisk/bannery-a-plachty",
  "/pruvodce/jak-pripravit-pdf-pro-tisk-z-canvy": "/tisk/letaky",
  "/pruvodce/rozmery-plakatu-a-rozliseni-pro-tisk": "/tisk/plakaty",
  "/pruvodce/jak-zmerit-etiketu-na-lahev-nebo-sklenici": "/tisk/samolepky-a-folie",
};
const WRAP_GUIDE = "/pruvodce/kolik-stoji-polep-auta";

// Tatáž zakázka se dá upravit přímo v Tisku nebo na stránce technologie.
const printPlanners = {
  "solventni-tisk": "/tisk/konfigurator/folie",
  "uv-tisk-na-desky": "/tisk/konfigurator/desky",
} as const;
export type PlannerSource = "tisk" | "technologie";

export function printPlannerLinks(slug: keyof typeof printPlanners, params: URLSearchParams, source: PlannerSource) {
  const editor = source === "tisk" ? printPlanners[slug] : `/technologie/${slug}`;
  return {
    href: `/kontakt?sluzba=${slug}&${params}${source === "tisk" ? "&zdroj=tisk" : ""}#poptavka`,
    editHref: `${editor}?${params}#kalkulace`,
  };
}

export function printPlannerSlug(pathname: string) {
  return Object.entries(printPlanners).find(([, path]) => path === pathname)?.[0];
}

function pageTopic(pathname: string) {
  // Podstránky katalogu a realizací přebírají téma nadřazené stránky.
  const path = pathname === CATALOG || pathname.startsWith(CATALOG + "/") ? TEXTILE
    : pathname.startsWith("/realizace/") ? "/realizace"
    : pathname === WRAP_GUIDE ? "/polepy/polepy-aut"
    : pathname.startsWith("/pruvodce/") ? printGuideServices[pathname] ?? "/pruvodce"
    : pathname;
  const topic = STRANKY[path] ?? STRANKY["/"];
  return { ...topic, slug: topic.slug === null ? undefined : topic.slug ?? slugZCesty(path) };
}

/** Téma stránky pro klientská CTA: text tlačítka a čím předvyplnit formulář. */
export function tematStranky(pathname: string): { label: string; slug?: string } {
  const { label, slug } = pageTopic(plannerTopic(pathname));
  return { label, slug };
}

function plannerTopic(pathname: string) {
  const planner = printPlannerSlug(pathname);
  return planner ? `/technologie/${planner}` : pathname;
}

/** V portfoliu má výběr služby přednost před obecnou poptávkou.
 * URL vybraného modelu ponecháváme celou včetně barvy a kódu. */
export function temaListy(page: string, selection: string | null) {
  const pathname = plannerTopic(page);
  if (pathname === WRAP_GUIDE && selection?.includes("&kalkulacka=polep&")) {
    for (const slug of ["polepy-aut", "polepy-dodavek"]) {
      if (selection.startsWith(`/kontakt?sluzba=${slug}&rozsah=`)) {
        return { ...pageTopic(`/polepy/${slug}`), href: selection, hint: "Výběr přeneseme do zadání." };
      }
    }
  }
  if (selection && pathname === "/realizace") {
    const service = Object.keys(STRANKY).find(path => poptavkaUrl(slugZCesty(path)) === selection);
    if (service) return { ...pageTopic(service), href: selection };
  }
  const topic = pageTopic(pathname);
  if (pathname === "/pro-agentury") {
    if (selection === "#zadani") return { ...topic, href: selection, label: "Doplnit zadání", hint: "Zkontrolujte položky rozpisu." };
    if (selection?.startsWith("/kontakt?sluzba=pro-agentury&serie=")) {
      return { ...topic, href: selection, hint: "Celý rozpis přeneseme do poptávky." };
    }
  }
  if (pathname === "/reklama/svetelna-reklama" && selection?.startsWith(`/kontakt?sluzba=${topic.slug}&svetlo=`)) {
    return { ...topic, href: selection, hint: "Provedení přeneseme do zadání." };
  }
  if (pathname === "/technologie/rezaci-ploter") {
    if (selection === "#moznosti") return { ...topic, href: selection, label: "Doplnit zadání", hint: "Zkontrolujte rozměry a počet kusů." };
    if (selection?.startsWith("/kontakt?sluzba=samolepky-a-folie&")) {
      return { ...pageTopic("/tisk/samolepky-a-folie"), href: selection, hint: "Rozměr a počet máte vyplněné." };
    }
    if (selection?.startsWith("/kontakt?sluzba=rezana-grafika&")) {
      return { ...topic, href: selection, hint: "Rozměr a počet máte vyplněné." };
    }
  }
  if (pathname === "/tisk/velkoformatovy-tisk" && selection?.startsWith("/kontakt?sluzba=uv-tisk-na-desky&")) {
    return { ...pageTopic("/technologie/uv-tisk-na-desky"), href: selection, hint: "Rozměr a počet máte vyplněné." };
  }
  if ((pathname === "/tisk/velkoformatovy-tisk" && selection === "#rozmer") ||
      (["/technologie/solventni-tisk", "/technologie/uv-tisk-na-desky"].includes(pathname) && selection === "#kalkulace")) {
    return { ...topic, href: selection, label: "Doplnit zadání", hint: "Zkontrolujte rozměry a počet kusů." };
  }
  if (["/technologie/solventni-tisk", "/technologie/uv-tisk-na-desky", "/reklamni-plochy-opava", "/navrh-loga-a-vizualni-identity", "/webdesign", "/pro-agentury", "/reklama/reklamni-cedule", "/reklama/venkovni-reklama", "/reklama/interierova-reklama", "/reklama/orientacni-systemy", "/reklama/3d-loga", "/reklama/reklamni-predmety", "/tisk/roll-upy", "/tisk/tapety", "/tisk/tisk-fotoobrazu", "/tisk/billboardy-a-citylighty", "/polepy/rezana-grafika", "/polepy/interierove-polepy"].includes(pathname) &&
      selection?.startsWith(`/kontakt?sluzba=${topic.slug}&`)) {
    return { ...topic, href: selection, hint: "Výběr přeneseme do zadání." };
  }
  if (pathname === "/moravskoslezsky-kraj" && selection?.startsWith("/kontakt?misto=")) {
    return { ...topic, href: selection, hint: "Místo už máte vyplněné." };
  }
  if (pathname === "/polepy-ostrava" && selection?.startsWith("/kontakt?sluzba=polepy-ostrava&polep=")) {
    const wrap = new URLSearchParams(selection.split("?")[1].split("#")[0]).get("polep");
    const photo = wrap === "auto" ? pageTopic("/polepy/polepy-aut").photo
      : wrap === "dodavka" ? pageTopic("/polepy/polepy-dodavek").photo
      : wrap === "interier" ? pageTopic("/polepy/interierove-polepy").photo
      : topic.photo;
    return { ...topic, photo, href: selection, hint: "Výběr přeneseme do zadání." };
  }
  if ((pathname === "/polepy/polepy-aut" || pathname === "/polepy/polepy-dodavek") &&
      selection?.startsWith(`/kontakt?sluzba=${topic.slug}&rozsah=`)) {
    return { ...topic, href: selection, hint: "Rozsah přeneseme do zadání." };
  }
  if (pathname === "/polepy/polepy-vyloh" && selection?.startsWith("/kontakt?sluzba=polepy-vyloh&")) {
    return { ...topic, href: selection, hint: "Výběr přeneseme do zadání." };
  }
  if (pathname === "/tisk/potisk-predmetu" && selection?.startsWith("/kontakt?sluzba=potisk-predmetu&predmety=")) {
    return { ...topic, href: selection, hint: "Výběr přeneseme do zadání." };
  }
  if (pathname === "/tisk/samolepky-a-folie" && selection?.startsWith("/kontakt?sluzba=samolepky-a-folie&")) {
    return { ...topic, href: selection, hint: "Tvar, rozměr i počet přeneseme do zadání." };
  }
  if ((pathname === "/tisk/plakaty" || pathname === "/tisk/letaky") &&
      selection?.startsWith(`/kontakt?sluzba=${topic.slug}&`)) {
    const hint = selection.includes("&sirka=") ? "Výběr přeneseme do zadání." : "Papír přeneseme do zadání.";
    return { ...topic, href: selection, hint };
  }
  if (pathname === "/tisk/tiskoviny" && selection?.startsWith("/kontakt?sluzba=tiskoviny&tiskovina=")) {
    return { ...topic, href: selection, hint: "Výběr přeneseme do zadání." };
  }
  if (pathname === "/tisk/pos-materialy" && selection?.startsWith("/kontakt?sluzba=pos-materialy&pobocky=")) {
    return { ...topic, href: selection, hint: "Rozpis přeneseme do zadání." };
  }
  if (pathname === "/tisk/bannery-a-plachty") {
    if (selection === "#cena") return { ...topic, href: selection, label: "Doplnit zadání", hint: "Zkontrolujte rozměry a počet kusů." };
    if (selection?.startsWith("/kontakt?sluzba=bannery-a-plachty&")) {
      const hint = selection.includes("&plachty=") ? "Rozpis přeneseme do zadání." : "Rozměr a počet máte vyplněné.";
      return { ...topic, href: selection, hint };
    }
  }
  if ((pathname === "/tisk/velkoformatovy-tisk" || pathname === "/technologie/rolovy-uv-tisk") &&
      selection?.startsWith("/kontakt?sluzba=velkoformatovy-tisk&")) {
    return { ...topic, href: selection, hint: "Rozměr přeneseme do zadání." };
  }
  if (selection === "/kontakt?sluzba=reklamni-textil&vyber=1#poptavka" &&
      (pathname === TEXTILE || pathname === CATALOG || pathname.startsWith(CATALOG + "/"))) {
    return { ...topic, href: selection, label: "Poptat výběr", hint: "Doplňte počty a velikosti." };
  }
  if (selection && (pathname === CATALOG || pathname.startsWith(CATALOG + "/"))) {
    return { ...topic, href: selection, label: "Nacenit tento model", hint: "Výběr přeneseme do zadání." };
  }
  return { ...topic, href: pathname === "/kontakt" ? "#poptavka" : poptavkaUrl(topic.slug) };
}

/** Stejné zadání ve stránce stroje, hlavičce i plovoucí poptávce. */
export function poptavkaTechnologie(slug: string) {
  const tema = tematStranky(`/technologie/${slug}`);
  return { label: tema.label, href: poptavkaUrl(tema.slug) };
}
