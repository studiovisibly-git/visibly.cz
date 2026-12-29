# Venkovní reklama

[Úvod](uvod.webp) · [Fasáda přes ulici](vyber.webp) · [Plot z dálky](plot.webp) · [Vjezd na telefonu](vjezd.webp) · [Opavská zakázka](realizace.webp) · [Mobilní úvod](mobil.webp)

Detail na `/reklama/venkovni-reklama` vychází z karty OB-06 plánu SEO a příručky Circle ve větvi `codex/navrhove-podklady`. [OutdoorDetail](../../../app/reklama/venkovni-reklama/OutdoorDetail.tsx) používá společný rám ServiceDetail. Po ukázce jedné provozovny si zákazník vybírá způsob označení podle místa a směru pohledu. Následují dvě zakázky, podklady pro zaměření a samostatné cesty na cedule, navigaci, bannery a pronájem ploch.

## Modelová prodejna

Hlína je fiktivní obchod s keramikou. Obrazový podklad vznikl v Imagegen podle [zadání](provozovna.json). Prostorový nápis, fólie na skle a stojan jsou samostatné [vektorové vrstvy](../../../app/reklama/venkovni-reklama/Branding.tsx). Při prvním příchodu se odhalí postupně. Lze je zapínat jednotlivě i najednou. Při omezení pohybu je vidět hotové označení.

[Model ulice](../../../app/reklama/venkovni-reklama/Yard.tsx) používá stejnou značku. Poloha okolních domů, provozovny a chodníku se při přiblížení mění podle hloubky. Vzdálenost je orientační. Pásma 2–7, 8–20 a 21–50 metrů slouží k porovnání dvanácti příkladů. Čitelnost konkrétního nápisu závisí také na úhlu pohledu, kontrastu, osvětlení a okolních překážkách.

Skutečné fotografie pocházejí ze zakázek Řezání betonu v Opavě a Riben House v Praze. U opavské firmy vidíme ceduli. Související banner u příjezdu je doložený popisem zakázky, vlastní fotografii v archivu nemá.

## Výběr a předání

[Přehrání příchodu](../../../app/reklama/venkovni-reklama/Picker.tsx) projde tři vzdálenosti a vrátí se k původnímu pohledu. Do poptávky patří pouze potvrzené údaje. Místo i metry lze zvolit samostatně nebo převzít celou ukázku tlačítkem „Přidat tuto variantu“. Při volbě obou se doplní doporučení. Zrušení vrací všechny odkazy k obecné poptávce služby.

[Předání do formuláře](../../../lib/exterior-order.ts) a [testy](../../../lib/exterior-order.test.mjs) odlišují označení provozovny od tisku billboardů a citylightů. Při kontrole projít obě služby včetně návratu k výchozí volbě, dotykového ovládání, klávesnice, tmavého režimu a omezení pohybu. Po vydání porovnat dotazy na venkovní reklamu a označení provozoven v Search Console a počet přijatých poptávek pro tuto službu.
