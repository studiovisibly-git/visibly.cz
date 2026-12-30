# Tisk v Opavě · přehled výroby

[Úvodní stránka Tisku](../../../app/tisk/page.tsx) slouží k výběru výrobku. Ze společného úvodu vede obecná poptávka, přehled dvanácti výrobků a vedle nich přímý vstup do měření velkoformátu a konfigurátoru bannerů. Na podrobnosti o rolích, orientaci a spojích navazuje [velkoformát](../../../lib/large-format.ts). Výroba je v Opavě, dopravu a montáž nabízíme v Ostravě a v Moravskoslezském kraji.

| Část stránky | Počítač | Telefon |
| --- | --- | --- |
| Výroba | [Úvod](uvod.webp) | [Úvod](uvod-mobil.webp) |
| Vzorová zadání | [Tři příklady](priklady.webp) | [Příklady pod sebou](priklady-mobil.webp) |
| Přehled výrobků | [První dvě služby](vyrobky.webp) | [Detail, cena a volby](vyrobky-mobil.webp) |
| Zakázky | [Od fasády po kartičku](reference.webp) | [Přepínání snímků](reference-mobil.webp) |

## Film o třech materiálech

[WebM](../../../public/video/tisk/vyroba.webm) a [MP4](../../../public/video/tisk/vyroba.mp4) jsou alternativní formáty téhož dvanáctisekundového střihu, 768 × 768 px při 30 snímcích za sekundu. Prohlížeč vybere jeden z nich. Střihy na 4. a 8. sekundě odpovídají kapitolám v [PrintFilm](../../../app/tisk/PrintFilm.tsx). Při změně délky záběrů upravte zároveň začátky kapitol a poslední čas. Při zastavení lze přeskočit na snímek bez spuštění. Bez skriptu zůstane vestavěný přehrávač.

1. [Plachty](../rolovy-uv/README.md) ukazují simulaci posuvu plachty na válci a tiskové hlavy s UV lampou. Výřez sleduje pohyb po vedení.
2. [Fólie](../solvent/README.md) používají skutečný záběr z tiskárny Epson. Z původního záznamu byl vybrán průjezd nad potiskem.
3. [Desky](../desky-uv/README.md) ukazují simulaci přímého UV tisku na pevný materiál s motivem ledňáčka.

Samostatná galerie obsahuje fotografie tří skutečných realizací. Výchozí snímek ukazuje 11 m vysoký banner hotelu Andante v Praze, následuje výloha studia ReformLab v Brně a věrnostní kartička BBQ ART v Opavě.

## Od příkladu k poptávce

[Příklady](../../../app/tisk/PrintExamples.tsx) používají výpočty a odkazy cílových konfigurátorů. Zobrazení přehledu nemění obecnou poptávku. Až otevřením vzoru zákazník přejde k předvyplněnému výrobku.

| Výrobek | Rozměr jednoho kusu | Součet | Volby |
| --- | --- | --- | --- |
| Plachta | 300 × 100 cm | 2 ks · 6 m² | Plot, plná bannerovina, lem s oky, rozteč doporučí výroba, doprava do Ostravy |
| Fólie | 200 × 100 cm | 2 ks · 4 m² | Samolepicí fólie, matná laminace a montáž |
| Cedule | 120 × 80 cm | 5 ks · 4,8 m² | Dibond 3 mm, doporučení krycí bílé, osobní odběr v Opavě |

Po souhlasu s analytikou se v hlavním obsahu přehledu měří prokliky na výrobky událostí `print_product_click`. Parametr `lead_product` používá kód z existujícího seznamu. Parametr `print_link` rozlišuje detail (`detail`), přímý vstup do konfigurátoru (`configurator`) a vzor (`example`). Při vyhodnocení sledujeme zvlášť potvrzené poptávky. Otevření vzorových 6 m² se nikdy nepočítá jako objednávka.

## Kontrola před vydáním

- Sestavení Next.js, testy výpočtů, formulářů a měření. Ověřit kanonickou URL, katalog 12 produktů, FAQ a každou cílovou kotvu v hotovém HTML.
- V Chromiu a WebKitu projít všechny tři vzory až k rozměrům, počtu kusů a popisu v kontaktu bez odeslání. Zvlášť zkontrolovat dopravu do Ostravy bez montáže.
- Zkontrolovat ovládání dotykem i klávesnicí, omezení pohybu, pauzu při odscrollování, návrat do záběru a viditelnost aktivní kapitoly.
- V úzkém okně i v tmavém režimu projít rozměry, odkazy a galerii. Zkontrolovat také statické odkazy bez JavaScriptu.
