# Velkoplošný tisk pro Moravskoslezský kraj

[Krajská stránka](../../../app/moravskoslezsky-kraj/page.tsx) spojuje výrobu v Opavě s nabídkou rozvozu a montáže po kraji. Ostrava má odkazy na vlastní stránky tisku, polepů a reklamy. Ukázka pro více provozoven je vzorovým zadáním. Samostatnou část skutečných realizací tvoří PS GREEN a BBQ ART z Opavy.

| Část stránky | Počítač | Telefon |
| --- | --- | --- |
| Cesta plachty | [Úvod](uvod.webp) | [Úvod](uvod-mobil.webp) |
| Volba místa | [Mapa](mapa.webp) | [Mapa](mapa-mobil.webp) |
| Krnov | [Plot](kampan.webp) | [Plot](kampan-mobil.webp) |
| Havířov | [Fasáda](kampan-fasada.webp) | [Fasáda](kampan-fasada-mobil.webp) |

## Film a ovládání

[Film, zdroje a zadání](podklady.md) zachycují tisk, lisování oka a rozvoz. [Přehrávač](../../../components/ChapterFilm.tsx) sdílí ovládání se stránkou Tisk. Přepnutí kapitoly respektuje pauzu. Při omezení pohybu si návštěvník film spouští sám, mimo obraz se přehrávání pozastaví. Bez skriptu zůstane ovládání prohlížeče.

## Od mapy k poptávce

[V mapě](../../../components/KrajDelivery.tsx) lze vybrat všech 22 měst klepnutím i ze seznamu. Sedm z nich má stále viditelný popisek. Linka z Opavy znázorňuje směr rozvozu, neslouží k určení kilometrů ani ceny. Pro menší obce je k dispozici volné zadání v kontaktu.

Ostrava je při načtení ukázkou. Do odkazu se město přidá až po výběru. K plachtám, fóliím a deskám se přejde přímo na kalkulačku. [Pravidla přenosu](../../../lib/region-order.ts) zachovávají město také při průchodu přehledem Tisk. Způsob předání si zákazník vybírá sám. Odkazy s vlastním rozpisem zůstávají beze změny. Měření kliknutí na výrobky po souhlasu používá stávající názvy výrobků a typ odkazu bez názvu města.

## Letní kino pro dvě pobočky

[Vzor](../../../app/moravskoslezsky-kraj/Campaign.tsx) sdílí náhled i výpočet s konfigurátorem plachet. Jedna grafika je upravená na dvojici plachet o velikosti 300 × 100 cm pro plot v Krnově a jednu 400 × 200 cm na fasádu v Havířově. Součet je 14 m² tisku a 28 m lemu. Otevření vzoru vytvoří samostatný upravitelný rozpis. Změní-li zákazník počet pro Havířov na dva kusy, dostane 22 m² a 40 m lemu. Rozpis lze otevřít i z kontaktu a pokračovat v úpravách.

## Podklady mapy

Zjednodušený obrys vychází z [Natural Earth, Admin 1, 1 : 10 mil.](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/). Polohy měst vycházejí ze [souřadnic českých obcí](https://github.com/33bcdd/souradnice-mest) a údajů pro [Karvinou](https://en.wikipedia.org/wiki/Karviná), [Havířov](https://en.wikipedia.org/wiki/Havířov) a [Frýdek-Místek](https://en.wikipedia.org/wiki/Frýdek-Místek).
