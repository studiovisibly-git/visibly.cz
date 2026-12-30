import { ChapterFilm } from "@/components/ChapterFilm";

// Střihy ve 120. a 240. snímku. Kapitoly sledují přímo čas přehrávače,
// takže se ani při čekání na data či po návratu na stránku nepředbíhají.
const chapters = [
  { start: 0, label: "Plachty", description: "Rolový UV tisk plachty s motivem hor" },
  { start: 4, label: "Fólie", description: "Pohled do tiskárny Epson při tisku z role" },
  { start: 8, label: "Desky", description: "Přímý UV tisk ledňáčka na desku" },
];

export function PrintFilm() {
  return <ChapterFilm id="film-tisku" title="Ukázka velkoplošného tisku" subject="ukázku výroby"
    description="Animace UV tisku na plachtu a desku se záběrem z výroby na tiskárně Epson"
    source="/video/tisk/vyroba" poster="/images/tisk/vyroba.webp" chapters={chapters} />;
}
