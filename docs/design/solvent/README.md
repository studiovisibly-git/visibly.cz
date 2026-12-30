# Solventní tisk v Opavě

| Ukázka | Počítač | Mobil |
| --- | --- | --- |
| Epson při tisku | [Úvod](uvod.webp) | [Úvod](uvod-mobil.webp) |
| Matná a lesklá laminace | [Porovnání](odlesk.webp) | [Porovnání](odlesk-mobil.webp) |
| Čtyři výtisky 400 × 200 cm | [Dělení motivu](rozmer.webp) | [Dělení motivu](rozmer-mobil.webp) |

Stránka na adrese `/technologie/solventni-tisk` doplňuje velkoformátový tisk. Rozlišuje dodávku potištěné fólie a polep s montáží. Zákazník může navázat přímo ze stránky velkoformátu se zadanými rozměry, materiálem, počtem a lokalitou.

## Ukázky z výroby

Úvod používá [záběr z tiskárny](../../../public/video/technologie/solvent-tisk-v-pohybu.webm) se záložním [MP4](../../../public/video/epson-tisk-mini.mp4). Video se po odchodu ze záběru zastaví. Při omezení pohybu si uživatel přehrávání zapne sám. Arch samolepek a fotografie polepu na stříbrné fólii patří k realizaci BBQ Art Bistro v Opavě.

V porovnání laminací jsou dva ilustrační vzorky se [stejným motivem](../../../public/images/fotoobrazy/pobrezi.webp). Posuvník mění směr světla na obou vzorcích zároveň. Jde o simulaci, odstín a povrch ověříme na nátisku. Samotný posun světla nemění zadání. Až výběr laminace nastaví samolepicí fólii a povrch v konfigurátoru.

## Šířka média a potisknutelná plocha

[Epson pro SC-S80610](https://www.epson.cz/cs_CZ/produkty/tisk%C3%A1rny/large-format/surecolor-s80610/p/20156) uvádí 64″ a v režimu 1 boční okraje 3 mm na každé straně. Pro náhled na nejširší roli používáme nominální šířku média 1 626 mm a tiskovou šířku 1 620 mm. Využitelný rozměr ovlivní dostupný materiál, přesahy a ořez. Náhled ukazuje orientační dělení před těmito úpravami. Do poptávky patří hotový rozměr a počet výtisků.

[Společný výpočet](../../../lib/roll-layout.ts) porovná obě orientace v celých milimetrech. Na Epsonu se 240 × 120 cm po otočení vejde v jednom kuse, u 400 × 200 cm vyjdou dva díly. U plachty této velikosti je alternativou rolový UV tisk na širší Agfě. Výroba je v Opavě, dopravu a montáž lze domluvit pro Ostravu i celý Moravskoslezský kraj.

## Kontrola náhledu

- [Testy objednávky](../../../lib/solvent-order.test.mjs) ověřují mezní rozměry, plochu série, odmítnutí chybných odkazů, volbu laminace a návrat z poptávky.
- V Chromiu a WebKitu jsme ověřili přehrávání, posuvník, volbu všech čtyř materiálů, opravu rozměru i cestu do kontaktu a zpět. U tří kusů 400,5 × 200 cm zůstala plocha 24,03 m², matná laminace, montáž i lokalita Ostrava. Formulář jsme neodeslali.
- Při vypnutém JavaScriptu zůstává dostupné video s ovládáním, popis materiálů a přímý odkaz na kontakt.
