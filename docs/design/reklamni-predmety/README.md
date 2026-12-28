# Reklamní předměty a firemní dárky

[Otevřená sada](uvod.webp) · [Páska na krabici](viko.webp) · [Výběr a rozpočet](vyber.webp) · [Telefon](mobil.webp) · [BBQ ART](realizace.webp) · [Dvě další realizace](balicek.webp)

## Úkol stránky

Na [stránce dárků](../../../app/reklama/reklamni-predmety/GiftDetail.tsx) vybírá firma předměty pro klienty, tým nebo návštěvníky akce. Kdo už výrobky má, může přejít k [potisku vlastních předmětů](../../../components/PrintDetailSections.tsx). Ověření technologie patří na /technologie/uv-tisk-na-predmety. Podklady pro návrh jsou v příručkách visibly-design.md a katalog.md a v kartě OB-06 v docs/seo-plan.md ve větvi codex/navrhove-podklady.

V úvodu jsou posunuté řádky z Home 1 a vedle nich plocha pro jeden výrobek podle detailu samolepek. Na telefonu dostává přednost přímá poptávka. Pod rozcestníkem ProductIndex přichází výběr dárku, porovnání tří potisků na stejném víku, práce pro BBQ ART, dvojice karet WorkCard v posunuté galerii, rozpočet a předání. Otázky a závěr dodává ServiceDetail.

## Rozbalení

[GiftBox](../../../app/reklama/reklamni-predmety/GiftBox.tsx) je pro sadu, u které je důležité pořadí rozbalení a společný motiv na součástech. Podobně jako u přehrávače v detailu bannerů vyhradíme ovládání vlastní plochu. Měděná páska sjede, víko se otočí kolem zadní hrany a postupně se otevřou dva překrývající se listy papíru. Podkladová produktová fotografie zůstává na místě. Vzhled víka, kresba hor, textura papíru a světlo jsou vytvořené v CSS a SVG.

Rozbalení se jednou přehraje, až je krabička v záběru. Lze je zastavit, přehrát znovu nebo nastavit libovolnou fázi posuvníkem. Na klávesnici fungují šipky, Home a End. Při omezení pohybu je od začátku vidět obsah. Ani manipulace s krabičkou, ani prohlížení vzorků neznamená výběr sady do poptávky.

## Výběr a přenos

[GiftPlanner](../../../app/reklama/reklamni-predmety/GiftPlanner.tsx) přebírá výpočet ze SizeStudy a princip volby z ObjectPicker. Vlevo drží jeden záběr výrobku. Na telefonu je menší fotografie u volby předmětu. Přepnutí příležitosti nabídne ukázku, dokud zákazník sám nezvolí předmět. Vlastní výběr má přednost. Rozpočet za celou zakázku bez DPH vydělíme počtem obdarovaných a zaokrouhlíme dolů na haléře. Uvedená částka představuje limit, prodejní cenu potvrdí nabídka.

[Zadání](../../../lib/gift-order.ts) · [Testy](../../../lib/gift-order.test.mjs). Příležitost, předmět, počet, rozpočet, den a místo předání jsou volitelné. Upravitelné údaje se předvyplní i při přechodu přes hlavičku, spodní lištu nebo závěrečnou výzvu. Tlačítko Smazat výběr vrátí čistou poptávku reklamních předmětů.

## Původ obrazů a další podklady

- Modelová sada HORA včetně zápisníku a lahve vznikla ve vestavěném nástroji Imagegen. [Zadání](prompty.json) · [Sada](../../../public/images/darky/sada.webp) · [Zápisník](../../../public/images/darky/zapisnik.webp) · [Láhev](../../../public/images/darky/lahev.webp). Předlohou pro oba samostatné předměty byla první vygenerovaná sada. Značka HORA je součástí ukázky.
- Detaily propisek, přívěsku, metrů a tří provedení stejného víka pocházejí z ilustrační sady pro Potisk předmětů. Motiv RYS slouží k porovnání viditelnosti značky.
- Fotografie bistra BBQ ART v Opavě, PS GREEN v Opavě a ReformLabu v Brně pocházejí z portfolia Visibly. Dokládají výrobu poukazů, firemního oblečení a tiskovin. Rozměry potisku drobných předmětů u těchto realizací nejsou doložené. K úplnému naplnění karty OB-06 zbývá získat dva skutečné vzorky s potvrzeným materiálem a rozměrem motivu. Údaje z fotografie neodhadujeme.
- Ve vyhledávání sledujeme zvlášť dotazy na výběr dárků a na potisk vlastních výrobků. Z ostravských stránek a krajské ukázky BBQ ART lze přejít přímo k dárkům.
