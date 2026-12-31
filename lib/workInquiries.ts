import type { OBLASTI } from "./poptavka";

/** Malý společný slovník drží poptávku v detailu, liště a formuláři pohromadě.
 * Do formuláře pouštíme jen známé dvojice zakázky a služby. */
type Item = { key: Exclude<keyof typeof OBLASTI, "poradit">; label: string };
type Offer = { service: string; label: string; hint: string; brief?: string; items?: Item[] };
type Project = { name: string; primary: Offer & { brief: string }; alternative?: Offer; combined?: Offer };

const projects: Record<string, Project> = {
  "bbq-art": {
    name: "BBQ ART Bistro",
    primary: { brief: "Poptat polep", service: "polepy-aut", label: "Poptat polep food trucku", hint: "Pošlete odkaz na fotky boků a výdejního okna. Připište, kam chcete umístit logo." },
    alternative: { service: "reklamni-textil", label: "Poptat trička pro obsluhu", hint: "Napište počty triček podle velikostí, barvu látky a kam chcete umístit logo." },
  },
  "hotel-andante": {
    name: "Hotel Andante",
    primary: { brief: "Poptat banner", service: "bannery-a-plachty", label: "Poptat banner na fasádu", hint: "Přidejte místo montáže, přibližné rozměry banneru a odkaz na fotku fasády z ulice." },
  },
  ribenhouse: {
    name: "Riben House",
    primary: { brief: "Poptat značení", service: "orientacni-systemy", label: "Poptat značení apartmánů", hint: "Kolik dveří a pater potřebujete označit? Přidejte odkaz na fotku chodby nebo půdorys." },
  },
  witwit: {
    name: "WIT WIT",
    primary: { brief: "Poptat celopolep", service: "polepy-dodavek", label: "Poptat polep rozvozové dodávky", hint: "Napište značku a model dodávky. Přidejte odkaz na snímky boku a zadních dveří." },
  },
  "ps-green": {
    name: "PS GREEN",
    combined: {
      service: "firemni-sada",
      brief: "Poptat sadu",
      label: "Poptat celou sadu",
      hint: "Napište model auta, počty triček a mikin podle velikostí a kolik vizitek potřebuje každý člen týmu.",
      items: [
        { key: "polep", label: "Polep auta" },
        { key: "textil", label: "Potisk oblečení" },
        { key: "tisk", label: "Vizitky" },
      ],
    },
    primary: { brief: "Poptat potisk", service: "reklamni-textil", label: "Poptat oblečení pro tým", hint: "Napište, kolik triček a mikin chcete v jednotlivých velikostech a kam má přijít potisk." },
    alternative: { service: "polepy-aut", label: "Poptat polep auta", hint: "Napište značku a model auta. Přidejte fotku boku a údaje, které mají být na voze vidět." },
  },
  reformlab: {
    name: "ReformLab",
    primary: { brief: "Poptat polep výlohy", service: "polepy-vyloh", label: "Poptat polep výlohy studia", hint: "Stačí přibližná šířka a výška každého skla a odkaz na fotku vstupu zvenku." },
  },
  linealux: {
    name: "LineaLux",
    primary: { brief: "Poptat značení", service: "interierova-reklama", label: "Poptat označení showroomu", hint: "Přidejte odkaz na půdorys nebo fotku showroomu. Vyznačte plochy, které chcete označit." },
  },
  "rezani-betonu": {
    name: "Řezání betonu",
    primary: { brief: "Poptat ceduli", service: "reklamni-cedule", label: "Poptat ceduli k provozovně", hint: "Pošlete místo, přibližné rozměry cedule a odkaz na fotku provozovny ze směru příjezdu." },
    alternative: { service: "bannery-a-plachty", label: "Poptat banner na plot", hint: "Napište šířku a výšku volné plochy. Přidejte odkaz na fotku plotu a místo instalace." },
  },
  "stone-partners-polep-vyloh-ostrava": {
    name: "Stone Partners",
    primary: { service: "polepy-vyloh", brief: "Poptat polep", label: "Poptat polep výloh", hint: "Pošlete fotku výloh i s prostorem nad nimi, rozměry skel a město montáže." },
    alternative: { service: "reklamni-cedule", label: "Poptat ceduli", hint: "Přidejte šířku a výšku plochy nad výlohou a fotku fasády." },
  },
  "xtreme-fitness-opava-tisk-plakatu": {
    name: "Xtreme Fitness Gyms",
    primary: { service: "plakaty", brief: "Poptat plakáty", label: "Poptat tisk plakátů", hint: "U každého motivu napište formát a počet výtisků. Připište, jestli potřebujete také samolepku na sklo." },
    alternative: { service: "samolepky-a-folie", label: "Poptat samolepky", hint: "Napište rozměr a zda se samolepka bude lepit zevnitř." },
  },
  "vukies-polep-gastro-voziku": {
    name: "VUKIES",
    primary: { service: "polepy-aut", brief: "Poptat polep", label: "Poptat polep přívěsu", hint: "Pošlete fotky všech stran přívěsu, rozměry a záběr se zvednutým výdejním oknem." },
  },
  "aseita-tisk-lepeni-fototapet-opava": {
    name: "ASEITA",
    primary: { service: "tapety", brief: "Poptat tapetu", label: "Poptat fototapetu", hint: "Přidejte šířku a výšku stěn, místo lepení a fotku povrchu." },
  },
  "vize-pro-opavu-bannery-letaky-polep-mhd": {
    name: "Vize pro Opavu",
    primary: { service: "bannery-a-plachty", brief: "Poptat bannery", label: "Poptat tisk bannerů", hint: "Napište rozměry, počty kusů a způsob uchycení bannerů." },
    alternative: { service: "letaky", label: "Poptat letáky", hint: "Uveďte formát a počet letáků." },
  },
  "pluto-polepy-vozoveho-parku-havirov": {
    name: "PLUTO podpora rodin",
    primary: { service: "polepy-aut", brief: "Poptat polep", label: "Poptat polep vozů", hint: "Kolik vozů potřebujete polepit? Přidejte modely aut a představu o rozdělení montáže na etapy." },
    alternative: { service: "polepy-dodavek", label: "Poptat polep dodávky", hint: "Přidejte fotku boku dodávky a její model." },
  },
  "rkl-opava-kartonovy-fotokoutek": {
    name: "RKL Opava",
    primary: { service: "pos-materialy", brief: "Poptat výrobu", label: "Poptat fotostěnu", hint: "Napište požadovanou výšku fotostěny a jaký tvar má mít otvor pro focení." },
  },
  "zader-dtf-potisk-tymovych-tricek-opava": {
    name: "ZÁDĚR",
    primary: { service: "reklamni-textil", brief: "Poptat trička", label: "Poptat potisk triček", hint: "Napište počty triček podle velikostí, barvu látky a kam chcete umístit motiv." },
  },
  "alkom-security-uv-tisk-ceduli-vitkov": {
    name: "ALKOM Security",
    primary: { service: "reklamni-cedule", brief: "Poptat cedule", label: "Poptat bezpečnostní cedule", hint: "Pošlete rozměr, počet kusů a text, který bude na ceduli." },
  },
  "fashion-for-help-polep-vyloh-opava": {
    name: "Fashion for help",
    primary: { service: "polepy-vyloh", brief: "Poptat polep", label: "Poptat polep výloh", hint: "Přidejte fotku průčelí, šířky skel a co chcete nechat ve výloze viditelné." },
    alternative: { service: "rezana-grafika", label: "Poptat řezanou grafiku", hint: "Přidejte rozměr motivu a fotku místa polepu." },
  },
  "vida-pura-polep-vyloh-ostrava": {
    name: "VIDA PURA",
    primary: { service: "polepy-vyloh", brief: "Poptat polep", label: "Poptat polep provozovny", hint: "Pošlete rozměry výloh a dveří, fotku vstupu a místo instalace." },
    alternative: { service: "rezana-grafika", label: "Poptat řezanou grafiku", hint: "Pošlete text na dveře, rozměr skla a požadovanou barvu fólie." },
  },
  "imunoglukan-polep-lekarny-horni-benesov": {
    name: "Imunoglukan P4H",
    primary: { service: "polepy-vyloh", brief: "Poptat polep", label: "Poptat polep výloh", hint: "Napište počet provozoven a u každé uveďte město a rozměry skel." },
  },
  "hansen-electric-bannery-ostrava-opava": {
    name: "Hansen Electric",
    primary: { service: "bannery-a-plachty", brief: "Poptat bannery", label: "Poptat bannery s montáží", hint: "Přidejte fotku fasády, výšku montáže a rozměry každé plochy." },
    alternative: { service: "potisk-predmetu", label: "Poptat magnetické štítky", hint: "Přidejte rozměr, počet barevných variant a počet kusů." },
  },
  "rage-fitness-polep-vyloh-orlova": {
    name: "Rage Fitness",
    primary: { service: "polepy-vyloh", brief: "Poptat polep", label: "Poptat polep výlohy", hint: "Pošlete záběr celé výlohy včetně rámů a rozměry jednotlivých skel." },
  },
  "rage-fitness-polep-dveri-ostrava-poruba": {
    name: "Rage Fitness",
    primary: { service: "polepy-vyloh", brief: "Poptat polep", label: "Poptat polep dveří", hint: "Pošlete fotku vstupu a rozměry dveří, bočních skel i horního panelu." },
  },
  "mestska-policie-vitkov-uv-tisk-tabulek": {
    name: "Městská policie Vítkov",
    primary: { service: "reklamni-cedule", brief: "Poptat tabulky", label: "Poptat informační tabulky", hint: "Napište rozměr, počet tabulek a případný odkaz pro QR kód." },
  },
  "omap-estate-samolepky-lehatka-opava": {
    name: "OMAP Estate",
    primary: { service: "samolepky-a-folie", brief: "Poptat tisk", label: "Poptat samolepky", hint: "Přidejte velikost, tvar samolepek a počet kusů od každého motivu." },
    alternative: { service: "reklamni-predmety", label: "Poptat lehátka", hint: "Přidejte počet kusů a představu o grafice na plátně." },
  },
  "msa-vystavni-panel-dolni-benesov": {
    name: "MSA",
    primary: { service: "velkoformatovy-tisk", brief: "Poptat panel", label: "Poptat výstavní panel", hint: "Napište rozměr a termín výstavy. Máte už desku, nebo máme dodat celý panel?" },
  },
  "zymax-firemni-cedule-brno": {
    name: "Zymax",
    primary: { service: "reklamni-cedule", brief: "Poptat ceduli", label: "Poptat firemní ceduli", hint: "Napište rozměr desky a zda bude cedule venku. Přidejte text a logo, pokud je máte." },
  },
  "four-beskydy-potisk-termohrnku": {
    name: "FOUR Beskydy",
    primary: { service: "potisk-predmetu", brief: "Poptat potisk", label: "Poptat potisk hrnků", hint: "Přidejte počet kusů, typ hrnku a přibližnou velikost potisku." },
  },
  "pro-slatinu-i-novy-svet-volebni-tisk": {
    name: "Pro Slatinu i Nový Svět",
    primary: { service: "letaky", brief: "Poptat letáky", label: "Poptat tisk letáků", hint: "Uveďte náklad, formát a termín. Připište, jestli budete potřebovat i bannery nebo plakáty." },
  },
  "darkovy-poukaz-trenink-petr-pilat": {
    name: "Trénink s Petrem Pilátem",
    primary: { service: "tiskoviny", brief: "Poptat poukaz", label: "Poptat dárkový poukaz", hint: "Napište, komu poukaz věnujete, co má na něm být a kdy ho potřebujete." },
  },
};

export function projectOffer(slug: string, choice?: "primary" | "alternative" | "combined") {
  const project = Object.hasOwn(projects, slug) ? projects[slug] : undefined;
  if (!project) return;
  // Úvod, lišta a závěr nabízejí celou sadu, kapitoly mohou dál poptat jedinou službu.
  const offer = choice ? project[choice] : project.combined ?? project.primary;
  if (!offer) return;
  const query = new URLSearchParams({ sluzba: offer.service, realizace: slug });
  return { ...offer, brief: offer.brief ?? project.primary.brief, name: project.name, href: `/kontakt?${query}#poptavka` };
}

export function projectFromPath(pathname: string) {
  const slug = /^\/realizace\/([^/]+)$/.exec(pathname)?.[1];
  return slug ? projectOffer(slug) : undefined;
}

export function projectForForm(params: Pick<URLSearchParams, "getAll">) {
  const slugs = params.getAll("realizace");
  const services = params.getAll("sluzba");
  if (slugs.length !== 1 || services.length !== 1) return;
  const slug = slugs[0];
  return [projectOffer(slug, "primary"), projectOffer(slug, "alternative"), projectOffer(slug, "combined")]
    .find(offer => offer?.service === services[0]);
}
