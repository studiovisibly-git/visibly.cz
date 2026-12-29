# Tisk fotoobrazů

[Úvod](uvod.jpg) · [Ložnice na mobilu](mobil.jpg) · [Výřez](vyrez.jpg) · [Série](serie.jpg) · [Hotel Andante](andante.jpg)

[Detail](https://www.visibly.cz/tisk/tisk-fotoobrazu) navazuje na OB-06 a průvodce rozlišením. Před změnou měly čtyři varianty stejný odkaz na formulář. Snímek z hotelu Andante a odkaz pro sérii už na produkci byly. Chyběl výběr rozměrů a počtu, odhad rozlišení po ořezu a přenos zvolených parametrů.

## Návrh

- První obrazovka přebírá úvod ze stránky tapet s komponentou `ServiceDetail`. Vedle rozloženého titulku a cesty k ceně se ukazuje jeden motiv v různých pokojích. Ovladače mění prostor, velikost a viditelnost obrazu. `ProductIndex` drží stejné pořadí jako následující sekce.
- Úvod a editor sdílejí volbu mezi plátnem na skrytém rámu a fotkou do rámu. Tmavá lišta leží vně výtisku a slouží pro ilustraci. Změna provedení zachová výřez, rozměr tisku i rozlišení. Do poptávky se přenese také provedení. Starší odkazy bez něj zůstávají platné.
- Dvousloupcový editor navazuje na plánování tapet. Na mobilu se formát volí přímo nad náhledem. Změny mezi místnostmi spojují prolínačky a postupné zavěšení obrazů. Při změně rozměrů se plynule posunou okraje a fotka si zachovává poměr stran. Ovladače výřezu reagují ihned. Při omezení pohybu je vidět rovnou výsledek.
- Pro modelové stěny jsou referencí odhadované šířky nábytku. Pro sérii se opakuje jeden motiv, podle místa maximálně třikrát. Větší formáty ukáže samostatný nákres. Hodnoty 10 až 200 cm, počet 1 až 9 999 a soubory JPG, PNG nebo WebP do 32 MB platí pro tuto pomůcku. Ostatní zadání lze probrat ve formuláři.
- Fotografie dvojice obrazů v hotelu Andante pochází z [realizace Visibly](https://www.visibly.cz/realizace/hotel-andante). `caseGrid` ji odděluje od modelových scén. Následuje předání originálu, odkaz na technologii, otázky a kontakt. Typografie Satoshi, nástupy a společné ovládání vycházejí ze šablony Circle.

## Soubory a výpočet

Fotku otevře prohlížeč přes dočasnou adresu objektu. Při odebrání, výměně či opuštění editoru se adresa uvolní. Formulář přebírá rozměr, počet a u vlastního souboru také polohu výřezu, přiblížení a odhad PPI. Zákazník doplní odkaz na originál zvlášť. Název souboru ani soubor samotný se do kontaktu nepřenáší.

Rozlišení vychází z menšího z poměrů pixelů k centimetrům na obou osách, po vydělení faktorem přiblížení a převodu z centimetrů na palce. Posun se vztahuje k volné dráze výřezu. Při 0 % začíná vlevo či nahoře, při 100 % končí na opačném kraji. Pro snímek 4 000 × 3 000 px ve formátu 80 × 60 cm bez přiblížení vychází 127 PPI. Ostrost zdrojového snímku posuzuje studio.

## Modelové podklady

Vytvořeno vestavěným ImageGenem. [Soubory WebP](../../../public/images/fotoobrazy) doprovázejí přesná zadání pro [obývák](obyvak.json), [ložnici](loznice.json), [hotelovou recepci](hotel.json) a [ukázkovou fotografii pobřeží](pobrezi.json).
