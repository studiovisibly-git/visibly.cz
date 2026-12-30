# UV tisk na desky v Opavě

| Náhled | Počítač | Mobil |
| --- | --- | --- |
| Tiskárna | [Úvod](uvod.webp) | [Úvod](mobil.webp) |
| Plexisklo a dřevo | [Porovnání](srovnani.webp) | [Porovnání](srovnani-mobil.webp) |
| Krycí bílá | [Detail peří](bila.webp) · [Samostatná bílá](vrstva.webp) | [Detail peří](bila-mobil.webp) |
| Konfigurátor | [Série osmi desek](kalkulace.webp) | [Výchozí rozměry](kalkulace-mobil.webp) |

## Od tiskárny k zakázce

Stávající stránka `/technologie/uv-tisk-na-desky` vysvětluje přímý potisk pevného materiálu. Výroba je v Opavě. Dopravu a montáž nabízíme v Ostravě i v celém Moravskoslezském kraji. Pro obecný výběr technologie odkazujeme na velkoformátový tisk. Vlastní realizaci ukazují původní snímky orientačního značení RIBEN HOUSE v Praze.

[Animace ve WebM](../../../public/video/technologie/desky-uv.webm) má 258 snímků při 30 snímcích za sekundu. Druhou možností přehrávání je [MP4](../../../public/video/technologie/desky-uv.mp4). Pohyb vozíku, posun desky na pásu, nanášení motivu, kontaktní stín i světlo lamp se počítaly pro každý snímek v perspektivě. Jde o ilustrační vizualizaci principu tisku. Podobu Agfy Anapurna M2050i ukazuje [video výrobce](https://www.youtube.com/watch?v=cIPUovcBuUg). Při omezení pohybu je vidět [statický snímek](../../../public/images/desky-uv/stroj.webp). Přehrávání lze spustit ručně.

## Materiály a bílá

[Zadání pro ImageGen](prompty.json) obsahuje [motiv ledňáčka](../../../public/images/desky-uv/lednacek.webp), výchozí podklad pro textury tiskárny a pět vzorků. Základem bylo [čiré plexisklo](../../../public/images/desky-uv/plexi.webp). Stejnou scénu mají [Dibond](../../../public/images/desky-uv/dibond.webp), [pěněné PVC](../../../public/images/desky-uv/pvc.webp), [sklo](../../../public/images/desky-uv/sklo.webp) a [dřevo](../../../public/images/desky-uv/drevo.webp).

[Vzorník](../../../components/technologie/BoardStudy.tsx) dovoluje překrýt libovolné dva povrchy. V detailu peří zůstává motiv bez podtisku částečně průhledný. Samostatná bílá silueta ukazuje rozsah krytí. Ukázky jsou orientační. Pro kontrolu přilnavosti inkoustu a barvy na vlastním povrchu stránka nabízí zkoušku na vzorku.

## Rozměry a předání

[Konfigurátor](../../../components/technologie/BoardPlanner.tsx) přebírá volbu až po výslovném výběru materiálu. Při prohlížení vzorků si zákazník zachová rozepsané zadání. [Výpočet](../../../lib/board-order.ts) vychází z [technického listu výrobce](https://www.sseworldwide.co.uk/wp-content/uploads/2017/02/Anapurna-M2050i.pdf#page=4). Zohledňuje otočení, šířku tisku s okraji a bez nich, délku stolů a tloušťku desky. Vhodnost povrchu a plošnou hmotnost ověří výroba.

V samostatném náhledu jsme v Chromiu a WebKitu zkontrolovali šířky 320 až 1 920 px, přehrávání s omezením pohybu i bez něj, ovládání posuvníků, neplatné hodnoty, odkaz na kontakt při vypnutém JavaScriptu a cestu z konfigurátoru do poptávky i zpět. U tří desek z vlastního plexiskla o rozměru 230,5 × 170 cm vyšla plocha 11,76 m². V kontaktu zůstala i tloušťka 4,5 mm, bílá, montáž a lokalita Ostrava. Testovací poptávka se neodesílala. [Automatické testy objednávky](../../../lib/board-order.test.mjs) pokrývají také neplatné nebo neúplné odkazy.
