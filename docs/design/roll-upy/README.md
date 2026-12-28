# Roll-upy

[Úvod](uvod.webp) · [Vysunutí](vysunuti.webp) · [Konfigurátor](vyber.webp) · [Zadní strana](otoceni.webp) · [Mobil](mobil.webp) · [Čitelnost](citelnost.webp) · [Pult](pult.webp) · [Kazeta](kazeta.webp) · [Zakázky](realizace.webp)

## Co zákazník řeší

Před akcí potřebuje celý stojan, nebo nový motiv do použitelné kazety. [Detail služby](../../../app/tisk/roll-upy/RollupSections.tsx) odpovídá na obě situace na stejné adrese /tisk/roll-upy. Zachovává poptávku v prvním záběru. Hlavní akce „Poptat roll-up“ funguje i při neúplném výběru.

Podklady pro kompozici jsou příručka visibly-design.md a katalog.md z větve codex/navrhove-podklady a karta OB-06 plánu SEO. Společný ServiceDetail zachovává osy, hierarchii titulků Home 1, nástupy Circle, otázky, drobečkovou navigaci a závěr. ProductIndex zkracuje cestu k výběru, zkoušce čitelnosti, detailu kazety, ukázkám prací a ceně. Na telefonu je první přímá poptávka před ukázkou.

## Pohyb a ovládání

- [RollupHero](../../../app/tisk/roll-upy/RollupHero.tsx) přebírá čtvercovou plochu detailu bannerů a ruční ovládání ukázky dárků. [Stand](../../../app/tisk/roll-upy/Stand.tsx) skládá dva záběry galerie. Kazeta s nožkami a podpěrou stojí na místě. Lišta a potištěný pás vyjíždějí z drážky. Každý konec lišty urazí podle perspektivy jinou vzdálenost. Posuvník hlásí výšku v centimetrech. Při omezení pohybu je stojan od začátku rozvinutý.
- [RollupPlanner](../../../app/tisk/roll-upy/RollupPlanner.tsx) vychází z měřítka SizeStudy a výběru z detailu dárků. [ProductView](../../../app/tisk/roll-upy/ProductView.tsx) ukazuje studiové záběry pro jednotlivé šířky. Oboustranný stojan má širší základnu a dva pásy. Při otočení je možné porovnat směr šipky při pohledu z obou stran. Vzorová výška 200 cm je u cizí konstrukce pouze ukázka. Počet potištěných pásů vychází z počtu sestav a stran.
- [ReadingTest](../../../app/tisk/roll-upy/ReadingTest.tsx) zachovává stejnou fotografii při přepnutí titulku a programu. Přiblížení od jednoho do osmi metrů je ilustrační srovnání v omezeném prostoru displeje. Pult ukazuje, které informace budou schované. Poloha posuvníků, otočení stojanu a volba motivu se do poptávky nezapisují.
- [Předání výběru](../../../lib/rollup-order.ts) · [Testy](../../../lib/rollup-order.test.mjs). Poptávka přebírá variantu, šířku, počet stran a stojanů, podklady, den akce a místo. Datum akce zůstane v popisu a termín předání lze zadat dřív. Při výměně formulář připomene fotku celé konstrukce, kazety a lišty.

## Obrazové podklady a další ověření

Motiv HORA propojuje ukázku s dárkovou sadou na /reklama/reklamni-predmety. [Galerie](../../../public/images/rollupy/galerie.webp), [kazeta v galerii](../../../public/images/rollupy/navin.webp), [studiové varianty](../../../public/images/rollupy), pult a detail hliníkové základny jsou fotorealistické ilustrace vytvořené v nástroji Imagegen. [Zadání](prompty.json). Vystavená sestava je ilustrační a slouží ke srovnání rozměrů a čitelnosti.

Dvojice WorkCard v rozložení Work 3 využívá skutečný svislý fasádní banner hotelu Andante v Praze a tiskoviny s oblečením PS GREEN z Opavy. Zákaznické fotografie ukazují, co má být čitelné na dálku a co patří do ruky. V portfoliu zatím chybí fotografie realizovaného roll-upu a detail jeho kazety.

Na kartě OB-06 zůstávají k doplnění reálné prodejní příklady ceny a výrobní lhůty pro sestavu a výměnu ze srovnatelných zakázek. Na stránce jsou nyní položky obou nabídek a postup potvrzení termínu. U nového oboustranného stojanu jsou známé šířky 85 a 100 cm. Jiný rozměr a stávající kazetu ověřuje studio jednotlivě.

Po vydání porovnat v Search Console po 28 a 90 dnech prokliky a zobrazení URL, dotazy „potisk rollupu“, „výroba rollupu“ a spojení s Opavou a Ostravou. Ve skutečných poptávkách zvlášť vyhodnotit nové sestavy a výměny.
