# Tapety na míru

[Úvod](uvod.jpg) · [Lepení](lepeni.jpg) · [Výřez](vyrez.jpg) · [Pokoj na telefonu](mobil.jpg) · [Pruhy na telefonu](pruhy.jpg)

Stránka `/tisk/tapety` vychází z manuálu Visibly, z detailu roll-upů a ze zadání OB-06. Společný rám `ServiceDetail` řeší nadpisy, navigaci v rámci stránky, pohyb Circle, časté dotazy, strukturovaná data a závěrečnou poptávku. Vlastní část ukazuje stejný vybraný motiv ve dvou měřítkách.

- Úvodní pokoj je ukázková scéna s pevnou stěnou. Do obrysu za pohovkou se promítá souvislý obraz. Čtyři pruhy odkrývá jedna animovaná SVG maska. Rozvíjení začíná z miniatury ve vzorníku. Plné rozlišení se načítá souběžně. Po doběhu zůstává jediná souvislá plocha. Při omezení pohybu je vidět rovnou výsledek. Volba bez tapety funguje v obou režimech.
- Nákres pro zaměření znázorňuje stěnu 400 × 260 cm s dveřmi a zásuvkou. Náhled pod ním drží skutečný poměr zadané šířky a výšky. Zadané hodnoty jsou celé centimetry. Rozsah 30 až 2 000 cm na šířku a 30 až 600 cm na výšku je mezí nástroje.
- Náhled dělí celou stěnu na stejné svislé pruhy široké nejvýše 100 cm. Skutečné dělení, přesahy a přípravu podkladu upřesní výroba. Plocha se počítá před odečtením otvorů. Stránka neslibuje konkrétní cenu.
- Vlastní JPG, PNG nebo WebP do 20 MB se načte lokálně přes dočasnou adresu objektu. Adresa, název ani obsah souboru se nepřenášejí. Odkaz na originál vkládá zákazník sám v kontaktu. Parametry výřezu určují polohu v dostupném rozsahu posunu na každé ose a přiblížení oproti minimálnímu pokrytí stěny.
- Kompletní volba se přenáší do kontaktu přes `lib/wallpaper.ts`. Po změně ji přebírají i tlačítka v úvodu, u měření a v závěru. Při chybě rozměru je v náhledu odkaz na opravu a jinde zůstane obecná poptávka tapety.

## Původ obrazů

Všech pět podkladů v `public/images/tapety` jsou původní ilustrace vytvořené nástrojem ImageGen. Zadání obsahují [interiér a detail](interier.json) a [motivy](motivy.json). Ukázky slouží k volbě kompozice. K publikaci jako reference zákazníka je třeba doložená zakázka a její vlastní fotografie.

## Přejímka

V prohlížeči porovnat pokoj s tapetou a bez ní, přehrát lepení a přepnout motiv. Zkontrolovat změnu rozměrů, polohu spojů, tah prstem, klávesnici, přiblížení a návrat k výchozímu výřezu. Ověřit vlastní soubor, chybu formátu, nepovolený rozměr a přenos údajů do formuláře bez odeslání. Zopakovat na telefonu, zkontrolovat světlé a tmavé schéma a režim omezeného pohybu. Automatické testy parametrů jsou v `lib/wallpaper.test.mjs`.
