import type { LinkItem } from "./types";

type MenuLink = LinkItem & { group: string };
export type NavItem = LinkItem & (
  | { children?: never }
  | { children: MenuLink[]; photo: string; overview: string }
);

/** Slugy odpovídají schválené sitemapě. Pořadí odkazů využívá mapa webu.
 * Obě nabídky v hlavičce je seskupí podle toho, co chce návštěvník vyrobit. */
export const tiskLinks: MenuLink[] = [
  { label: "Velkoformátový tisk", href: "/tisk/velkoformatovy-tisk", group: "Velké formáty" },
  { label: "Bannery a plachty", href: "/tisk/bannery-a-plachty", group: "Velké formáty" },
  { label: "Samolepky a fólie", href: "/tisk/samolepky-a-folie", group: "Fólie a dekorace" },
  { label: "Potisk předmětů", href: "/tisk/potisk-predmetu", group: "Tiskoviny a propagace" },
  { label: "Tisk tapet", href: "/tisk/tapety", group: "Fólie a dekorace" },
  { label: "Roll-upy", href: "/tisk/roll-upy", group: "Velké formáty" },
  { label: "Billboardy a citylighty", href: "/tisk/billboardy-a-citylighty", group: "Velké formáty" },
  { label: "Plakáty", href: "/tisk/plakaty", group: "Tiskoviny a propagace" },
  { label: "Letáky", href: "/tisk/letaky", group: "Tiskoviny a propagace" },
  { label: "Tiskoviny", href: "/tisk/tiskoviny", group: "Tiskoviny a propagace" },
  { label: "POS materiály", href: "/tisk/pos-materialy", group: "Tiskoviny a propagace" },
  { label: "Tisk fotoobrazů", href: "/tisk/tisk-fotoobrazu", group: "Fólie a dekorace" },
];

export const polepyLinks: MenuLink[] = [
  { label: "Polepy aut", href: "/polepy/polepy-aut", group: "Vozidla" },
  { label: "Polepy dodávek", href: "/polepy/polepy-dodavek", group: "Vozidla" },
  { label: "Polepy výloh", href: "/polepy/polepy-vyloh", group: "Výlohy a interiéry" },
  { label: "Interiérové polepy", href: "/polepy/interierove-polepy", group: "Výlohy a interiéry" },
  { label: "Řezaná grafika", href: "/polepy/rezana-grafika", group: "Výlohy a interiéry" },
];

export const reklamaLinks: MenuLink[] = [
  { label: "Reklamní cedule", href: "/reklama/reklamni-cedule", group: "Cedule a nápisy" },
  { label: "Světelná reklama", href: "/reklama/svetelna-reklama", group: "Cedule a nápisy" },
  { label: "3D loga", href: "/reklama/3d-loga", group: "Cedule a nápisy" },
  { label: "Venkovní reklama", href: "/reklama/venkovni-reklama", group: "Označení prostor" },
  { label: "Interiérová reklama", href: "/reklama/interierova-reklama", group: "Označení prostor" },
  { label: "Orientační systémy", href: "/reklama/orientacni-systemy", group: "Označení prostor" },
  { label: "Reklamní textil", href: "/reklama/reklamni-textil", group: "Potisk" },
  { label: "Reklamní předměty", href: "/reklama/reklamni-predmety", group: "Potisk" },
];

/**
 * Technologie s vlastní stránkou. Výčet je tu schválně ručně, i když
 * `lib/technologie.ts` zná totéž: navigaci čte hlavička, tedy klientský
 * kód, a import dat technologií by do bundlu přibalil parametry, přednosti
 * i celé FAQ všech strojů. Kdo přidá technologii, přidá i řádek sem.
 */
export const technologieLinks: MenuLink[] = [
  { label: "Solventní tisk", href: "/technologie/solventni-tisk", group: "Tisk z role a řezání" },
  { label: "UV tisk na desky", href: "/technologie/uv-tisk-na-desky", group: "Přímý tisk" },
  { label: "Rolový UV tisk", href: "/technologie/rolovy-uv-tisk", group: "Tisk z role a řezání" },
  { label: "UV tisk na předměty", href: "/technologie/uv-tisk-na-predmety", group: "Přímý tisk" },
  { label: "Řezací plotr", href: "/technologie/rezaci-ploter", group: "Tisk z role a řezání" },
];

export const studioLinks = [
  {
    label: "Logo a vizuální identita", shortLabel: "Logo a identita", href: "/navrh-loga-a-vizualni-identity",
    photo: "/images/realizace-rezani-betonu-brand-480.jpg",
    detail: "Návrh loga, barvy, písmo a manuál značky.",
  },
  {
    label: "Tvorba webových stránek", shortLabel: "Webdesign", href: "/webdesign",
    photo: "/images/realizace-ps-green-480.jpg",
    detail: "Webdesign od jednoduché vizitky po firemní web.",
  },
];

export const mainNav: NavItem[] = [
  {
    label: "Tisk", href: "/tisk", children: tiskLinks,
    overview: "Přehled tisku", photo: "/images/technologie/arch-po-vyrezu.webp",
  },
  {
    label: "Polepy", href: "/polepy", children: polepyLinks,
    overview: "Všechny polepy", photo: "/images/realizace-ps-green-polep-480.jpg",
  },
  {
    label: "Reklama", href: "/reklama", children: reklamaLinks,
    overview: "Přehled reklamy", photo: "/images/realizace-ribenhouse-montaz-optimized.jpg",
  },
  { label: "Realizace", href: "/realizace" },
  {
    label: "Technologie", href: "/technologie", children: technologieLinks,
    overview: "Všechny technologie", photo: "/images/technologie/solvent-pohled-ze-stroje.webp",
  },
  { label: "O nás", href: "/o-nas" },
  { label: "Kontakt", href: "/kontakt" },
];

export const groupedNav = mainNav.map(item => {
  if (!item.children) return { ...item, groups: null };
  const links = item.children;
  const groups = Array.from(new Set(links.map(link => link.group)), title => ({
    title, links: links.filter(link => link.group === title),
  }));
  return { ...item, groups };
});

// Studio nemá vlastní rozcestník. Na mobilu vedou obě služby rovnou na detail.
const studio = { label: "Logo a web", services: studioLinks };
type DesktopItem = (typeof groupedNav)[number] | typeof studio;
export const desktopNav = groupedNav.flatMap<DesktopItem>(item =>
  item.href === "/reklama" ? [item, studio] : [item]
);

/** Řazení podle skupin a odkazů v hlavičce. Služby mimo menu zůstanou v původním pořadí na konci. */
export function byMenuOrder(path: string) {
  const links = groupedNav.find(item => item.href === path)?.groups?.flatMap(group => group.links) ?? [];
  const order = new Map(links.map(({ href }, index) => [href, index]));
  const position = (href: string) => order.get(href) ?? links.length;
  return (a: Pick<LinkItem, "href">, b: Pick<LinkItem, "href">) => position(a.href) - position(b.href);
}

export const footerCompanyLinks: LinkItem[] = [
  { label: "Realizace", href: "/realizace" },
  { label: "Technologie", href: "/technologie" },
  { label: "O nás", href: "/o-nas" },
  { label: "Průvodce", href: "/pruvodce" },
  { label: "Kalkulačky a konfigurátory", href: "/nastroje" },
  { label: "Pro agentury", href: "/pro-agentury" },
  { label: "Reklamní plochy Opava", href: "/reklamni-plochy-opava" },
  { label: "Kontakt", href: "/kontakt" },
];
