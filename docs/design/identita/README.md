# Tvorba loga a vizuální identity

[Detail služby](../../../app/navrh-loga-a-vizualni-identity/IdentityDetail.tsx) vychází z karty OB-06 v SEO plánu, manuálu Visibly a katalogu komponent ve větvi `codex/navrhove-podklady`. Zachovává adresu služby. Odkaz ze stránky [Reklama Ostrava](../../../app/reklama-ostrava/page.tsx) pomůže oddělit návrh značky od výroby nápisu na budovu. Studio sídlí v Opavě.

## Od znaku k použití

- [Úvod](../../../app/navrh-loga-a-vizualni-identity/LogoConstruction.tsx) má stejné osy jako detail samolepek. Na počítači stojí vedle titulku obrázek s popiskem a ovládáním, na telefonu následuje pod úvodem. Vektorová ukázka vysvětluje motiv kotouče podle [fotografie cedule](../../../public/images/realizace-rezani-betonu-hero-optimized.jpg). Při výměně fotografie upravte i polohu a úhel kotouče v závěru. Přehrání lze přeskočit i zopakovat.
- [Srovnání zadání](../../../app/navrh-loga-a-vizualni-identity/IdentityChoice.tsx) zachovává kruhy služeb z Home 1. Ukázková křivka, znak a vizitky vysvětlují rozdíl mezi překreslením, návrhem a identitou. Jsou to ilustrace vytvořené pro výběr. Na širších obrazovkách jsou vstupy a výstupy zarovnané do řádků, na mobilu zůstávají u své volby pod názvem.
- Ukázky Řezání betonu a LineaLux používají dvojici fotografií z detailu tisku. U LineaLux je doložený výrobní plán výlohy. [Hotel Andante](../../../app/navrh-loga-a-vizualni-identity/AndanteProof.tsx) ukazuje redesign. Tahy odkrývají původní [vektorový podklad](../../../public/logos/andante.svg). Stejně jako u galerie PS GREEN lze měnit pohledy tlačítky, šipkami na klávesnici a přejetím prstem. V režimu omezeného pohybu je vidět rovnou cedule a hotový podpis.
- Rozsah prací pro konkrétní klienty vychází z [portfolia](../../../lib/works.ts). PS GREEN dokládá sladění polepu, oděvů a tiskovin. ReformLab ukazuje návaznost výlohy na poukaz. Orientační cena a obvyklé trvání návrhu pocházejí z původní [nabídky studia](../../../lib/services-studio.ts).

## Poptávka

Zvolit lze nejvýše jeden rozsah a libovolnou kombinaci použití. Obě části lze přeskočit. [Předání zadání](../../../lib/identity-order.ts) používá stejné popisky jako výběr, řadí je vždy stejně a přijímá jen známé možnosti. Volba se přenese do hlavní akce, hlavičky, spodní lišty i posledního tlačítka. Po zrušení výběru se obnoví obecná poptávka služby. [Testy](../../../lib/identity-order.test.mjs) kontrolují i přechod na jinou službu a kolize s předvyplněním jiného produktu.
