# Billboardy a citylighty

[Silnice](silnice.jpg) · [Čitelnost na telefonu](mobil.jpg) · [Denní světlo](den.jpg) · [Podsvícení](noc.jpg) · [Zadání pro tisk](zadani.jpg)

Podstránka `/tisk/billboardy-a-citylighty` podle OB-06 pomáhá zákazníkovi určit nosič, dodat data a domluvit předání. Výchozí stránka měla dva zástupné obrazové bloky a obecnou poptávku. Cílem je více poptávek se zadaným rozměrem, materiálem a termínem výlepu. Pronájem má samostatnou cestu na `/reklamni-plochy-opava`.

## Rozhodnutí podle manuálu Visibly

- Rám `ServiceDetail` a navigace `ProductIndex` přebírají typografii Satoshi, rozestupy, postupný nástup Circle, časté dotazy, strukturovaná data a závěrečnou poptávku. Široký prostor po úvodu ukazuje i okolí plochy.
- V `Roadside` je krajina oddělená od rámu s vlastní vektorovou sazbou. Velikost plochy klesá nepřímo úměrně vzdálenosti. Ukázka slouží ke srovnání dvou délek textu na témže displeji. Rychlost ani zorné pole nejsou kalibrované. Při prvním zobrazení proběhne jedno přiblížení z 20 na 10 metrů, ručně lze začít až na 60 metrech.
- `Citylight` používá osu ukázky ze `ServiceHub`. Vitrína má vlastní sazbu se stejným motivem. Osvětlení okolí a podsvícení plakátu lze ovládat zvlášť. Přechod do noci proběhne při vstupu do záběru jednou. Ruční zásah má přednost. Při omezení pohybu se žádná z obou scén sama nespustí.
- `Order` vychází z volby rozměru u tapet. Podle poměru stran zobrazí výřez širokého nebo svislého návrhu a rozměr PDF 1 ∶ 10 před spadávkou. Rozhoduje technický list provozovatele. Ukázka neurčuje výrobní přesahy, bezpečnou zónu ani cenu.
- `lib/outdoor-order.ts` předává typ, materiál, rozměry v centimetrech, počet kusů, datum výlepu a předání. Poptávka v úvodu zůstává bez ukázkových parametrů až do změny výběru. Odkaz na technický list patří do kontaktu. Výlep se zapisuje do popisu a termín předání zůstává samostatný.
- U předání ukazuje kruhový detail modrý rub pro výlep. Ověřená fotografie dokončené zakázky zůstává otevřená v OB-05.

## Původ obrazů a přejímka

Všech šest ilustračních podkladů v `public/images/billboardy` vzniklo nástrojem ImageGen. [Zadání pro krajinu, papouška, papír a denní scénu](obrazky.json) a [zadání pro večerní vitrínu](citylight.json) zachycují původ vizualizací. Slogan a logo Visibly skládá komponenta `Campaign`.

Před vydáním prošlo sestavení, 133 testů a kontrola odkazů. V Chromiu a WebKitu se ověřuje zastavení přiblížení, krátký a dlouhý text, obě krajní hodnoty posuvníků, podsvícení, vlastní formát, chybné hodnoty a přenos 7 citylightů do kontaktu bez odeslání. Kontrola zahrnuje i dotykové tažení v mobilním Chromiu, tmavý režim a omezený pohyb.
