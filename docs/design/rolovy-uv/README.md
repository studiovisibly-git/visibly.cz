# Rolový UV tisk v Opavě

[Úvod](uvod.webp) · [Telefon](mobil.webp) · [Porovnání povrchů](srovnani.webp) · [Ovládání na mobilu](telefon.webp) · [Backlit](backlit.webp) · [Dělení plachty](deleni.webp)

## Od stroje k výrobku

Stávající stránka `/technologie/rolovy-uv-tisk` vysvětluje tisk z role na Agfě Anapurna RTR3200i LED. Pro obecný výběr velkoplošného tisku zůstává stránka velkoformátu. Zakončení, úchyty a způsob předání vybírá zájemce v konfigurátoru reklamních plachet. Ukázkový rozměr se přenese do poptávky přímo z výpočtu. Hlavička, plovoucí lišta a závěrečné tlačítko jej přebírají až po úpravě kalkulace.

## Animace a podklady

[Animace tiskové hlavy](../../../public/video/technologie/rolovy-uv.webm) má osm sekund, 1 152 × 768 px a 30 snímků za sekundu. Jde o ilustrační vizualizaci principu tisku. Pro přesnou podobu konkrétního stroje zůstává dostupné [video výrobce](https://www.youtube.com/watch?v=j05jp5WJSw4). Autentická reference Hotel Andante používá původní fotografii instalace.

Motiv hor, výchozí detail tiskového mechanismu a tři vzorky vznikly pomocí ImageGen. [Obrazové podklady](../../../public/images/rolovy-uv) jsou uložené v projektu. Při vykreslení videa se hlava pohybuje po vodicí liště, na kraji zpomalí a plachta se posune po válci. Odlesk na válci zůstává na místě a fialové světlo sleduje hlavu. Po dohrání lze ukázku spustit znovu. Mimo obrazovku se pozastaví. S omezeným pohybem je první snímek statický.

## Porovnání a dělení

[Studie materiálů](../../../components/technologie/UvStudy.tsx) srovnává plnou plachtu a síťovinu ve stejném měřítku. Posuvník funguje dotykem i šipkami na klávesnici. U backlitu lze přepnout osvětlení. Do dělení vstupují pouze materiály plachet.

[Model dělení](../../../components/technologie/UvPanels.tsx) sdílí [výpočet](../../../lib/large-format.ts) s velkoformátem. Porovná obě orientace na roli a ukáže minimální počet dílů na jeden kus. Plochu sčítá za celý náklad. U výchozí síťoviny 9 × 7,2 m je to 64,8 m² a tři pásy po 3 × 7,2 m před přidáním přesahů. U více než šestnácti dílů se zachová výpočet a ukáže se nedělený motiv s upozorněním.

## Ověření

V samostatném náhledu komponenty byly zkontrolovány šířky 320 až 1 920 px, světlý a tmavý režim, ovládání v Chromiu a WebKitu, vypnutý JavaScript a cesta do kontaktního formuláře. U dvou plachet 900 × 720,5 cm se do konfigurátoru přenesly síťovina, lešení, rozměry, množství a lokalita Ostrava. Testovací poptávka se neodesílala. Test předání dat je v [large-format.test.mjs](../../../lib/large-format.test.mjs).
