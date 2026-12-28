# Průvodce tiskem a reklamou

[Výpis na počítači](prehled.jpg) · [Výpis na telefonu](mobil.jpg) · [Úvod článku](clanek.jpg) · [Ukázka spadávky](spadavka.jpg) · [Banner na telefonu](banner.jpg)

[Výpis](../../../app/pruvodce/page.tsx) vychází z části OB-07 plánu SEO a z příručky Visibly ve větvi `codex/navrhove-podklady`. První odkazy vedou k výběru banneru, potisku pro tým, ceně polepu a označení provozovny. Pod nimi začíná seznam přípravou dat. Pořadí témat určuje [guideCategories](../../../lib/guides.ts). Obě části používají [EditorialList](../../../components/EditorialList.tsx).

## Přidání nebo úprava článku

- V [přípravě dat a tisku](../../../lib/guides-priprava-tisk.ts) nebo [polepech a reklamě](../../../lib/guides-polepy-reklama.ts) zvolte kategorii z přehledu. Po změně titulku ponechte adresu článku. Datum `modified` patří k poslední věcné změně.
- Krátká odpověď v prvním odstavci se zobrazí vedle nadpisu. Zalamování titulku řídí počet slov v `breakAfter`. Dál následují kapitoly od `h2`. [Detail](../../../app/pruvodce/[slug]/page.tsx) vytváří obsah článku přímo z nich.
- Do `cover` patří hlavní obrázek s popisem. Stejný snímek se použije v seznamu a při sdílení. Do `detail` patří doplňující záběr, například detail uchycení nebo výsledek po montáži. Bez druhého snímku se první roztáhne na celou šířku.
- Do `searchTerms` lze doplnit zkratky, synonyma a další tvary slov. Hledání ignoruje velikost písmen i diakritiku. Filtry zůstávají v historii dané návštěvy. Každý článek má v HTML vlastní odkaz i při vypnutém JavaScriptu.
- `service` určuje cílovou službu a kontext poptávky. Odkazy na články v `related` tvoří další čtení. Ostatní odkazy jsou pod textem. [Kalkulačka polepu](../cena-polepu/README.md) dál vybírá službu podle vozidla a předává své vlastní zadání.

## Ukázky a pohyb

Ukázky kombinují fotografie realizací a ilustrační podklady ze stránek služeb, včetně [letáků](../letaky/README.md) a [plakátů](../plakaty/README.md). [Modely v článcích](../../../app/pruvodce/Studies.tsx) umožňují měnit polohu řezu, zvětšit značku, posouvat odlesk na etiketě, měnit výřez fotografie a porovnat délku lemu jednoho a dvou bannerů. Odlesk je ilustrativní. Pro konkrétní fólii rozhoduje fyzický vzorek.

[Vzor vizitky](../../../public/pruvodce/vizitka-spadavka.pdf) má po ořezu 90 × 50 mm. Přesah 3 mm na každé straně dává celkem 96 × 56 mm. Šablona zadání pro agenturu se kopíruje až po stisku tlačítka. Zaškrtnutí položek kontrolního seznamu se neposílá do poptávky.

Na výpisu i v článku řídí nástupy [CircleMotion](../../../components/CircleMotion.tsx). Úvod a ovládání výpisu se ukážou až k dolnímu okraji okna. Další obsah se začne hýbat po dosažení 85 % výšky okna. Nadpis připlouvá zleva, potom zdola následují odstavce, tabulky, ukázky a odkazy. Je-li vidět víc řádků karet najednou, každý další řádek naváže na začátek předchozího. Při návratu k přečtené části se nástup neopakuje.

Při testu přejděte klávesnicí na odkaz ještě během animace. Musí být hned vidět. Se zapnutým omezením pohybu musí být obsah čitelný rovnou a všechny příklady musí jít dál ovládat. Na mobilu zkontrolujte čitelnost tabulek, polohu kapitol pod hlavičkou a přístup k ovládání nad spodní lištou. Na počítači přepněte téma i po odrolování k posledním kartám a ověřte, že je vidět první výsledek.
