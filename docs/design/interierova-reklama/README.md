# Interiérová reklama

[Recepce před instalací](pred.webp) · [Kompletní označení](recepce.webp) · [Náhled na telefonu](mobil.webp) · [Zadání](zadani.webp)

[Detail](../../../app/reklama/interierova-reklama/BrandingDetail.tsx) na `/reklama/interierova-reklama` ukazuje, jak na sebe navazují prvky v jednom prostoru. Pro samostatnou objednávku nápisu, fólie, navigace nebo POS materiálů zůstávají na stránce odkazy na odpovídající služby.

## Proměna recepce

LUNO je modelový příklad. Dvojice [obrazových podkladů](../../../public/images/interierova-reklama) vznikla ve vestavěném Imagegen podle [uložených zadání](recepce.json). První záběr zobrazuje vybavenou recepci. Druhý zachovává polohu fotoaparátu a ukazuje stejné místo bez označení. Oba mají 1536 × 1024 px. [Styly](../../../app/reklama/interierova-reklama/Branding.module.css) vymezují pět ploch podle tohoto záběru. Při výměně fotografie je potřeba zkontrolovat hranice všech pěti výřezů.

[Přehrání](../../../app/reklama/interierova-reklama/Reception.tsx) se spustí jednou při vstupu do záběru. Ruční volba prvku zastaví animaci. Při omezení pohybu je vidět finální provedení, tlačítka pro jednotlivé prvky i porovnání zůstávají funkční.

Fotografie hotelu Andante a montáže v Riben House pocházejí z portfolia Visibly. U projektu LineaLux je vidět výrobní plán proskleného vstupu a výlohy.

## Předání do poptávky

Samotné přehrání nic do zadání nepřidá. Volba „Použít v zadání“ převezme právě viditelné prvky. Pokud zákazník dosud neurčil prostor, nastaví se recepce. Dříve zvolený typ prostoru i podmínky montáže zůstanou zachované. V [zadání](../../../app/reklama/interierova-reklama/BrandingPlan.tsx) lze vybrat i jednotlivý prvek nebo jen popsat prostor.

[Pravidla přenosu](../../../lib/branding-order.ts) používají stejný výběr pro odkaz na kontakt, tlačítka na detailu, hlavičku a plovoucí lištu. Bez výběru se předá pouze služba. [Testy](../../../lib/branding-order.test.mjs) pokrývají předání, neznámé hodnoty, duplicitní klíče, odstranění výběru a oddělení od poptávek po samostatných polepech i orientačních systémech.
