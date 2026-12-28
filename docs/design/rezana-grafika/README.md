# Řezaná grafika z fólie

[Úvod](uvod.webp) · [Řez](rez.webp) · [Vybrání](vybrani.webp) · [Přenos](prenos.webp) · [Výběr](vyber.webp) · [Telefon](mobil.webp)

Detail na `/polepy/rezana-grafika` vychází z karty OB-06, příručky Visibly a úvodu roll-upů. Rám `ServiceDetail` a navigace `ProductIndex` zůstávají společné s ostatními produkty. [Srovnání řezané fólie s tištěnými etiketami](../../../app/polepy/rezana-grafika/CutDetail.tsx) používá `PrintPair`. U přípravy dat si zákazník v ukázce `VectorStudy` může zvětšit stejný znak jako v průvodci formáty loga.

## Postup výroby

[Animace](../../../app/polepy/rezana-grafika/CutFilm.tsx) ukazuje pozici nože podle délky uzavřených kontur. Stejné křivky tvoří i výřezy v odstraňované fólii a výsledné logo. Pro názornost jsou pohyby a tloušťky zjednodušené. Po prvním přehrání zůstane hotová výloha. Při omezení pohybu je vidět rovnou výsledek, postup lze projít posuvníkem i spustit ručně.

[Značka Ráno](../../../app/polepy/rezana-grafika/artwork.ts) je vektorová ukázka pro tuto stránku. Podklad výlohy vznikl v Imagegen podle [zadání](vyloha.json). Konfigurátor používá i stávající ukázku bílého Fordu Transit a dvě ilustrace v CSS. Fotografie WIT WIT, etiket BBQ Art, hotelu Andante a domu Riben House pocházejí z podkladů k realizacím ve webu. Vlastní snímek nápisu připraveného k převzetí na přenosové fólii v dostupných podkladech chybí. Při další zakázce jej lze doplnit k animaci.

## Poptávka a ověření

[Konfigurátor](../../../app/polepy/rezana-grafika/CutPlanner.tsx) mění ukázku podle motivu, barvy a podkladu. Velikost ukázky je ilustrační. Rozměry celého motivu a počet kusů se spolu s volbou montáže přenesou do kontaktu. Výchozí obrázek ani zobrazení přenosové fólie nic nepředvyplňují. Orientační cenové rozpětí vychází z původního FAQ stránky. Pevnou cenu určí studio podle motivu.

[Automatické testy](../../../lib/cut-order.test.mjs) pokrývají také samostatnou šířku nebo výšku, desetinnou čárku, neplatné hodnoty a kolize parametrů různých služeb. V prohlížeči ověřit zastavení a posun animace, klávesnici, dotyk, varování při slabém kontrastu, zrušení volby a přechod do formuláře bez odeslání. Po zveřejnění sledovat v Search Console dotazy na řezanou grafiku, samolepicí nápisy a loga bez pozadí. Poptávky porovnat s předchozím obdobím pro tutéž adresu.
