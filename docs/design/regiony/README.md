# Ostrava a Moravskoslezský kraj

Tři stránky vycházejí z karet OB-03, OB-04 a STR-04 v SEO plánu a z manuálů Visibly a katalogu komponent ve větvi `codex/navrhove-podklady`. Kruh s odklopeným okrajem odkazuje na skutečnou zakázku. [Sdílený úvod](../../../components/RegionalPage.tsx) přebírá jméno klienta a město z portfolia. Při doplňování ostravských zakázek ověřte, kde sídlí klient a kde proběhla montáž. Studio a dílna sídlí v Opavě.

## Co se mění při výběru

- [Polepy Ostrava](../../../app/polepy-ostrava/WrapChoice.tsx) rozlišují auto a dodávku v dílně od výlohy a interiéru na místě. Přechod mezi třemi rozsahy odkrývá novou fólii na stejném modelu. Ceny a časy mají společný zdroj s oběma detaily aut v [přehledu rozsahů](../../../lib/vehicle-wrap.ts). Při změně na sklo nebo interiér z poptávky zmizí rozsah polepu vozidla.
- [Reklama Ostrava](../../../components/OstravaFacade.tsx) ukazuje stejný modelový vchod se třemi druhy nápisu za dne a večer. Vektorovou scénu ovládají dvě skupiny přepínačů. Každý typ odkazuje na příslušnou službu. Skutečná montáž na fasádě je doložena galerií hotelu Andante v Praze.
- [Mapa kraje](../../../components/KrajDelivery.tsx) nabízí 22 měst v šesti oblastech. Křivky znázorňují spojení s opavskou dílnou. Při přidání města doplňte také bod mapy, český tvar názvu po předložce a [seznam povolených obcí](../../../lib/region-order.ts). Odkaz pro další obce nechá místo volné.

Po výběru se předvyplní i výzvy v hlavičce, v plovoucí liště a na konci stránky. Kraj ponechá službu otevřenou. Přepnutí stránky musí předchozí volbu uvolnit. Pro ověření dat slouží [testy regionální poptávky](../../../lib/region-order.test.mjs). Při omezení pohybu zůstávají všechny volby použitelné.

## Při aktualizaci

Datum významné změny upravte v [mapě webu](../../../app/sitemap.ts). Neověřená data zůstanou v XML vynechaná. Při kontrole v Search Console rozlišujte načtení celé mapy, stav indexace konkrétní adresy a datum poslední návštěvy robota.
