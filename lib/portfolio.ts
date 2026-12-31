import { OBLASTI, oblastSluzby } from "./poptavka";
import { allServices } from "./services";
import { vsechnyStitky } from "./stitky";
import type { Work } from "./types";

/** Používáme stejné obory jako v poptávce, včetně samostatné volby pro textil. */
const groups = [
  ["tisk", "Tisk", OBLASTI.tisk],
  ["polepy", "Polepy", OBLASTI.polep],
  ["reklama", "Reklama", OBLASTI.reklama],
  ["textil", "Textil", OBLASTI.textil],
  ["studio", "Logo a web", OBLASTI.studio],
] as const;

export function portfolioGroups(works: Work[]) {
  const tags = vsechnyStitky(works);
  const filters = groups.map(([slug, label, area]) => {
    const services = tags.filter(tag => {
      const service = allServices.find(s => s.slug === tag.slug)!;
      return oblastSluzby(tag.slug, service.hub) === area;
    }).map(tag => ({ ...tag, count: works.filter(w => w.stitky.includes(tag.slug)).length }));
    const count = works.filter(w => services.some(s => w.stitky.includes(s.slug))).length;
    return { slug, label, services, count };
  }).filter(group => group.count);
  const services = technologyFilters.map(t => ({
    ...t, count: works.filter(w => w.technologies?.includes(t.slug)).length,
  })).filter(t => t.count);
  if (!services.length) return filters;
  const count = works.filter(w => w.technologies?.length).length;
  return [...filters, { slug: "technologie", label: "Technologie", count, services }];
}

export const technologyFilters = [
  { slug: "solventni-tisk", label: "Solventní tisk", href: "/technologie/solventni-tisk" },
  { slug: "uv-tisk-na-desky", label: "UV tisk na desky", href: "/technologie/uv-tisk-na-desky" },
  { slug: "rezaci-ploter", label: "Řezací plotr", href: "/technologie/rezaci-ploter" },
];

export function workTechnologies(work: Work) {
  return technologyFilters.filter(t => work.technologies?.includes(t.slug));
}

// Volitelný výběr snímku a titulku. O zařazení do filtru rozhodují výhradně štítky zakázky.
// První pohled je výchozí. U oboru vyhrává první odpovídající snímek v redakčním pořadí.
type Shot = [image: string, title: string, ...services: string[]];
const selection: Record<string, Shot[]> = {
  "bbq-art": [
    ["bbqart-hero", "Polep zrcadlového food trucku", "polepy-aut"],
    ["bbqart-samolepky", "Samolepky na věrnostní kartičky", "samolepky-a-folie"],
    ["bbqart-textil", "Stříbrné logo na tričkách pro obsluhu", "reklamni-textil"],
    ["bbqart-poukazka", "Dárkové poukazy na stříbrném papíru", "tiskoviny"],
    ["bbqart-hero", "Food truck a venkovní bannery", "bannery-a-plachty"],
  ],
  "hotel-andante": [
    ["andante-kavarna", "Prostorové logo na dřevěných lamelách", "3d-loga"],
    ["andante-hero", "Jedenáctimetrový banner na fasádě", "bannery-a-plachty"],
    ["andante-dvere", "Pískovaná fólie na vstupních dveřích", "rezana-grafika"],
    ["andante-recepce", "Polep recepčního pultu", "interierove-polepy"],
    ["andante-logo", "Nová podoba hotelového loga", "navrh-loga-a-vizualni-identity"],
    ["andante-fotoobrazy", "Fotoobrazy do hotelových pokojů", "tisk-fotoobrazu"],
  ],
  ribenhouse: [
    ["ribenhouse-hero", "Výložní banner nad pražskou ulicí", "bannery-a-plachty"],
    ["ribenhouse-3d-logo", "Prostorové logo ve vstupní hale", "3d-loga"],
    ["ribenhouse-cedulky", "Směrovky k apartmánům z dibondu", "orientacni-systemy"],
    ["ribenhouse-vstup", "Řezaná grafika nad vchodem", "rezana-grafika"],
  ],
  witwit: [
    ["witwit-logo", "Celopolep dodávky do matné černé", "polepy-dodavek"],
    ["witwit-letaky", "Letáky pro hotelové recepce", "tiskoviny", "letaky"],
    ["witwit-logo", "Bílé logo na tmavém skle", "rezana-grafika"],
  ],
  "ps-green": [
    ["ps-green-textil-tiskoviny", "Trička a mikiny pro celý tým", "reklamni-textil"],
    ["ps-green-polep", "Polep firemního pick-upu", "polepy-aut"],
    ["ps-green-textil-tiskoviny", "Vizitky a firemní tiskoviny", "tiskoviny"],
  ],
  reformlab: [
    ["reformlab-polep", "Polep výlohy a dveří studia", "polepy-vyloh", "interierove-polepy"],
    ["reformlab-poukazy", "Dárkové poukazy do studia", "tiskoviny"],
    ["reformlab-hero", "Identita a web pilates studia", "navrh-loga-a-vizualni-identity", "webdesign"],
  ],
  linealux: [
    ["linealux-hero", "Vizuální identita showroomu", "navrh-loga-a-vizualni-identity"],
    ["linealux-web", "Webová prezentace showroomu", "webdesign"],
    ["linealux-polep", "Návrh značení showroomu", "interierova-reklama"],
  ],
  "rezani-betonu": [
    ["rezani-betonu-hero", "Cedule na fasádu provozovny", "reklamni-cedule"],
    ["rezani-betonu-brand", "Logo pro stavební firmu", "navrh-loga-a-vizualni-identity"],
    ["rezani-betonu-hero", "Označení provozovny a banner u silnice", "bannery-a-plachty"],
  ],
};

