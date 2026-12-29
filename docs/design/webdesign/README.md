# Tvorba webových stránek v Opavě a Ostravě

[Úvod na počítači](uvod.webp) · [Na telefonu](telefon.webp) · [Staveris](staveris.webp) · [Výběr realizace](galerie.webp) · [Výběr typu webu](vyber.webp) · [Zadání redesignu](zadani.webp) · [Loga technologií](technologie.webp) · [SEO a AI](seo.webp) · [Poptávka na mobilu](poptavka.webp)

Adresa zůstává `/webdesign`. Zadání OB-06 doplňuje samostatná ukázka dostupnosti služby v Opavě, možnost první schůzky přes videohovor i předání webu na dálku pro Ostravu a Moravskoslezský kraj, samostatný rozpis provozu a konkrétní příklad obsahového a technického SEO. Orientační cena bez DPH patří ke středně velkému prezentačnímu webu. Pro jednostránkovou vizitku FAQ nabízí úspornější řešení bez pevné částky. Viditelná odpověď i FAQPage používají stejný text. Pořadí ve výsledcích vyhledávání ani zařazení do odpovědi AI web neslibuje.

## Vzhled a ovládání

- Úvod vychází z Home 1. Využívá rám [ServiceDetail](../../../components/ServiceDetail.tsx), typografii Satoshi, kruh za zařízením a vstupy CircleMotion. Vlastní vstupní soubor stránky načítá pouze ukázky potřebné pro Webdesign.
- [Proměna zařízení](../../../app/webdesign/DeviceStage.tsx) mění tvar rámu, výřez a skutečný snímek dané šířky. Po načtení snímků proběhne jednou. Při dotyku či fokusu dá přednost ruční volbě. Ukázka Staveris přechází ze schématu přes grafiku až k dvojici zařízení. Při omezení pohybu je u obou rovnou k dispozici výsledek.
- Po úvodní ukázce PS GREEN pokračuje návštěvník k celé značce, fotkám z výroby a samostatnému detailu realizace. Galerie po vzoru Work 3 propojuje snímek s výběrem zakázek. Na telefonu lze měnit zakázky i tahem.
- [Konfigurátor](../../../app/webdesign/WebPlanner.tsx) pracuje se čtyřmi typy webu. Výběr, počet stránek a doplňky přebírá [kontakt](../../../lib/web-order.ts). Odkaz na stávající web a volný text zůstanou v samotném formuláři. [Testy přenosu](../../../lib/web-order.test.mjs).
- [Dvě možné otázky zákazníka](../../../app/webdesign/SearchStudy.tsx) vycházejí z [popisu štěpkování](https://www.psgreen.cz/#technika). Jde o příklady formulace dotazu. Nezobrazují naměřená hledání ani generované odpovědi.

## Podklady

[Kruhové ukázky](../../../app/webdesign/WebPlanner.tsx) ve výběru rozsahu spojují snímky LineaLux, PS GREEN, Staveris a svatebního webu s drobnou animací. Fungují při najetí, výběru i ovládání klávesnicí. V režimu omezeného pohybu je vybraná volba označená obrysem a vyplněným přepínačem.

[Šest značek technologií](../../../public/logos/webdesign) pochází ze sady [SVG Logos od Gila Barbary](https://icon-sets.iconify.design/logos/). Podklady jsou místní SVG. U značky Astro se v tmavém režimu mění jen písmeno. Viditelný text vedle loga nese celý název technologie.

[Snímky realizací](../../../public/images/webdesign) pocházejí z veřejných webů dne 29. 12. 2026. Jsou uložené místně ve WebP. Cizí weby se otevírají až na žádost návštěvníka. Při změnách na straně klientů je potřeba snímky obnovit.

- [PS GREEN](https://www.psgreen.cz/) a [Staveris](https://staveris.cz/) v rozměrech 1440 × 940, 820 × 1080 a 390 × 844. U PS GREEN se drží stejný okamžik záběru z videa. Výchozí schéma Staveris je zjednodušená ilustrace odvozená z hotového webu.
- [LineaLux](https://linealux.webflow.io/) jako dočasná vizitka, [Smart Phoenix](https://www.smartphoenix.cz/) jako rozsáhlejší web, [Monika a Petr](https://monikaapetr.webflow.io/) jako svatební letenka. Starší weby [Roofvolt](https://www.roofvolt.cz/) a [Jirdos](https://www.jirdos.cz/).
- Fotografie PS GREEN a [ReformLab](https://www.visibly.cz/realizace/reformlab) navazují na stávající portfolio Visibly.

## Poznámky k obsahu

Technologie popisujeme jako možnosti pro nový projekt. Nepřiřazujeme je zpětně konkrétním zakázkám. Odkazy pro další údržbu zahrnují [Astro](https://docs.astro.build/en/concepts/islands/), [React](https://react.dev/), [Next.js](https://nextjs.org/docs/app/getting-started/server-and-client-components), [GitHub](https://docs.github.com/en/get-started/using-git/about-git), [Vercel](https://vercel.com/docs/deployments/environments) a [Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/). Pro další úpravy vyhledávání viz [základy SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) a [průvodce Googlu k vyhledávání s AI](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
