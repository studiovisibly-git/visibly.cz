# Reklamní plochy k pronájmu v Opavě

[Úvod](uvod.jpg) · [Výběr období](obdobi.jpg) · [Mobilní zobrazení](mobil.jpg)

Na [stránce](../../../app/reklamni-plochy-opava/page.tsx) nabízíme několik ploch Visibly na Těšínské naproti zimnímu stadionu. Odkaz na mapu ukazuje stadion pro orientaci. Fotky, rozměry, obsazenost a cenu konkrétní plochy potvrdí studio po poptávce.

[Volba období](../../../app/reklamni-plochy-opava/RentalPlanner.tsx) začíná aktuálním měsícem v Praze. Zájemce může poptat jeden měsíc, souvislou řadu měsíců nebo upřesnit termín až v kontaktu. Výběr nevytváří rezervaci. [Předání do formuláře](../../../lib/rental-order.ts) rozlišuje pronájem a volitelné služby. Samostatné poptávky tisku a výroby vedou k odpovídajícím službám bez předvyplnění pronájmu.

[Podklad ukázkové kampaně](../../../public/images/reklamni-plocha-opava.webp) vznikl ve vestavěném nástroji ImageGen podle [zadání](zadani.txt). Slogan a logo Visibly přidává komponenta Campaign. Až budou k dispozici snímky z Těšínské, lze je zařadit s označením ploch a skutečnými rozměry. Detail papíru blueback je z [ukázky tisku billboardů](../billboardy/README.md). Cedule patří k opavské zakázce Řezání betonu.

Při úpravách ověřte přechod mezi roky, zrušení voleb, převzetí období v hlavičce, v mobilní liště a ve formuláři a nezávislost tisku a výroby. [Testy výběru](../../../lib/rental-order.test.mjs) kontrolují i zamítnutí neplatných údajů.
