# Tři tiskové pomůcky v Průvodci

Články používají [společnou šablonu](../../../app/pruvodce/%5Bslug%5D/page.tsx) s přehledem kapitol, obrázky, odkazy na další články a poptávkou služby. Texty jsou v [guides-print-tools.ts](../../../lib/guides-print-tools.ts). V seznamu se zobrazí v tématech Příprava dat a Tisk. Změny nadpisů nemění adresu.

## Export z Canvy

[Nápověda Canvy](https://www.canva.com/help/margins-bleed-crop-marks/) popisuje vlastní pevný přesah a nastavení exportu. Obě PDF jsou modelové soubory Visibly připravené v ReportLabu. Stránka včetně značek má 164 × 226 mm. TrimBox má vždy 148 × 210 mm. BleedBox je u vzoru 154 × 216 mm, u chyby jen 148 × 210 mm. Přesah 3 mm je příklad pro tisk letáku ve Visibly. Líc a rub v interaktivním srovnání pocházejí z oříznutého PDF. Úvod využívá ilustrační fotografie z [letáků](../letaky/README.md).

Přepněte na rub a změňte posun z 0 na 3 mm. Vlevo musí zůstat bílý proužek, vpravo barva. Po přechodu na letáky má být vybraná A5 bez skladu a oboustranný tisk. Počet kusů lze změnit před odesláním.

## Plakáty

Tabulka i výpočet berou rozměry ze stejného seznamu jako stránka služby. PPI počítáme pro snímek přes celý formát bez spadávky. Fotografie v náhledu je ilustrační snímek z fotoobrazů, úvodní dvojice je z [plakátů](../plakaty/README.md). Změna orientace u A1 na šířku má přenést do výroby 841 × 594 mm. Souřadnice výřezu ani pixely uživatelské fotografie se neodesílají.

## Etikety

Výpočet předává šířku a výšku v mm na stránku samolepek. Na zužující se lahvi nahrazuje výpočet doporučení na ověření obou obvodů. Na A4 na šířku musí kontrolní úsečka při skutečné velikosti měřit 50 mm. Měřicí pás má stupnici do 260 mm a vedle něj je zkušební obdélník 216 × 55 mm. Zkontrolujte tisk na konkrétní tiskárně před měřením obalu.

Ilustrační záběr lahví vznikl ve vestavěném ImageGen. [Obrázek](../../../public/pruvodce/etikety.webp) ukazuje dva různé tvary skla a výtvarné motivy. Není dokladem realizace pro konkrétního klienta.

### Zadání obrázku

A wide, horizontal 3:2 polished photographic editorial product shot for a Czech print design studio, beautifully composed as a wide hero crop. Close-up of two small upright real glass syrup bottles next to each other on a pale warm off-white studio tabletop, warm honey-orange and deep raspberry-red syrup glowing through the glass. The left bottle has a perfectly straight cylindrical wall, the right bottle is subtly conical, clearly tapering towards the bottom. We are close enough for both bottle necks to extend past the upper frame. The star of the photograph is a vivid matte printed wrap-around paper label in the middle of each bottle, beautifully designed complementary woodblock prints of big bold graphic cut-paper fruit on each, orange citrus slices with a dark green leaf on vivid cobalt and crimson berries with a leaf on pastel pink. Crisp visible slightly raised paper edges. NO typography, NO words, NO marks or lettering. Keep both labels and the bend of the glass wall centered vertically, horizontally together in the central 65% width so suitable for cropping to a 2.85:1 banner. Real shadows falling to the right, beautiful studio side lighting, delicate texture of paper, caustics along the bottom, commercial packaging photography, clean and visually striking. Nothing else, no measuring tape, no UI, no overlays or logos.
