# Kolik stojí polep auta

[Úvod na počítači](kalkulacka.webp) · [Telefon v tmavém režimu](mobil.webp) · [Tři stejné dodávky](flotila.webp)

Stránka zůstává na adrese `/pruvodce/kolik-stoji-polep-auta`. [Průvodce](../../../app/pruvodce/kolik-stoji-polep-auta/WrapGuide.tsx) odpovídá kartě OB-03. Zásady jsou v návrhové větvi `codex/navrhove-podklady`, v souborech `docs/design/visibly-design.md`, `docs/design/katalog.md` a `docs/seo-plan.md`.

## Kdy použít kalkulačku

Když jde stejnou práci ukázat v několika rozsazích na stejném výrobku a ke každému existuje cena nebo pásmo. [WrapCalculator](../../../app/pruvodce/kolik-stoji-polep-auta/WrapCalculator.tsx) řadí nadpis podle Home 1. Nalevo je krátká odpověď, částka a akce. Napravo volby a vizualizace jako u detailu polepů. Pod nimi je počet a dvojice služeb k samostatnému nacenění. Na telefonu jdou za úvodem obě volby kolem vozu, počet, výsledek, návrh a odstranění a tlačítko poptávky.

- Nadpis má dvě slovní skupiny. Úvod do tří řádků na telefonu. Dva typy vozu, tři krátké popisky rozsahu, jeden cenový údaj s jednotkou. Při dalším použití ověřit i nejdelší interval a maximální počet kusů.
- [WrapPreview](../../../app/pruvodce/kolik-stoji-polep-auta/WrapPreview.tsx) využívá stávající vizualizace Octavie a Transitu z `public/images/polepy`. Pohyb kol a perspektivu loga přebírá z detailu polepů. Na zaparkované auto se od zádi nanáší vybraný polep. Pro omezený pohyb zůstává vidět výsledek. Změna rozsahu zachovává polohu vozu. Přehrání nemění žádnou volbu.
- [Ceny a předání výběru](../../../lib/wrap-budget.ts) používají stejný zdroj jako srovnání v Opavě a na stránce Polepy Ostrava. Dne 27. 12. 2026 proběhla kontrola proti částkám zveřejněným u služeb. Zadavatel potvrdil, že jsou bez DPH. Platí pro jeden vůz včetně nalepení. Kalkulačka násobí počet 1 až 99 stejných vozů, u pásma obě hranice. Grafiku a sundání starého polepu poptává zvlášť. Částka se do formuláře nepřenáší.
- Před úpravou se model přenese jen tlačítkem v kalkulačce. Po změně platí výběr také pro hlavičku, plovoucí lištu a závěr. Obnovení výchozího výběru vrátí tyto odkazy na obecnou poptávku polepu auta.
- Podle Work 3 se střídají osy obrazů. Opavský pick-up PS GREEN ukazuje práci s barvou laku. [VehicleViews](../../../app/polepy/VehicleViews.tsx) porovnává dodávku pražské prádelny WIT WIT před aplikací v Opavě, po ní a zezadu. Jde o ukázky rozsahu práce. Ceny zákaznických zakázek nezveřejňujeme.
- Tabulka i článek jsou součástí HTML. Přehled otázek používá CircleFaq, závěr FinalCta, nástupy a posun nadpisu CircleMotion. Kontrola zahrnuje šířky 320 až 1920 px, klávesnici, dotyk, omezení pohybu, obě barevná schémata a lokální simulaci odeslání. [Automatické testy výpočtu a vstupů](../../../lib/wrap-budget.test.mjs).
