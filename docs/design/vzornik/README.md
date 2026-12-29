# Vzorník na úvodní stránce

[Úvod](uvod.webp) · [Detail lístků](listky.webp) · [Po složení](slozeny.webp) · [Telefon](telefon.webp)

[Úvodní stránka](../../../app/page.tsx) používá místo původního kruhového výřezu [skládací vzorník](../../../app/Swatches.tsx). Zachovává nástup nadpisu i vazbu velikosti motivu na průchod obrazovkou. Na desktopu je průměr omezený i výškou okna kvůli dlouhému druhému řádku nadpisu.

Každý z 27 lístků se otáčí kolem stejného šroubu. Kliknutím, dotykem, Enterem nebo mezerníkem lze vzorník složit a rozložit. Při omezení pohybu se poloha mění bez přechodu. Odstíny slouží jako ilustrace.

Pro oba úvody vznikly v ImageGen dvě textury, [papír](../../../public/images/studio/papir.webp) a [knihařský šroub na černém kartonu](../../../public/images/studio/knizni-sroub.webp). Lístky používají různé části papíru, obálka černý karton vlevo od šroubu. Rozložení a barvy řídí [styly vzorníku](../../../app/Swatches.module.css). Etiketa i [tiskový arch na O nás](../o-nas/README.md) používají původní [logo Visibly](../../../public/visibly-logo.svg).
