# Výroba reklamních plachet a tisk bannerů v Opavě

[Úvod](uvod.webp) · [Svaření lemu](lem.webp) · [Lisování oka](oko.webp) · [Konfigurátor](konfigurator.webp) · [Síťovina na lešení](leseni.webp) · [Telefon](telefon.webp)

## Cesta k nabídce

Na adrese `/tisk/bannery-a-plachty` zůstává jediná služba pro tisk bannerů i výrobu reklamních plachet podle karty OB-01. Úvod ServiceDetail ukazuje skutečnou instalaci Hotelu Andante s kótou 11 m a přímým vstupem do poptávky. Odkaz na konfigurátor vede na `#cena`. Výroba využívá rozvržení ukázky ze stránky pro agentury. Následuje lupa na materiály, dvojice detailů zakončení a náhled na místě. Stávající odkazy na sekce zůstávají platné.

V galerii Andante jsou skutečné snímky držáku, montáže a výsledku. Dvojice WorkCard vede k označení provozovny Řezání betonu v Opavě a k výložnímu banneru Riben House v Praze. U opavské firmy vysvětlujeme návaznost motivu na směrovém banneru a na vyfocené ceduli. Cena hotového kusu závisí na zakázce. Před publikací konkrétních cen potřebujeme potvrdit kalkulace z výroby.

## Zdroje ukázky

[Animace](../../../app/tisk/bannery-a-plachty/Production.tsx) začíná vlastním [záběrem z tiskárny](../../../public/video/technologie/prehled-stroj.webm). Příklad 3 × 1 m vysvětluje orientaci na roli, obvod 8 m a přibližně 16 ok při rozteči půl metru. Svaření a lisování jsou animované ilustrace. Pohyb posuvu a zdvih nástroje mají samostatné masky podle souřadnic snímků 1536 × 1024. Při výměně fotografií je nutné upravit i masky. Mimo záběr se ukázka pozastaví. Při omezení pohybu si návštěvník vybírá jednotlivé snímky.

Nové podklady v [public/images/bannery](../../../public/images/bannery) pocházejí z ImageGen. Referencí pro makrodetaily horkovzdušného svařování a lisu nad kovovým okem byl [vzorek s okem](../../../public/images/technologie/vzorek-oko.webp). Plot, fasáda a lešení jsou čelní fotografie modelových míst bez označení. Vrstva vinylu napodobuje povrch napnutého materiálu. Motiv Letní kino se sází přímo v náhledu. Konkrétní klientské reference používají výhradně původní snímky.

## Kontrola konfigurátoru

- [Náhled](../../../app/tisk/bannery-a-plachty/BannerPreview.tsx) zachovává poměr stran. Oka se kreslí podle orientační maximální rozteče s jedním okem na každý roh. U více než 96 ok zůstává jen číselný odhad. Obrázek JPG, PNG nebo WebP do 15 MB používá místní objektovou adresu. Prohlížeč ji při výměně nebo zavření uvolní. Obrázek se nikam neodesílá.
- Příklad z Tiskárny Ostrava otevře dva kusy 300 × 100 cm, celkem 6 m² a 16 m lemu, s dopravou do Ostravy. Zkouška čitelnosti v Průvodci přenese velikost a vzdálenost. Rozměr a počet lze změnit. Při volbě tunelu se z odkazu vynechá rozteč ok.
- [Přenos do kontaktu](../../../lib/banner-order.ts) respektuje i odkazy původní kalkulačky. Vstup na kontakt bez volby v konfigurátoru zachová prázdná pole. Po úpravě se stejná volba přenáší i z horního a závěrečného tlačítka. Přenos a výpočty ověřuje [šest testů](../../../lib/banner-order.test.mjs).
