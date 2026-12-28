# Reklamní cedule

[Úvod](uvod.webp) · [Detail uchycení](uchyt.webp) · [Ulice](ulice.webp) · [Mobil](mobil.webp) · [Skladba desek](materialy.webp) · [Zadání](zadani.webp)

Zákazník potřebuje vybrat ceduli podle toho, odkud ji bude číst, a získat cenu výroby nebo celé montáže. [Stránka](../../../app/reklama/reklamni-cedule/SignDetail.tsx) zachovává adresu `/reklama/reklamni-cedule`. Vychází z karty OB-04 v `docs/seo-plan.md` a příruček `docs/design/visibly-design.md` a `docs/design/katalog.md` z větve `codex/navrhove-podklady`. Zkouška čitelnosti předchází materiálům, protože navazuje na velikost nápisu z úvodní fotografie. Z průvodce o označení provozovny vedou odkazy zvlášť na cedule a směrovky.

## Úvod a reference

- ServiceDetail využívá dva řádky z Home 1, odstavec hero, přímou poptávku a odkaz na ukázku. [SignPhoto](../../../app/reklama/reklamni-cedule/SignPhoto.tsx) vychází z os detailu banneru. Na telefonu zůstává akce nad čtvercovou fotografií. Tlačítko na celé ploše přiblíží levý horní distanční úchyt. Opakování vrátí celou desku. Popisek je v obou polohách pod snímkem.
- Řezání betonu v Opavě a RIBEN HOUSE v Praze mají vlastní fotografie z archivu realizací. U druhé zakázky přebíráme opačnou osu Work 3, vlevo směrovku, vpravo nadpis a dva odstavce. Uvádíme skutečné místo výroby a oblast montáží. Z opavské fotografie neodvozujeme materiál ani cenu. Rozměr 100 × 50 cm v rozpočtu slouží pouze jako příklad.

## Srovnání čitelnosti

[SignStudy](../../../app/reklama/reklamni-cedule/SignStudy.tsx) kombinuje pevný záběr z PhotoViews s měřítkem ze SizeStudy. Využít při porovnání dvou rozvržení stejné plochy na různou vzdálenost. [Street](../../../app/reklama/reklamni-cedule/Street.tsx) je původní vektorová ilustrace modelového květinářství. Pohyb popředí a fasády se počítá samostatně. Rozsah 3 až 40 m je ilustrativní, nelze z něj určit skutečnou výšku písma. Obě varianty mají stejnou polohu a velikost desky. Název má sedm písmen, delší verze přidává dva krátké řádky.

Na počítači je vlevo průčelí, vpravo posuvník a předvolby. Na telefonu se obraz přesune nad ovládání. Posuvník funguje i šipkami, Home a End. Při prvním příchodu proběhne jediná cesta z parkoviště ke dveřím. V režimu omezeného pohybu je scéna rovnou u vchodu. Přepnutí textu i opakované přehrání slouží ke srovnání. Do poptávky patří pouze ručně zvolená vzdálenost.

## Od materiálu k poptávce

- [Materiály](../../../app/reklama/reklamni-cedule/Material.tsx) mají stejný úhel pohledu. Tři fotorealistické ukázky vznikly vestavěným nástrojem Imagegen. Jde o modelové detaily povrchu, hrany a uchycení. Měřítko snímků není závazné. [Přesné zadání pro všechny tři materiály](prompty.json) · [Dibond](../../../public/images/cedule/dibond.webp) · [PVC](../../../public/images/cedule/pvc.webp) · [Plexisklo](../../../public/images/cedule/plexi.webp). Tři otevřené sloupce podle Home 2 se pod 801 px řadí za sebe. Každý obsahuje jeden detail, krátký název a dva odstavce.
- [SignPlanner](../../../app/reklama/reklamni-cedule/SignPlanner.tsx) rozlišuje výrobu a montáž. Na telefonu je ukázka rozpočtu před vlastním zadáním. Plocha se vztahuje na jednu desku. Obecná cena je bez DPH. Rozměry slouží k nacenění, technickou proveditelnost firma ověřuje podle skutečného místa.
- [Předání do formuláře](../../../lib/sign-order.ts) a [testy](../../../lib/sign-order.test.mjs). Materiál, montáž a vzdálenost jsou nezávislé. Přenášejí se jen oba platné rozměry společně. Výběr se projeví i v úvodu, hlavičce, spodní liště a FinalCta. V kontaktu lze popis upravit a přidat město, výšku, podklad i odkaz na fotografii.
- Ověřeno na šířkách od 320 do 1920 px, světlý a tmavý režim, klávesnice, dotyk, omezený pohyb i místní simulace odeslání. Interní odkazy, canonical, Service, FAQPage a mapa webu zkontrolovány v produkčním sestavení.
