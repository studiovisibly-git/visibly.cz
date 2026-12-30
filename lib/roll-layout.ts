// Modelové stroje podle /technologie/rolovy-uv-tisk a /technologie/solventni-tisk.
// Šířka role ještě neurčuje využitelnou šířku ani dostupnost konkrétního materiálu.
export const agfa = { machine: "Agfa", widthMm: 3200 } as const;
export const epson = { machine: "Epson", widthMm: 1626 } as const;

// Epson SC-S80610, režim 1. Na každé straně počítáme se 3 mm okraje.
export const epsonPrint = { ...epson, widthMm: epson.widthMm - 2 * 3 } as const;

export function rollLayout(w: number, h: number, count: number, roll: { widthMm: number }) {
  // Počítáme v celých mm, aby např. 3 × 162 cm nevyžadovalo čtvrtý díl.
  const widthMm = Math.round(w * 10), heightMm = Math.round(h * 10);
  const sqm = widthMm * heightMm * count / 1e6;
  const columns = Math.ceil(widthMm / roll.widthMm), rows = Math.ceil(heightMm / roll.widthMm);
  const panels = Math.min(columns, rows);
  // Při stejném počtu dílů volíme kratší spoj, jediný kus otočíme užší stranou napříč.
  const vertical = panels === 1 ? w <= h : columns < rows || (columns === rows && w >= h);
  const acrossMm = vertical ? widthMm : heightMm;
  return {
    panels, vertical, atLimit: acrossMm === panels * roll.widthMm,
    total: sqm < .01 ? "< 0,01" : sqm.toLocaleString("cs-CZ", { maximumFractionDigits: 2 }),
  };
}
