# Tisk letáků

Nová stránka [Tisk letáků](../../../lib/services-tisk.ts) rozvádí nabídku firemních tiskovin z plánu SEO. Drží se příručky Visibly a katalogu komponent ve větvi `codex/navrhove-podklady`. Odkazy vedou z přehledu tisku a tiskovin, navigace, regionálních stránek a [realizace WIT WIT](../../../lib/works.ts). Odkaz na hotový výrobek používá [skutečnou fotografii zakázky](../../../public/images/realizace-witwit-letaky-optimized.jpg).

## Pohyb a ovládání

[FlyerStudy](../../../components/FlyerStudy.tsx) používá spolu s plakáty [výběr papíru](../../../components/PaperChoice.tsx) a [zadání zakázky](../../../components/SheetFields.tsx). Prohlížení vzorků nemění poptávku. Samostatnou volbu papíru převezmeme až po potvrzení. Formát, sklad, strany a množství jsou příkladem do první úpravy nebo kliknutí na nacenění přímo u modelu. Dva náklady znamenají dvě samostatné kalkulace.

[Animovaný model](../../../components/FlyerPreview.tsx) promítá každý díl kolem svislého ohybu. Otočit, složit a znovu rozložit jej lze dotykem i klávesnicí. Otočení nemění směr skládání v zadání. Změnu orientace listu určuje výměna šířky a výšky. Při omezení pohybu model přeskočí rovnou do cílového stavu.

[Geometrie](../../../lib/flyer-fold.ts) rozděluje u harmoniky A4 na tři stejné díly po 99 mm. Při zavinutí počítá ukázka se dvěma díly po 100 mm a vnitřní chlopní 97 mm. Přesná šířka chlopně pro výrobu závisí na papíru a dokončení. V poptávce je vždy uveden rozložený rozměr a směr skladu.

## Původ obrazových ukázek

Šest ilustrací pro fiktivní trhy v Opavě a Ostravě vytvořil vestavěný ImageGen. Ukázky povrchů jsou orientační. Při výběru konkrétního materiálu má přednost fyzický vzorek. Web používá WebP. Motivy v interaktivním modelu jsou samostatně nakreslená SVG.

### Letáky ke dvěma trhům

[public/images/letaky/hero.webp](../../../public/images/letaky/hero.webp)

Generování z textu.

> Use case: photorealistic-natural. High-end art-directed editorial print photography for a Czech print design studio, a fresh contemporary farmers market campaign with beautiful tactile offset printing. Highly consistent, bold Central European modernist typography: the single word “TRHY” in huge very bold almost-black tight sans-serif capitals, then a smaller uppercase “OPAVA” OR “OSTRAVA”. No other text anywhere. Ultra graphic flat cut-paper illustrations in vivid vermilion tomato red, dark forest green, buttery pale yellow and warm blush pink: one giant slightly irregular tomato with a dark green star-shaped calyx and pale glints on a pink flyer, and one huge graphic bunch of red radishes with big green leaves on a butter yellow flyer. Sharp handsome ink, softly textured paper. No other objects, no people, no actual food, no logos, no watermarks, no mockup UI, no white perimeter. Compose an ultra-wide 2.45:1 landscape hero photograph of the physical flyers loosely scattered and overlapped edge-to-edge across a pale natural studio table with a few substantial stacks of printed A5 sheets. Crop some at the left and right edges, but the center two different flyers nearly fully visible, one tomato flyer TRHY OPAVA tilted minus ten degrees and one radish flyer TRHY OSTRAVA tilted plus eight degrees. Fill the frame with the vibrant paper objects, distinct and crisp. Shot from slightly oblique overhead so the thickness of a stack of 150 sheets is obvious. Strong real afternoon sunlight, tactile shadows, subtle bent corner, playful and sophisticated Swiss graphic design. Horizontal expansive cinematic crop, generous field of view, no bisected key words.

### Pozvánka do ruky

[public/images/letaky/ruka.webp](../../../public/images/letaky/ruka.webp)

Generování s obrazovou předlohou úvodní ilustrace.

> Create a new square 1:1 editorial photo on location, close detail of an adult person's hand from the lower left side holding just one of these pink "TRHY OPAVA" tomato flyers, A6 portrait (105 x 148 mm) by one corner at an outdoor farmers' market on a sunny morning. The thumb on front and other fingers behind the paper. Keep the exact bold TRHY OPAVA typography, tomato illustration and print colors from the pink reference. The small physical flyer, viewed almost head-on and held up to the camera with slight paper flex and soft sunlight across its surface, occupies 72% of frame height and is in razor sharp focus. Include softly blurred out-of-focus wooden crates with seasonal green produce as market context, no other writing, no logos or faces. Paper and type are the subject. Playful, sophisticated 35mm street editorial photography.

