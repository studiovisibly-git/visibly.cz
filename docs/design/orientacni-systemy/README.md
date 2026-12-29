# Orientační systémy

[Úvod](uvod.webp) · [Šest ukázek značení](prvky.webp) · [Průchod budovou](chodba.webp) · [Příjezd k hale](areal.webp) · [Trasa na telefonu](mobil.webp) · [Výměnná vložka](profil.webp) · [Zadání pro nacenění](rozsah.webp)

[Detail](../../../app/reklama/orientacni-systemy/WayfindingDetail.tsx) na `/reklama/orientacni-systemy` používá společnou šablonu ServiceDetail a navazuje na kartu OB-06 plánu SEO. Cílem je ukázat cestu návštěvníka od vstupu, rozlišit stálé a výměnné údaje a pomoci správci budovy připravit podklady pro nacenění.

## Budova a ukázkové trasy

[Řez budovou](budova.pov) vznikl v POV-Ray 3.7. Pro každou hodnotu `Declare=Level=0`, `1` a `2` se vykreslí samostatná vrstva 1440 × 810 s průhledným pozadím. Soubory WebP mají 1248 × 702 px. [Úvod](../../../app/reklama/orientacni-systemy/Building.tsx) vrství podlaží a kreslí trasu k zasedací místnosti 204. Jednotlivá patra lze vybrat ručně. Při omezení pohybu je rovnou vidět celý výsledek.

[Trasa](../../../app/reklama/orientacni-systemy/Journey.tsx) má čtyři varianty. Ve firmě návštěvník volí druhé patro a pravou chodbu, v hotelu první patro a levou chodbu, v poliklinice první patro a pravou chodbu. V areálu se jede od vjezdu doleva k hale B. Značení lze skrýt a přiblížit. Každá cedule má textovou obdobu pro čtečku. Nesprávná volba nechává návštěvníka na místě s nápovědou.

Bod i název zastávky tvoří jedno tlačítko. Lze tak přejít i přímo k cíli, případně se vrátit na začátek. Při přechodu drží fotka a její cedule pohromadě ve vlastní vrstvě. Polohu ukazuje oranžový bod, pro čtečku ji označuje `aria-current="step"`. Při omezení pohybu je přechod okamžitý.

Obrazové podklady pro modelové [interiéry](interier.json), [areál a detaily materiálů](areal-a-detaily.json) vznikly ve vestavěném Imagegen. [Soubory WebP](../../../public/images/orientacni-systemy/) doplňují [vektorové cedule](../../../app/reklama/orientacni-systemy/Signs.tsx). Dibond a plexisklo pocházejí z detailu reklamních cedulí. Galerie pražského Riben House obsahuje čtyři původní fotografie zakázky z roku 2023.

## Šest ukázek značení

[Obrazové podklady](../../../public/images/orientacni-systemy/prvky/) jsou modelové situace z vestavěného Imagegen podle [uložených zadání](prvky.json). V [katalogu](../../../app/reklama/orientacni-systemy/SignCollection.tsx) se české popisky a piktogramy přidávají podle perspektivy jednotlivých ploch. U vstupní tabule zůstávají na zdi pouze držáky. Tři samostatné lišty používají výřezy ze stejného snímku a při rozložení se pohybují spolu s nápisy. U jmenovky zůstává pevné číslo 103, mění se jméno a funkce. Kliknout lze na obrázek i popisek ovládacího prvku pod ním.

## Zadání zakázky

Po dokončení trasy lze převzít pouze typ objektu. [Konfigurátor](../../../app/reklama/orientacni-systemy/WayPlanner.tsx) zachová vlastní počty a volby. Nákres zobrazuje nanejvýš pět podlaží a pět dveří na podlaží. V souhrnu i v kontaktu jsou úplné počty. Prázdné pole znamená neznámý údaj, výslovná nula vynechání prvku. U směrovek lze požádat o návrh počtu i rozmístění.

[Pravidla přenosu](../../../lib/wayfinding-order.ts) přijímají jen známé položky a platné číselné hodnoty. Bez výběru vede poptávka na `/kontakt?sluzba=orientacni-systemy#poptavka`. Společná tlačítka se průběžně aktualizují. [Testy](../../../lib/wayfinding-order.test.mjs) pokrývají také neplatné údaje, duplicity, ostatní služby a vynulování počtu směrovek.