// Kruh ukazuje práci zblízka, během montáže nebo před změnou.
const closeups: Record<string, string> = {
  "bbqart-hero": "bbqart-polep",
  "bbqart-samolepky": "bbqart-vernostni",
  "bbqart-poukazka": "bbqart-sada",
  "bbqart-textil": "bbqart-sada",
  "andante-kavarna": "andante-logo",
  "andante-hero": "andante-drzak",
  "ribenhouse-3d-logo": "ribenhouse-montaz",
  "ribenhouse-hero": "ribenhouse-vstup",
  "witwit-logo": "witwit-pred",
  "reformlab-polep": "reformlab-hero",
};

export function portfolioShots(work: Work) {
  const media = [work.hero, work.cover, ...work.sections.flatMap(s => [s.media, s.second])];
  const isPreview = (label: string) => label.startsWith("Vizualizace");
  if (work.views?.length || work.technologies || isPreview(work.hero.label)) {
    const photos = [work.hero, ...work.sections.flatMap(s => [s.media, s.second])].filter(m => !!m);
    const overview = {
      photo: 0, title: work.previewTitle ?? work.title,
      tags: work.views?.length ? [] : [...work.stitky, ...(work.technologies ?? [])],
    };
    const views = [overview, ...(work.views ?? [])];
    return views.map(({ photo, title, tags }) => {
      const current = photos[photo];
      if (!current) throw new Error(`U realizace ${work.slug} chybí snímek ${photo}`);
      return {
        src: current.src, alt: current.alt ?? current.label, tags,
        title: isPreview(current.label) ? `Vizualizace · ${title}` : title,
        detail: photos.find(m => m.src !== current.src && !isPreview(m.label))?.src,
      };
    });
  }
  function getPhoto(key: string) {
    const photo = media.find(m => m?.src === `/images/realizace-${key}-optimized.jpg`);
    if (!photo) throw new Error(`U realizace ${work.slug} chybí fotografie ${key}`);
    return photo;
  }
  const views = selection[work.slug]?.map(([key, title, ...tags]) => {
    const photo = getPhoto(key);
    const detail = closeups[key] ? getPhoto(closeups[key]).src : undefined;
    return { src: photo.src, alt: photo.alt ?? title, title, tags, detail };
  });
  return views ?? [{
    src: work.hero.src, alt: work.hero.alt ?? work.hero.label,
    detail: media.find(m => m?.src && m.src !== work.hero.src)?.src,
    title: work.previewTitle ?? work.deliverables[0] ?? work.title, tags: work.stitky,
  }];
}