### Balení po městech

[public/images/letaky/serie.webp](../../../public/images/letaky/serie.webp)

Generování s obrazovou předlohou úvodní ilustrace.

> Create a new square 1:1 editorial photograph of these very same flyers after printing and sorting. Visually pleasing cinematic close-up of two separate THICK stacks of neatly guillotine-cut A5 paper flyers on a pale wood table, each stack about 6 centimeters high. View them in three-quarter perspective from a low oblique angle showing fine paper layers and crisp printed edges. Front and center a very sharp stack with the yellow radish "TRHY OSTRAVA" design, further behind to the left the pink tomato "TRHY OPAVA" stack. Each stack has one simple narrow blank natural brown kraft paper belly band horizontally across the bottom third holding the flyers together for delivery, over the illustration but below the words. Strong raking sunlight. Fidelity to the reference flyer typography and colours. No other objects, no people, no new text or logos, no CGI. Professional real print shop reportage.

### Nenatíraný papír

[public/images/letaky/ofset.webp](../../../public/images/letaky/ofset.webp)

Generování s obrazovou předlohou pozvánky do ruky.

> This is an art direction reference. Create a different photograph: a 1:1 square extreme macro product photograph of the physical edge and corner of the printed pink Czech TRHY tomato flyer, showing the actual paper surface quality. Very tightly framed diagonal partial crop of ONLY the bottom right corner of the flat pink flyer, a big piece of the red tomato creeping into the frame from top left and its very dark green stem, no text is visible, no other writing, no hands. On a matte light gray studio table a small neat stack of about 35 sheets, with the top sheet slightly extending beyond the stack to the right, one slightly raised corner. Raking warm side light from a tall window. Low angle just above paper, edge-to-edge ultra photorealistic macro lens detail, tactile quality. The specific substrate is UNCOATED, lightweight naturally absorbent offset paper. Very visible fine fibers and warm fuzzy slightly irregular grain on the sheet, the vermilion and pink inks soak in so they are slightly muted, absolutely no shine, very thin sheet edges.

### Matná křída

[public/images/letaky/matny.webp](../../../public/images/letaky/matny.webp)

Generování s obrazovou předlohou pozvánky do ruky.

> This is an art direction reference. Create a different photograph: a 1:1 square extreme macro product photograph of the physical edge and corner of the printed pink Czech TRHY tomato flyer, showing the actual paper surface quality. Very tightly framed diagonal partial crop of ONLY the bottom right corner of the flat pink flyer, a big piece of the red tomato creeping into the frame from top left and its very dark green stem, no text is visible, no other writing, no hands. On a matte light gray studio table a small neat stack of about 35 sheets, with the top sheet slightly extending beyond the stack to the right, one slightly raised corner. Raking warm side light from a tall window. Low angle just above paper, edge-to-edge ultra photorealistic macro lens detail, tactile quality. The specific substrate is SILK MATTE coated paper, physically smooth with crisp printing in vivid red, dark green and pink. Broad diffused satin highlight very softly fading into colour, no visible reflections. Very smooth, elegant, perfectly trimmed edges.

### Lesklá křída

[public/images/letaky/lesk.webp](../../../public/images/letaky/lesk.webp)

Generování s obrazovou předlohou pozvánky do ruky.

> This is an art direction reference. Create a different photograph: a 1:1 square extreme macro product photograph of the physical edge and corner of the printed pink Czech TRHY tomato flyer, showing the actual paper surface quality. Very tightly framed diagonal partial crop of ONLY the bottom right corner of the flat pink flyer, a big piece of the red tomato creeping into the frame from top left and its very dark green stem, no text is visible, no other writing, no hands. On a matte light gray studio table a small neat stack of about 35 sheets, with the top sheet slightly extending beyond the stack to the right, one slightly raised corner. Raking warm side light from a tall window. Low angle just above paper, edge-to-edge ultra photorealistic macro lens detail, tactile quality. The specific substrate is HIGH GLOSS coated paper. Deliberately show a very obvious specular gleaming, white streak of bright window reflection falling diagonally across the polished printed red and green ink and super smooth, slightly curling, glossy silky blush paper. Pop of intense rich glossy colours, very pristine edges.
