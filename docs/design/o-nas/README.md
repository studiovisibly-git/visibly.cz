# O nás · Grafické studio a tiskárna v Opavě

[Úvod](uvod.webp) · [Telefon](telefon.webp) · [Grafika](grafika.webp) · [Tisk](tisk.webp) · [Výřez](vyrez.webp) · [Polep](polep.webp) · [PS GREEN](ps-green.webp) · [Návštěva](navsteva.webp)

Stránka zůstává na adrese `/o-nas`. Podle karty OB-05 jsou v popředí opavské studio, jeho výroba a přímá domluva návštěvy. Do Ostravy a dalších měst v kraji jezdí studio na zaměření a montáž. Strukturovaná data AboutPage používají stejnou firmu i adresu jako kontakt. Adresa provozovny na Komárovské se liší od fakturačního sídla.

## Kompozice a pohyb

- [Úvod](../../../app/o-nas/page.tsx) vychází z Home 1. Sdílí ServiceOpening, titulky Satoshi a pohyb CircleMotion. Na [tiskovém archu](../../../app/o-nas/PrintProof.tsx) lze kliknutím, dotykem či klávesnicí srovnat barevné vrstvy pod logo Visibly a znovu je oddělit. Podklad archu je stejný [papír](../../../public/images/studio/papir.webp) z ImageGen jako u [vzorníku na domovské stránce](../vzornik/README.md).
- [Prohlídka dílny](../../../app/o-nas/WorkshopTour.tsx) začíná na `#vyroba`. Každá zastávka trvá osm sekund. Průchod se na konci zastaví. Ovládání podporuje pauzu, nové přehrání, volbu tlačítkem, šipky a přejetí prstem. Při odchodu ze záběru, skrytí karty nebo přesunu na odkaz ve výkladu se zastaví i tiskárna. Při omezeném pohybu si návštěvník prohlídku spustí sám.
- Příběh BBQ ART vychází z [opavské realizace](../../../lib/works.ts). Úprava [loga](../../../public/logos/bbq.svg) je názorná animace. [Video z Epsonu](../../../public/video/technologie/solvent-tisk-v-pohybu.webm) ukazuje chod tiskárny při tisku jiné grafiky. Trasy výřezu odpovídají perspektivě [snímku archu](../../../public/images/technologie/arch-po-vyrezu.webp). Při výměně fotografie je nutné upravit i polohu elips.
- [PS GREEN](../../../lib/works.ts) ukazuje práci grafika od vizitky k polepu auta. Tři pohledy sdílejí PhotoViews s ostatními podstránkami. Původní kotva `#principy` vede k přípravě podkladů do studia.
- Z `#navsteva` lze zavolat, otevřít navigaci nebo přejít na `/kontakt#studio`. Poptávka vede na `/kontakt#poptavka`.
