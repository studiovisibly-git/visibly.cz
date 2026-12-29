# Tisk pro agentury a grafická studia

[Úvod](uvod.webp) · [Telefon](telefon.webp) · [Dvě PDF](data.webp) · [Tisk](tisk.webp) · [Oka](oka.webp) · [Zásilky](baliky.webp) · [Vzor v konfigurátoru](zadani.webp) · [Předání do kontaktu](kontakt.webp)

Adresa `/pro-agentury` zůstává stejná. Karta STR-02 z plánu SEO rozlišuje nacenění konkrétní zakázky a žádost o partnerský ceník. Hlavní akcí je nacenění tisku z dat agentury. Ceník má samostatnou cestu v sekci o spolupráci. Stávající odkaz `#co-vyrobite` míří dál na nabídku.

## Rozložení a podklady

- [Společný rám detailu](../../../components/ServiceDetail.tsx) vychází z řádků Home 1, velkého záběru z Technologií a rozcestníku detailu bannerů. Úvod používá stávající [film z tiskárny](../../../public/video/technologie/prehled-stroj.webm), tlačítko pro zastavení a statický úvodní snímek.
- [Cesta zakázky](../../../app/pro-agentury/PrintJourney.tsx) staví vedle sebe pracovní plochu a rozpis kalkulace. Na telefonu jsou přepínače přímo pod obrázkem. Po vstupu do záběru přehraje čtyři kroky jen jednou. Při pauze, přepnutí záložky nebo odrolování si pamatuje zbývající čas kroku. Ruční volba automatické přehrávání ukončí. Při omezení pohybu si kroky přepíná návštěvník.
- [Ukázka výroby](../../../app/pro-agentury/PrintIllustration.tsx) kombinuje [čtyři fotorealistické vizualizace](podklady.md) s animovaným průchodem grafiky po délce role Epsonu. Barevná vrstva se promítá na plachtu podle snímku o rozměru 1 484 × 1 060 bodů. Při změně výřezu je potřeba upravit i polohu válců a tiskové hlavy. Další kroky ukazují odlesk na okách a přeostření mezi štítky zásilek. Motiv desky odkazuje na [oranžovou a modrou sérii plakátů Jazz](../../../public/images/plakaty/serie.webp) z průvodce partnerským tiskem. Dvě PDF, šest plachet a dvě adresy jsou příklad. Oranžová a modrá verze rozlišují pobočky. Šest kusů po 3 × 1 m tvoří 18 m² hotové plochy a 48 m lemu. Skutečná spotřeba materiálu závisí i na technologii a rezervách na dokončení. Ceny zůstávají na individuální nabídce.
- Čtyři kruhy podle Core Services vedou k tisku na roli, fóliím, deskám a papíru. Až po nabídce tisku jsou doplňkové služby.
- [Realizace](../../../app/pro-agentury/page.tsx) v kompozici Work 3 využívají stávající fotografie [Hotelu Andante](https://www.visibly.cz/realizace/hotel-andante) a [WIT WIT](https://www.visibly.cz/realizace/witwit). PhotoViews porovnává arch a kartičku [BBQ ART](https://www.visibly.cz/realizace/bbq-art). Ukazují výsledek tisku. U klientů neuvádíme nedoložené zapojení agentury.

## Předání do poptávky

[Konfigurátor](../../../app/pro-agentury/AgencyPrint.tsx) používá PrintProof s rozměry v mm. Obrázek před zadáním rozměrů je ukázkový. Procházení kroků animace nemění poptávku. Vzor se načte výslovným kliknutím, rozpracované zadání zůstane chráněné. Při změně produktu se zruší původní materiál a dokončení. Počty platí za celou objednávku. Počet motivů už výměru nenásobí.

[Přenos](../../../lib/agency-order.ts) ukládá do odkazu pouze hodnoty z uzavřených seznamů, číselné údaje a datum. Kontaktní údaje, jména příjemců, rozpis poboček a odkazy na podklady patří až do formuláře. V obou případech zůstává zdrojem „Tisk pro agentury“. [Ceník](https://www.visibly.cz/kontakt?sluzba=pro-agentury&rezim=cenik#poptavka) má samostatný režim bez rozměrů a počtů.

[Testy přenosu](../../../lib/agency-order.test.mjs) pokrývají také neplatné a duplicitní volby, kolize s jinými službami a oddělení poptávky od ceníku.
