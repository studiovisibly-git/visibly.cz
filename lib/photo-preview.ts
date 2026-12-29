/** All fractions refer to the unscaled original, after EXIF orientation. */
export function photoCrop(px: number, py: number, cm: number, height: number, zoom: number) {
  const scale = Math.min(px / cm, py / height) * 100 / zoom;
  return {
    w: Math.min(1, cm * scale / px),
    h: Math.min(1, height * scale / py),
    pixelsX: Math.round(cm * scale),
    pixelsY: Math.round(height * scale),
    ppi: Math.round(scale * 2.54),
  };
}

export const rooms = {
  obyvak: { label: "Obývák", span: 280, center: 31, maxWidth: 190, maxHeight: 105, note: "Pohovka 220 cm" },
  loznice: { label: "Ložnice", span: 311, center: 37, maxWidth: 220, maxHeight: 140, note: "Postel 180 cm" },
  hotel: { label: "Hotel", span: 450, center: 26, maxWidth: 365, maxHeight: 110, note: "Recepční pult 360 cm" },
};

export type Room = keyof typeof rooms;

/** At most three copies fit in the demonstration. Never rescale a print just to fit the furniture. */
export function onWall(room: Room, width: number, height: number, count: number) {
  const { maxWidth, maxHeight, span } = rooms[room];
  const gap = 10;
  const copies = Math.max(1, Math.min(3, count, Math.floor((maxWidth + gap) / (width + gap))));
  return {
    copies, fits: height <= maxHeight && width <= maxWidth,
    width: width / span * 100, height: height / span * 150, step: (width + gap) / span * 100,
  };
}
