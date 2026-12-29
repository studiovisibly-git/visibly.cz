// Same symbol as the A4 proof sheet. https://www.visibly.cz, version 2, M, mask 6.
const rows = [
  "1111111010100010001111111",
  "1000001011110100001000001",
  "1011101011111100101011101",
  "1011101000111100101011101",
  "1011101010100100101011101",
  "1000001000011000001000001",
  "1111111010101010101111111",
  "0000000000110100000000000",
  "1001111111101000110010111",
  "1000100110001111010111110",
  "0010101111010101101101001",
  "1111010100101001100101111",
  "1100101100110001001000001",
  "1011100000001111110010010",
  "1100001100000001011011111",
  "1010010100001000110101101",
  "1001101100011100111110110",
  "0000000011010110100010110",
  "1111111011001010101010001",
  "1000001011010111100010000",
  "1011101010010101111110011",
  "1011101011101110001000011",
  "1011101001110100010011111",
  "1000001001011101000110111",
  "1111111010111100110001001"
] as const;
const margin = 4;
const grid = rows.length + 2 * margin;

export function qrDimensions(side: number) {
  const unit = side / grid;
  return { unit, margin: margin * unit };
}

// Coordinates in a 1000 × 1000 viewBox. For the label, wrap each row
// around a cylinder of radius 35 mm before projecting it onto the photo.
const photos = {
  vizitka: { x: 675, y: 477, scale: 9.72 },
  etiketa: { x: 497, y: 495, scale: 358 / 35 },
  plakat: { x: 612, y: 580, scale: 6.3 },
};

export function qrPath(product: keyof typeof photos, side: number, fold: boolean) {
  const { x, y, scale } = photos[product];
  const center = product === "plakat" && fold ? 277 : x;
  const { unit } = qrDimensions(side);
  function offset(index: number) { return (index - rows.length / 2) * unit; }
  function left(i: number) {
    const mm = offset(i);
    return (center + scale * (product === "etiketa" ? 35 * Math.sin(mm / 35) : mm)).toFixed(2);
  }
  function top(i: number) { return (y + scale * offset(i)).toFixed(2); }

  return rows.map((row, i) => Array.from(row.matchAll(/1+/g), run => {
    const start = run.index!;
    return `M${left(start)} ${top(i)}H${left(start + run[0].length)}V${top(i + 1)}H${left(start)}Z`;
  }).join("")).join("");
}
