# Tisk plakátů

Návrh pro `/tisk/plakaty` vychází z příručky Visibly, katalogu prvků a karty OB-06 ve větvi `codex/navrhove-podklady`.

## Výběr papíru a měřítko

[PosterStudy](../../../components/PosterStudy.tsx) rozšiřuje vzor pro porovnání povrchů. `PhotoViews` zobrazuje jeden motiv na různých papírech. Prohlížení vzorku ponechá poptávku beze změny. Až „Použít tento papír“ přenese materiál k rozměrům. Výběr lze změnit nebo zrušit volbou „Nechám si poradit“.

Při porovnání rozměrů s postavou potřebuje zákazník stálé měřítko. Proto je v rozvržení `SizeStudy` vlastní nákres pro plochu 3 × 2,25 m. Postava měří 175 cm. Při změně formátu se během 650 ms upraví rozměry plakátu. U velkých atypů se zmenší i postava, aby zůstal správný poměr. Při omezení pohybu je vidět rovnou výsledek.

[Logika poptávky](../../../lib/poster-order.ts) rozlišuje srovnání dvou množství od součtu kusů. A2 v jednom kuse je výchozí příklad. Do poptávky se přenese při kliknutí u nákresu, ostatní výzvy ho převezmou po úpravě. Výběr samotného papíru jinde přenáší jen papír.

## Původ obrazových ukázek

Šest ilustrací vzniklo ve vestavěném nástroji ImageGen pro fiktivní jazzovou sérii. Představují možnosti použití a orientační vzhled povrchů. Pro zákaznické reference používejte skutečné fotografie realizací. Soubory pro web jsou uložené ve formátu WebP.

### Úvodní výlep

[public/images/plakaty/vylep.webp](../../../public/images/plakaty/vylep.webp)

> Use case: photorealistic-natural. Create a cinematic extra-wide 2.5:1 horizontal editorial photograph for a Czech print design studio, edge to edge, 2048x832. A row of large, freshly wheatpasted paper street posters printed for a fictional jazz event on an outdoor light grey, slightly weathered smooth concrete wall, viewed almost perfectly front-on, on a sunlit Czech street. Graphic design of the posters is the star: a joyful, sophisticated Central European modernist print series, vivid vermilion orange, saturated ultramarine blue and ivory, with massive expressive black ink cut-paper silhouettes of a jazz saxophone player, a double bass, and a trumpet player. Alternate 4 portrait posters in one straight line on the wall with tight seams, similar style but different colors and compositions. Every poster has the exact large bold black Swiss condensed grotesk headline "JAZZ" and one small secondary word that alternates "OPAVA" and "OSTRAVA". No other words, no logos or dates. The paper has subtly visible wrinkles and matte texture. Strong, crisp angled shadows from a tree and a little architectural texture on the wall, a narrow concrete sidewalk at the very bottom. A single stylish pedestrian in black, walking briskly past at the far RIGHT edge partially cropped in foreground with natural motion blur, for scale. Keep the central three posters sharp in focus and completely unobstructed. Close up, posters occupy most of the photograph, very little empty wall. Compelling, realistic 35mm street photography in afternoon sunlight, authentic not synthetic. This is a photograph of paper posters, not digital signs. No graphic overlays, no borders, no interface, no watermarks.

### Série pro dvě města

[public/images/plakaty/serie.webp](../../../public/images/plakaty/serie.webp)

Vstupní podklady zahrnují výlep a snímek letáků WIT WIT z `public/images/realizace-witwit-letaky-optimized.jpg`.

> Use case: product-mockup. Make a new square close-up editorial photograph of two substantial stacks of large freshly cut unframed A2 paper posters on a pale grey worktable at a print shop. Reference 1 is the exact artwork. Reference 2 is only a lighting and material reference for the tabletop, clean natural light and dimensionality of the stacked paper edges, disregard its content and typography. In the front stack use exactly the orange trumpeter JAZZ OPAVA poster (third poster from reference 1), in the stack partly behind it use the cobalt blue JAZZ OSTRAVA saxophone player (rightmost poster). Preserve design, vertical proportions and exact ink colors from reference 1, use only those bold large words, no other writing, no white margins. Stack faces tilted diagonally in a striking tight, low three-quarter view; real slight curl in the uppermost sheet, multiple fine white individual edges of neatly guillotined paper with a visible stack height, convincing contact shadows. Matte paper, sharp, clean, smooth. Let them extend beyond edges of the photograph. Crop as needed, main focus on printed design and paper edges. Minimal designer print documentation, no other props or people, no overlay, no logo, no watermarks, no outdoor scene.

