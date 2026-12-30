# Cesta plachty z Opavy

[Film WebM](../../../public/video/kraj/cesta.webm) · [Film MP4](../../../public/video/kraj/cesta.mp4) · [Úvodní snímek](../../../public/images/kraj/rozvoz.webp)

Dvanáctisekundová modelová animace ve formátu 768 × 768 px při 30 snímcích za sekundu. Ukázka ilustruje postup výroby a dopravy. Auto i krajina vznikly pro tento film, konkrétní rozvoz ani zákazníka nedokládají.

- **0–4 s, Tisk.** Výřez z [animace rolového UV tisku](../../../public/video/technologie/rolovy-uv.webm) sleduje tiskovou hlavu nad plachtou.
- **4–6,6 s, Oka.** Píst [lisu](../../../public/images/bannery/lis.webp) se pohybuje k lemu. Kontaktní stín se mění se vzdáleností pístu od materiálu.
- **6,6–12 s, Rozvoz.** Kamera sleduje dodávku mezi poli. Na střechu je promítnuté [logo Visibly](../../../public/visibly-logo.svg). Pohyb kamery, vozu i stínu je dopočítaný po jednotlivých snímcích. Tento záběr se na stránce ukáže jako první.

Časy střihů jsou v [definici kapitol](../../../app/moravskoslezsky-kraj/page.tsx). Při výměně filmu upravte obě verze i náhled ze stejného střihu.

## Zdrojové podklady pro rozvoz

Oba podklady vznikly vestavěným nástrojem ImageGen (režim built-in). Lokální výrobní soubory jsou uložené v pracovní složce `build/kraj-20261230/motor/`. Prohlížeč dostane jen náhled a jednu z verzí filmu.

### Silnice mezi poli

`silnice.png` · plné pozadí

```text
Use case: photorealistic-natural. Background plate for an overhead aerial film of a delivery route in the countryside of Moravian Silesia, Czech Republic. One tall, portrait 1:2 drone photograph shot straight vertically downward 90° nadir, no horizon, minimal perspective. A narrow, straight, completely EMPTY two-lane rural asphalt road runs perfectly VERTICALLY, exactly down the middle, exactly aligned along the vertical axis from the very bottom to the very top of the composition with constant width occupying about 24 percent of image width. Normal dark grey Czech asphalt with a thin intermittent dashed white dividing line down the center, two subtle white solid edge lines, two ordinary opposite lanes. No vehicles whatsoever. Small grassy verges. To its left, rich deep green rippled wheat field with faint parallel tractor tracks. On its right a contrasting warm pale gold field of wheat, organic subtle texture. A handful of beautiful individual green leafy trees of varying sizes beside the road near the edges of the fields, small shadows cast to the lower right, late afternoon soft summer light from the upper left. Most of the asphalt is sunlit. Natural colors, cinematic magazine photography, gorgeously detailed. The fields run the full height. No cars, no trucks, no houses, no road junctions, no markings other than the lines, no people, no text, no graphics. Must look captured on a drone, not an illustration or render.
```

### Dodávka

`dodavka.png` · průhledné pozadí

```text
Use case: photorealistic-natural, transparent asset for a commercial animation. An absolutely straight down drone photograph of ONE pristine white late model European medium-high roof LONG panel cargo delivery VAN like a long white Sprinter, from directly above. Nadir, vertical, very long lens, parallel orthographic perspective. Portrait format, the front of the vehicle points toward the TOP of the picture. The vehicle's entire length aligned on the exact vertical axis. Show only what is seen from exactly overhead looking straight down at the white ribbed metal roof, dark blue-black glass windscreen, bonnet, wipers, black side mirrors extending at sides, hints of headlamps, slim dark rear bumper. Strongly believable new white factory paint with natural details like sealed seams, ridges down the length of the roof, subtle highlights. Warm low sunlight from top left of photo, soft blue sky fill from right. Minimal clean plain white body without any lettering or markings. Everything in crisp focus, natural light and shade. Fully visible, with small margin on all sides. Isolated on TRANSPARENT background. No ground or cast shadow, no people, no graphics, no text, no racks, no roof windows, no badges. Photograph, not a render or illustration.
```
