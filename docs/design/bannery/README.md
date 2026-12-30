# Výroba reklamních plachet a tisk bannerů v Opavě

[Úvod](uvod.webp) · [Svaření lemu](lem.webp) · [Lisování oka](oko.webp) · [Původní návrh konfigurátoru](konfigurator.webp) · [Nový souhrn na počítači](souhrn.png) · [Nový souhrn na telefonu](souhrn-mobil.png)

## Cesta k nabídce

Na adrese `/tisk/bannery-a-plachty` zůstává jediná služba pro tisk bannerů i výrobu reklamních plachet podle karty OB-01. Úvod ServiceDetail ukazuje skutečnou instalaci Hotelu Andante s kótou 11 m a přímým vstupem do poptávky. Odkaz na konfigurátor vede na `#cena`. Výroba využívá rozvržení ukázky ze stránky pro agentury. Následuje lupa na materiály, dvojice detailů zakončení a náhled na místě. Stávající odkazy na sekce zůstávají platné.

V galerii Andante jsou skutečné snímky držáku, montáže a výsledku. Dvojice WorkCard vede k označení provozovny Řezání betonu v Opavě a k výložnímu banneru Riben House v Praze. U opavské firmy vysvětlujeme návaznost motivu na směrovém banneru a na vyfocené ceduli. Cena hotového kusu závisí na zakázce. Před publikací konkrétních cen potřebujeme potvrdit kalkulace z výroby.

## Zdroje ukázky

[Animace](../../../app/tisk/bannery-a-plachty/Production.tsx) začíná vlastním [záběrem z tiskárny](../../../public/video/technologie/prehled-stroj.webm). Příklad 3 × 1 m vysvětluje orientaci na roli, obvod 8 m a přibližně 16 ok při rozteči půl metru. Svaření a lisování jsou animované ilustrace. Pohyb posuvu a zdvih nástroje mají samostatné masky podle souřadnic snímků 1536 × 1024. Při výměně fotografií je nutné upravit i masky. Mimo záběr se ukázka pozastaví. Při omezení pohybu si návštěvník vybírá jednotlivé snímky.

Nové podklady v [public/images/bannery](../../../public/images/bannery) pocházejí z ImageGen. Referencí pro makrodetaily horkovzdušného svařování a lisu nad kovovým okem byl [vzorek s okem](../../../public/images/technologie/vzorek-oko.webp). Plot, fasáda a lešení jsou čelní fotografie modelových míst bez označení. Vrstva vinylu napodobuje povrch napnutého materiálu. Motiv Letní kino se sází přímo v náhledu. Konkrétní klientské reference používají výhradně původní snímky.

## Více rozměrů a poboček v jedné poptávce

[Rozpis na počítači](rozpis-pocitac.webp) · [Rozpis na telefonu](rozpis-telefon.webp)

Návštěvník začíná s jednou plachtou. Nad rozpisem zůstává jediný [formulář](../../../app/tisk/bannery-a-plachty/BannerPrice.tsx). Při přidání rozměru začne s prázdnou šířkou a výškou a jedním kusem. Kopie převezme nastavení i náhled aktivní nebo zvolené položky. Po odebrání lze poslední řádek vrátit. Na telefonu se náhled zastaví u poslední volby. Na počítači zůstane vedle rozpisu. Pořadí součtu a tlačítka navazuje na původní souhrn pod formulářem.

[Součet](../../../lib/banner-batch.ts) uvádí počet kusů a plochu celé zakázky. Lem s oky počítáme jen u odpovídajících řádků. Čtyři plachty 200 × 100 cm pro Opavu, dvě 400 × 200 cm s tunelem pro Ostravu a jedna 600 × 300 cm na lešení pro Havířov dávají 7 ks, 42 m² a 42 m lemu s oky. Při neúplném řádku se součet skryje a místo poptávky se nabídne oprava.

[Rozpis](../../../lib/banner-draft.ts) se v rámci stejné záložky přenáší přes sessionStorage. Odkaz obsahuje pouze identifikátor. Názvy poboček zůstávají v prohlížeči až do odeslání poptávky. Obrázky pro náhled se neukládají. Při návratu z kontaktu zákazník znovu uvidí rozměry a volby. Kontaktní formulář odděluje rozpis od volitelné poznámky. Při limitu 15 položek po 48 znacích zbývá v poli se 4 000 znaky prostor pro adresy a další pokyny. Delší seznam lze poslat odkazem.

Ověřeno v místním náhledu v Chromiu a WebKitu včetně předání do kontaktu a simulovaného odeslání. Kontrola zahrnovala přepis údajů dotykem, klávesnici, volbu z Tiskárny Ostrava, návrat po obnovení záložky, neplatný odkaz a rozpis s 15 řádky. [Testy výpočtů](../../../lib/banner-batch.test.mjs) · [Testy přenosu](../../../lib/banner-draft.test.mjs)

## Původní jednoduchý souhrn

Ověřeno v Chromiu při šířkách 320, 390, 768, 820, 1024, 1450 a 1920 px. U vzorku na lešení (6 × 3 m) odpovídají tři kusy ploše 54 m² a 54 m lemu. Po přepnutí na tunel se do kontaktu nepřenáší rozteč ok. V tmavém režimu i při omezení pohybu je zachované pořadí ovládání.

## Kontrola konfigurátoru

- [Náhled](../../../app/tisk/bannery-a-plachty/BannerPreview.tsx) zachovává poměr stran. Oka se kreslí podle orientační maximální rozteče s jedním okem na každý roh. U více než 96 ok zůstává jen číselný odhad. Obrázek JPG, PNG nebo WebP do 15 MB používá místní objektovou adresu. Prohlížeč ji při výměně nebo zavření uvolní. Obrázek se nikam neodesílá.
- Příklad z Tiskárny Ostrava otevře dva kusy 300 × 100 cm, celkem 6 m² a 16 m lemu, s dopravou a montáží v Ostravě. Zkouška čitelnosti v Průvodci přenese velikost a vzdálenost. Rozměr a počet lze změnit. Při volbě tunelu se z odkazu vynechá rozteč ok.
- [Přenos do kontaktu](../../../lib/banner-order.ts) respektuje i odkazy původní kalkulačky. Vstup na kontakt bez volby v konfigurátoru zachová prázdná pole. Po úpravě se stejná volba přenáší i z horního a závěrečného tlačítka. Přenos a výpočty ověřuje [šest testů](../../../lib/banner-order.test.mjs).