### Plakát do rámu

[public/images/plakaty/ram.webp](../../../public/images/plakaty/ram.webp)

Vstupní podklady zahrnují výlep a interiér z `public/images/realizace-andante-kavarna-optimized.jpg`.

> Use case: photorealistic-natural. A new square editorial lifestyle product photograph of one single framed art poster in a real quiet, sunlit Central European cafe. Reference 1 is artwork source. Use exactly the second poster from the left with cream top, dark blue background, black ink double bass player and exact black type JAZZ OSTRAVA. Preserve that beautiful modernist artwork without alterations; it is a matte paper print, mounted without white margins behind glass in a thin black metal vertical 50 by 70 cm rectangular frame. Reference 2 is for warm light, scale and wood texture only. Completely change the room, no text or signage except in the poster. Main subject is the poster, occupies 72 percent of image height, seen almost straight on, hangs against a simple ivory plaster wall, with a vertical strip of oak panelling to its side. A glimpse of a bistro table and the curved back of a wooden chair at the bottom edge in foreground, just enough to suggest a cafe. A thin delicate diagonal shading from a nearby window, soft sidelight, quiet late afternoon. Believable slight natural imperfect reflections, true texture, 50mm lens, well art-directed architectural magazine shot, sharp details. No extra signage or logos, no people, no overlay or watermark.

### Lesklý fotopapír

[public/images/plakaty/papir-foto.webp](../../../public/images/plakaty/papir-foto.webp)

Vstupní podklady zahrnují výlep a snímek letáků WIT WIT.

> Use case: product-mockup. Make one square premium macro editorial photograph of the lower right corner of a single glossy photographic print resting on a pale neutral warm grey worktop. Reference 1 is the jazz theme and color palette only, reference 2 is the worktop and paper texture only. It is an actual paper poster showing a gorgeous cinematic MUSIC PHOTOGRAPH of the polished brass bell of a trumpet and fingers on valves against a dark indigo blue stage with small blurry warm orange lights, sharp realistic details, rich deep blues, brass and vermilion highlights, the image printed all the way to the edge. No face. It lies diagonally leaving a generous triangular area of the light warm grey tabletop at bottom and right of the photo. The near corner of the print curves up off the desk a few centimeters, showing the realistic slight thickness of photo paper, with a graceful shadow. A large luminous white stripe of softbox reflection crosses the top left of the photographic print, coming down over the paper, showing its glossy shiny finish very clearly. Beautiful side light, tactile high detail, show true printed paper and the edge, a close-up and no clutter. No additional objects, no hands except inside the printed photograph, no extra sheets, no typography or writing anywhere in the image.

### Papír na výlep

[public/images/plakaty/papir-vylep.webp](../../../public/images/plakaty/papir-vylep.webp)

Předlohou byla ukázka lesklého fotopapíru.

> Use case: precise-object-edit. Make an exact alternate material sample of the square reference photo. Change only the physical paper and its surface finish to an affordable, thin uncoated, slightly porous and grainy lightweight poster paper for short-lived advertising. It is now the top sheet on a shallow offset stack of identical thin flexible printed posters under the top print, with several white individual edges of paper visible below the original. Moderate natural ink saturation, some paper fibre visible on dark areas, lighter dark blue blacks on this stock, no white glossy glare, realistic contact shadows between the sheets. IMPORTANT: preserve the entire printed trumpet photograph identically (exact same trumpet, hands, background lights, colors and crop), camera position and angle, frame and tabletop, for an interactive before/after comparison. No typography, symbols or text. Photorealistic professional studio macro still life.

### Silnější matný papír

[public/images/plakaty/papir-matny.webp](../../../public/images/plakaty/papir-matny.webp)

Předlohou byla ukázka lesklého fotopapíru.

> Use case: precise-object-edit. Make an exact alternate material sample of the square reference photo. Change only the physical paper and its surface finish to a SINGLE premium heavyweight stiff matte art paper for indoor advertising with no glare. Replace the white gloss streak in the top left with the actual printed deep blue background and hand/finger, no reflection at all anywhere on the paper. Keep nice saturated smooth natural colors. Finely textured paper. The sheet lies nearly flat, with just the corner raised slightly, the crisp thicker dense edge visible, and a modest soft gray contact shadow. IMPORTANT: preserve the entire printed trumpet photograph identically (exact same trumpet, hands, background lights, colors and crop), camera position and angle, frame and tabletop, for an interactive before/after comparison. No typography, symbols or text. Photorealistic professional studio macro still life.
