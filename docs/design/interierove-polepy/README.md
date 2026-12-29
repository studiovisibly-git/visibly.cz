# Interiérové polepy

[Proměna kanceláře](promena.jpg) · [Mléčný pás](sklo.jpg) · [Mobilní porovnání](mobil.jpg) · [Výběr polepu](zadani.jpg) · [Realizace](realizace.jpg)

Stránka `/polepy/interierove-polepy` vychází z karty OB-06. Na původní stránce už byly fotografie hotelu Andante. Tlačítka u stěny a skla však vedla na stejnou obecnou poptávku. Chceme, aby se zákazník mohl rozhodnout podle svého podkladu a přenesl do poptávky rozměry i přístup na místo montáže.

## Návrh a pohyb

- `ServiceDetail` a `ProductIndex` přebírají rám detailu řezané grafiky, typografii Satoshi a nástupy Circle. Široký prostor po úvodu umožní rozlišit tři různé povrchy v jedné kanceláři. Podobně jako u billboardů je celé ovládání uvnitř jedné sekce.
- `Compare` odkrývá vektorový nápis Ahoj, označení zasedačky a vzor na skle. První průchod trvá 2,65 s. Táhlo, tlačítka před a po nebo klávesnice přeruší pohyb. Při odchodu mimo záběr se animace zastaví.
- `Privacy` vychází ze srovnání materiálů v pilotu banneru. Stejnou scénu lze porovnat bez fólie, s mléčným pásem, s čirými pruhy a s řezaným vzorem. Výška pásu se v ukázce vztahuje ke sklu mezi rámy. Rozostření závisí na světle, vzdálenosti i vybrané fólii. Náhled slouží pouze k porovnání.
- `WorkCard` a stupňovitá galerie služeb používají původní materiály ze zakázek hotelu Andante a ReformLabu. Druhá realizace ukazuje vstup a výlohu studia. Pro vlastní dveře, stěnu a sklo uvádíme samostatné pokyny k zaměření a ověření povrchu.
- V `Planner` se podle povrchu mění výřez stejné kanceláře. Maska a čelo role se pohybují spolu po dobu 2,45 s. Přepnutí spustí ukázku zvolené aplikace. Při omezení pohybu je vidět dokončené provedení, porovnání a ovladače zůstávají dostupné.

## Předání do kontaktu

Rozměr označuje šířku a výšku jednoho polepu v centimetrech. Celková plocha vychází z obdélníku a počtu stejných kusů. U nápisu tím zahrnuje i mezery mezi písmeny. Částka se určí až podle konkrétního zadání.

`lib/interior-wrap.ts` předává podklad, u skla také vzor, obě míry, počet, způsob zpřístupnění a případný nájem. Výška pásu na modelové fotografii se do rozměrů nezapočítává. Po změně zadání ho přebírají i ostatní poptávková tlačítka služby. Odkaz na fotografie zůstává až v kontaktu.

## Obrazové podklady

Modelovou [kancelář](kancelar.json) a [zasedačku](sklo.json) vytvořil ImageGen. Grafika se skládá v prohlížeči z vlastních křivek, textu, masek a vrstev přes fotografie. Snímky realizací zůstávají ve sdíleném portfoliu Visibly. Ukázky neslibují konkrétní míru soukromí ani odstranění bez poškození nátěru.
