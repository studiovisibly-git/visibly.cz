# 3D loga a plastická písmena

[Úvod](uvod.webp) · [Otočný model](model.webp) · [Podsvícení a diakritika](podsviceni.webp) · [Ovládání na telefonu](mobil.webp) · [Rozměry](zadani.webp) · [Hotel Andante](andante.webp)

Na [stránce 3D log](../../../app/reklama/3d-loga/LetterDetail.tsx) si člověk před poptávkou vyzkouší, jak se nápis změní při pohledu ze strany a po setmění. Stránka zachovává adresu `/reklama/3d-loga`. Vychází z karty OB-04 v SEO plánu a z příruček `docs/design/visibly-design.md` a `docs/design/katalog.md` ve větvi `codex/navrhove-podklady`.

## Od skutečného nápisu k modelu

V úvodu podle Home 1 je hlavní motiv stejný jako v modelu. Na fotografii RIBEN HOUSE jsou pod monogramem dva řádky písmen. Zespodu vyniknou boky a na stěně stín. Sdílený ServiceDetail nabízí přímou poptávku i skok na model. Na telefonu je fotka pod textem. U detailu montáže se později vracíme k vodicí lince z téže zakázky.

V ukázce hotelu Andante zůstává rámeček PhotoViews při přepnutí snímku na stejném místě. Porovnáváme podpis na hladké stěně v hale a na lamelách v kavárně. Obě zakázky jsou v Praze. Všechny čtyři snímky pocházejí z archivu Visibly. Oblast výroby a montáže v Opavě, Ostravě a Moravskoslezském kraji je popsána samostatně.

## Otočení a zadní světlo

[LetterView](../../../app/reklama/3d-loga/LetterView.tsx) využívá princip porovnání ze stránky světelné reklamy. Při změně materiálu, hloubky nebo osvětlení zůstane úhel kamery zachovaný. Uživatel tak porovná dvě provedení ze stejného místa. Tvar písmen vzniká z [obrysů písma](../../../app/reklama/3d-loga/contours.ts) v prohlížeči. [Scéna](../../../app/reklama/3d-loga/letter-scene.ts) promítá zvlášť čelo, boky a otvory uvnitř znaků. Podsvícení přidá odstup od zdi. Hloubka 10 až 100 mm popisuje samotná písmena. Technické provedení se ověřuje podle skutečného loga.

Po vstupu do záběru proběhne jedno otočení. Další pohyb vyvolá uživatel přetažením, šipkami, klávesami Home a End nebo tlačítky pod nápisem. Při omezení pohybu je scéna od začátku v klidu. Na telefonu s dostatkem místa zůstává náhled nad ovladači, dokud uživatel nepřejde k rozměrům.

## Předání do poptávky

[Konfigurátor](../../../app/reklama/3d-loga/LetterPlanner.tsx) při samostatném výběru předá jen zvolené údaje. Tlačítko „Použít toto provedení“ potvrdí všechny zobrazené volby. Nápis do 12 znaků slouží pouze k vyzkoušení v prohlížeči. Do adresy ani formuláře se neukládá. Lze zadat šířku samotnou nebo oba rozměry v centimetrech. Orientační ceny jsou bez DPH.

[Pravidla přenosu](../../../lib/letter-order.ts) · [Testy](../../../lib/letter-order.test.mjs). Ověřeno na šířkách od 320 do 1920 px včetně klávesnice, dotyku, světlého a tmavého vzhledu, omezení pohybu a místně zachycené poptávky. Kontrola zahrnuje interní odkazy, canonical, strukturovaná data a mapu webu.
