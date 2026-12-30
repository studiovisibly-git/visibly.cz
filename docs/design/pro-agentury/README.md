# Tisk pro agentury a grafická studia

[Úvod](uvod.webp) · [Telefon](telefon.webp) · [Dvě PDF](data.webp) · [Tisk](tisk.webp) · [Oka](oka.webp) · [Zásilky](baliky.webp)

Adresa `/pro-agentury` zůstává stejná. Karta STR-02 z plánu SEO rozlišuje nacenění konkrétní zakázky a žádost o partnerský ceník. Hlavní akcí je nacenění tisku z dat agentury. Ceník má samostatnou cestu v sekci o spolupráci. Stávající odkaz `#co-vyrobite` míří dál na nabídku.

## Rozložení a podklady

- [Společný rám detailu](../../../components/ServiceDetail.tsx) vychází z řádků Home 1, velkého záběru z Technologií a rozcestníku detailu bannerů. Úvod používá stávající [film z tiskárny](../../../public/video/technologie/prehled-stroj.webm), tlačítko pro zastavení a statický úvodní snímek.
- [Cesta zakázky](../../../app/pro-agentury/PrintJourney.tsx) staví vedle sebe pracovní plochu a rozpis kalkulace. Na telefonu jsou přepínače přímo pod obrázkem. Po vstupu do záběru přehraje čtyři kroky jen jednou. Při pauze, přepnutí záložky nebo odrolování si pamatuje zbývající čas kroku. Ruční volba automatické přehrávání ukončí. Při omezení pohybu si kroky přepíná návštěvník.
- [Ukázka výroby](../../../app/pro-agentury/PrintIllustration.tsx) kombinuje [čtyři fotorealistické vizualizace](podklady.md) s animovaným průchodem grafiky po délce role Epsonu. Barevná vrstva se promítá na plachtu podle snímku o rozměru 1 484 × 1 060 bodů. Při změně výřezu je potřeba upravit i polohu válců a tiskové hlavy. Další kroky ukazují odlesk na okách a přeostření mezi štítky zásilek. Motiv desky odkazuje na [oranžovou a modrou sérii plakátů Jazz](../../../public/images/plakaty/serie.webp) z průvodce partnerským tiskem. Dvě PDF, šest plachet a dvě adresy jsou příklad. Oranžová a modrá verze rozlišují pobočky. Šest kusů po 3 × 1 m tvoří 18 m² hotové plochy a 48 m lemu. Skutečná spotřeba materiálu závisí i na technologii a rezervách na dokončení. Ceny zůstávají na individuální nabídce.
- Čtyři kruhy podle Core Services vedou k tisku na roli, fóliím, deskám a papíru. Až po nabídce tisku jsou doplňkové služby.
- [Realizace](../../../app/pro-agentury/page.tsx) v kompozici Work 3 využívají stávající fotografie [Hotelu Andante](https://www.visibly.cz/realizace/hotel-andante) a [WIT WIT](https://www.visibly.cz/realizace/witwit). PhotoViews porovnává arch a kartičku [BBQ ART](https://www.visibly.cz/realizace/bbq-art). Ukazují výsledek tisku. U klientů neuvádíme nedoložené zapojení agentury.

## Hromadná kalkulace

[Jeden výrobek](zadani.webp) · [Excel](excel.webp) · [Rozpis a mapa](rozpis.webp) · [Rozpis na telefonu](rozpis-mobil.webp) · [Rozdělení kusů](rozdeleni-mobil.webp) · [Předání do kontaktu](kontakt.webp)

[Konfigurátor](../../../app/pro-agentury/AgencyPrint.tsx) používá PrintProof s rozměry v mm. Obrázek před zadáním rozměrů je ukázkový. Procházení kroků animace nemění poptávku. Vzor se načte výslovným kliknutím, rozpracované zadání zůstane chráněné. Při změně produktu se zruší původní materiál a dokončení. Počty platí za celou objednávku. Počet motivů už výměru nenásobí.

Rozpis používá řádky s fotografickými vzorky podle Core Services. Na telefonu dostávají přednost názvy, rozměry a počty. Vedle rozpisu nebo pod ním je stejná [mapa](../../../components/RegionMap.tsx) jako na stránce Moravskoslezského kraje. V editoru zadává město, v přehledu ukazuje součet za všechny jeho pobočky a umožňuje přidat další výrobek. Závěrečný součet podle materiálů a akce k nacenění navazují na pole předání a termínu.

- [Vložení tabulky](../../../lib/agency-import.ts) přijímá zkopírované buňky i české CSV se středníkem. Bez záhlaví patří do prvních čtyř sloupců výrobek, šířka, výška a počet kusů. S názvy sloupců lze změnit pořadí a sloučit rozměry. Hodnoty se převádějí na celé milimetry. Chybný řádek zablokuje vložení celé skupiny do opravy.
- [Rozdělení](../../../lib/agency-allocation.ts) přesouvá kusy ze stávající položky. Při více motivech se zadává každá pobočka zvlášť. Kopie položky naopak zvyšuje náklad. Příklad z Excelu má 6 plachet a 10 fólií, celkem 38 m². Z toho 24 m² patří Ostravě a 14 m² Opavě. Otevře ho i adresa `/pro-agentury?vzor=kampan#zadani`.
- Odkaz z regionální mapy předvyplní město. Vzor `/pro-agentury?vzor=kraj#zadani` zachová rozdělení plachet pro Krnov a Havířov včetně požadavku na montáž.

## Předání do poptávky

[Jeden výrobek](../../../lib/agency-order.ts) bez pobočky a montáže zachovává dosavadní předání přes parametry odkazu. U [rozpisu](../../../lib/agency-draft.ts) odkaz obsahuje pouze náhodný identifikátor. Výrobní údaje zůstanou v záložce. Samotný odkaz není sdílený rozpis. Kontaktní údaje a poznámku uchovává formulář během úpravy téhož rozpisu jen v paměti. [Ceník](https://www.visibly.cz/kontakt?sluzba=pro-agentury&rezim=cenik#poptavka) má samostatný režim bez rozměrů a počtů.

[Testy přenosu](../../../lib/agency-order.test.mjs) pokrývají i oddělení ceníku. Samostatně se ověřuje [vložení tabulky](../../../lib/agency-import.test.mjs), [dělení kusů](../../../lib/agency-allocation.test.mjs), [součet a předání až 30 položek](../../../lib/agency-batch.test.mjs) a [propojení s regionem](../../../lib/region-order.test.mjs).
