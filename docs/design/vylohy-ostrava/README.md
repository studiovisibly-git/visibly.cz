# Výlohy na stránce Polepy Ostrava

[Úvod](uvod.webp) · [Srovnání](vylohy.webp) · [Mléčný pás](mlecna.webp) · [Tisk](tisk.webp) · [Pohled zevnitř](vnitr.webp) · [Telefon](mobil.webp) · [Zakázka v Brně](reformlab.webp)

## Co zákazník rozhoduje

Zákazník porovná z ulice i od stolku, kolik provozovny výloha odhalí. Vybere fólii a může přidat rozměry jednotlivých tabulí. V poptávce zůstane Ostrava i v případě, že se na Kontakt dostane přes horní menu nebo plovoucí lištu. Změna pohledu a poloha předělu ovládají pouze ukázku.

## Rozložení a předlohy

Podklady tvoří visibly-design.md a katalog.md z větve codex/navrhove-podklady a karta OB-03 v SEO plánu. Stávající adresa /polepy-ostrava zachovává volby auta, dodávky a interiéru. Pod odkazy na další služby následuje zaměření a montáž za provozu, dvě ukázky podle skutečné lokality, místo předání, časté otázky a konečná výzva.

- [Úvod](../../../app/polepy-ostrava/page.tsx) používá ServiceOpening podle Home 1. Odklopená fólie na kruhu vychází ze společného úvodu regionálních stránek. Dvě krátké věty pod H1 a obě akce jsou na mobilu před detailem aplikace.
- [Výběr](../../../app/polepy-ostrava/WrapChoice.tsx) zachovává čtyři místní volby a podtržení z navigace. Výchozí stav ukazuje výlohu. Aktivní volba používá zřetelnou značku v obou barevných režimech.
- [Výloha](../../../app/polepy-ostrava/WindowScene.tsx) rozšiřuje vztah fotografie a krátkých přepínačů v PhotoViews. Dva směry pohledu a stejné sklo vyžadují navíc posuvný předěl. Výchozí přejetí jednou ukáže postup od čisté tabule k nápisu. Při omezení pohybu je hned vidět celý výsledek. Volby fungují klávesnicí i dotykem. Při změně strany se logo na rubu stranově obrátí.
- [Zadání](../../../app/polepy-ostrava/WindowStudy.tsx) vychází ze SizeStudy. Vlevo záběr celé provozovny, vpravo otázka a tři přepínače s názvem a větou o použití. Na telefonu fotografie a ovládání skla předcházejí třem krátkým názvům vedle sebe. Důsledek pro výhled popisuje popisek u fotografie. Rozměry jsou nepovinné.
- [Předání výběru](../../../lib/storefront.ts) a [regresní testy](../../../lib/region-order.test.mjs) sdílejí kontrolu rozměrů s obecnou službou /polepy/polepy-vyloh. Počítá se plocha skla. O ceně rozhodne skutečný rozsah polepu a práce. Při neúplném rozpisu zůstává volba fólie a do poptávky se nepřenáší žádná část rozměrů.

## Původ ukázek

Kavárna Ráno je ilustrační příklad ve stejném stylu jako na obecném detailu výloh. Pro světlo, sklo a materiály jsme vyšli z fotografií kavárny Andante a výlohy ReformLab. [Fotorealistické obrazové podklady](../../../public/images/vylohy-ostrava) vytvořil Imagegen. [Zadání](prompty.json) obsahuje postupně záběr z chodníku, opačný pohled, aplikaci loga, tisk a jeho rub. Všechny obrazové varianty zvenku vycházejí ze záběru ulice. Rub tisku vychází ze záběru z interiéru. Vlastní vektorový motiv Ráno je společný pro nápis, výřez a tisk. Matný pruh rozptyluje světlo z téže fotografie. Průhlednost je ilustrační.

ReformLab je zakázka z Brna, WIT WIT z Prahy s aplikací v Opavě. Po získání souhlasu zákazníka a podkladů má přednost skutečná ostravská výloha. K fotkám před a po patří počet skel, plocha, volba fólie, délka práce i dopad na otevírací dobu.

## Vyhodnocení

Pro české webové vyhledávání od 28. září do 26. prosince 2026 přivedl dotaz „polepy výloh ostrava“ na tuto adresu 1 kliknutí z 92 zobrazení při průměrné pozici 9,5. Po vydání porovnat po 28 a 90 dnech dotaz, adresu a především poptávky s místním zdrojem a zvolenou výlohou. Kontrolovat i vývoj dotazů na auta a dodávky.
