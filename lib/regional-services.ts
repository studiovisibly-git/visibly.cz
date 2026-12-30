import { temaListy } from "./poptavka";
import { polepyLinks, reklamaLinks, studioLinks, tiskLinks } from "./nav";
import type { LinkItem } from "./types";

export type ServiceGroup = { title: string; items: LinkItem[]; more?: LinkItem };

const agency = { label: "Tisk pro agentury a studia", href: "/pro-agentury" };
const services = [...tiskLinks, ...reklamaLinks, ...polepyLinks, ...studioLinks];

// Na regionálních stránkách používáme stejné cíle jako v menu. Popisek může
// rozlišit například potisk dodaného předmětu od výběru firemního dárku.
function service(href: string, label?: string): LinkItem {
  const item = services.find(link => link.href === href);
  if (!item) throw new Error(`V nabídce chybí služba ${href}`);
  return { href, label: label ?? item.label };
}

const largeFormat = {
  title: "Velkoplošný tisk",
  items: [
    service("/tisk/velkoformatovy-tisk"),
    service("/tisk/bannery-a-plachty"),
    service("/tisk/samolepky-a-folie"),
    service("/tisk/roll-upy"),
    service("/tisk/billboardy-a-citylighty"),
    service("/tisk/tapety"),
  ],
};
const stationery = {
  title: "Tiskoviny a propagace",
  items: [
    service("/tisk/plakaty", "Tisk plakátů"),
    service("/tisk/letaky", "Tisk letáků"),
    service("/tisk/tiskoviny", "Vizitky a firemní tiskoviny"),
    service("/tisk/pos-materialy", "POS materiály do prodejen"),
  ],
};
const decoration = {
  title: "Potisk a dekorace",
  items: [
    service("/reklama/reklamni-textil", "Potisk textilu"),
    service("/tisk/potisk-predmetu", "Potisk vlastních předmětů"),
    service("/reklama/reklamni-predmety", "Reklamní předměty s logem"),
    service("/tisk/tisk-fotoobrazu"),
  ],
};

export const ostravaPrint: ServiceGroup[] = [
  largeFormat,
  { ...stationery, items: [...stationery.items, agency] },
  decoration,
];

// V přehledu reklamy vedou doplňkové odkazy na místní stránky a na
// porovnání fasád. V katalogu služeb pro vyhledávače jsou jen výrobky.
export const ostravaServices: ServiceGroup[] = [
  {
    title: "Reklamní výroba",
    items: [
      service("/reklama/reklamni-cedule"),
      service("/reklama/svetelna-reklama"),
      service("/reklama/3d-loga", "3D loga a plastická písmena"),
      service("/reklama/venkovni-reklama"),
      service("/reklama/interierova-reklama"),
      service("/reklama/orientacni-systemy"),
    ],
    more: { label: "Porovnat nápisy na fasádě", href: "#rozcestnik" },
  },
  {
    title: "Polepy",
    items: polepyLinks,
    more: { label: "Polepy pro Ostravu", href: "/polepy-ostrava" },
  },
  {
    ...largeFormat,
    more: { label: "Tiskárna pro Ostravu", href: "/tiskarna-ostrava" },
  },
  { title: "Grafické studio", items: [...studioLinks, agency] },
  stationery,
  decoration,
];

export const regionalServices = [
  { label: "Tisk", href: "/tisk" },
  { label: "Polepy", href: "/polepy" },
  { label: "Reklamní výroba", href: "/reklama" },
  service("/reklama/reklamni-textil", "Potisk textilu"),
  ...studioLinks,
  service("/reklama/reklamni-predmety", "Reklamní předměty"),
  agency,
];

export const ostravaWraps = polepyLinks.map(({ label, href }) => ({
  label,
  href: ["/polepy/polepy-aut", "/polepy/polepy-dodavek", "/polepy/polepy-vyloh"].includes(href)
    ? href + "#varianty" : href,
}));

// U drobných výřezů vybíráme hotový výrobek tam, kde lišta ukazuje detail stroje.
const covers: Record<string, string> = {
  "/tisk/bannery-a-plachty": "/images/technologie/vzorek-oko.webp",
  "/tisk/roll-upy": "/images/rollupy/galerie.webp",
  "/tisk/billboardy-a-citylighty": "/images/reklamni-plocha-opava.webp",
  "/tisk/potisk-predmetu": "/images/potisk-predmetu-metry.webp",
  "/tisk/tapety": "/images/tapety/kvetiny.webp",
  "/reklama/reklamni-textil": "/images/visibly-service-textil-optimized.jpg",
  "/polepy/interierove-polepy": "/images/orientacni-systemy/sklo.webp",
  "/polepy/rezana-grafika": "/images/vylohy-ostrava/montaz.webp",
  "/reklama/interierova-reklama": "/images/interierova-reklama/recepce.webp",
  "/reklama/venkovni-reklama": "/images/realizace-andante-hero-optimized.jpg",
  "/webdesign": "/images/webdesign/staveris-desktop.webp",
  "/pro-agentury": "/images/agentury/natisky.webp",
};

export function servicePhoto(href: string) {
  const path = href.split("#")[0];
  return covers[path] ?? temaListy(path, null).photo;
}
