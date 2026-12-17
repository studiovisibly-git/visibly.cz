/** Malý společný slovník drží poptávku v detailu, liště a formuláři pohromadě.
 * Do formuláře pouštíme jen známé dvojice zakázky a služby. */
type Offer = { service: string; label: string; hint: string };
type Project = { name: string; primary: Offer & { brief: string }; alternative?: Offer };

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
};

export function projectOffer(slug: string, choice: "primary" | "alternative" = "primary") {
  const project = Object.hasOwn(projects, slug) ? projects[slug] : undefined;
  const offer = project?.[choice];
  if (!offer || !project) return;
  const query = new URLSearchParams({ sluzba: offer.service, realizace: slug });
  return { ...offer, brief: project.primary.brief, name: project.name, href: `/kontakt?${query}#poptavka` };
}

export function projectFromPath(pathname: string) {
  const slug = /^\/realizace\/([^/]+)$/.exec(pathname)?.[1];
  return slug ? projectOffer(slug) : undefined;
}

export function projectForForm(slug: string | null, service: string) {
  if (!slug) return;
  return [projectOffer(slug), projectOffer(slug, "alternative")].find(offer => offer?.service === service);
}
