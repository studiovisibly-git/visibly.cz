export type Point = { x: number; y: number };

// Zjednodušení uzavřeného obrysu s tolerancí pod polovinu pixelu.
function simplify(points: Point[]): Point[] {
  const result: Point[] = [];
  function arc(start: number, end: number) {
    const a = points[start], b = points[end];
    const dx = b.x - a.x, dy = b.y - a.y;
    const lengthSq = dx * dx + dy * dy;
    let split = -1, max = .32 ** 2;
    for (let i = start + 1; i < end; i++) {
      const x = points[i].x - a.x, y = points[i].y - a.y;
      const t = lengthSq ? Math.max(0, Math.min(1, (x * dx + y * dy) / lengthSq)) : 0;
      const distance = (x - dx * t) ** 2 + (y - dy * t) ** 2;
      if (distance > max) { split = i; max = distance; }
    }
    if (split === -1) result.push(a);
    else { arc(start, split); arc(split, end); }
  }
  points.push(points[0]);
  arc(0, points.length - 1);
  // Raster utne i pravoúhlý roh o půl pixelu. Dvě sousední přímky
  // protáhneme k průsečíku, jinak by vznikal třetí lesklý bok.
  for (let i = result.length - 1; i >= 0 && result.length > 4; i--) {
    const n = result.length;
    const a = result[i], b = result[(i + 1) % n];
    if (Math.hypot(a.x - b.x, a.y - b.y) > 2.4) continue;
    const p = result[(i + n - 1) % n], q = result[(i + 2) % n];
    const ux = a.x - p.x, uy = a.y - p.y, vx = q.x - b.x, vy = q.y - b.y;
    const u = Math.hypot(ux, uy), v = Math.hypot(vx, vy);
    const cross = ux * vy - uy * vx;
    if (Math.min(u, v) < 4 || Math.abs(cross) < u * v * .55) continue;
    const t = ((b.x - a.x) * vy - (b.y - a.y) * vx) / cross;
    const corner = { x: a.x + t * ux, y: a.y + t * uy };
    if (Math.abs(t) * u > 3 || Math.hypot(corner.x - b.x, corner.y - b.y) > 3) continue;
    result[i] = corner;
    result.splice((i + 1) % n, 1);
  }
  return result;
}

// Marching squares. Hrany číslujeme shora po směru hodinových ručiček.
// Každá dvojice vede obrys tak, aby plná plocha byla vždy napravo.
const paths = [
  [], [0, 3], [1, 0], [1, 3], [2, 1], [0, 3, 2, 1], [2, 0], [2, 3],
  [3, 2], [0, 2], [1, 0, 3, 2], [1, 2], [3, 1], [0, 1], [3, 0], [],
];

function trace({ data, width, height }: ImageData): Point[][] {
  const next = new Map<number, number>();
  const edges = [0, 3, 2 * width, 1];
  for (let y = 0; y < height - 1; y++) {
    for (let x = 0; x < width - 1; x++) {
      const pixel = y * width + x;
      const i = pixel * 4 + 3;
      const a = data[i], b = data[i + 4];
      const c = data[i + 4 * width + 4], d = data[i + 4 * width];
      const mask = (a >> 7) | ((b >> 7) << 1) | ((c >> 7) << 2) | ((d >> 7) << 3);
      if (mask === 0 || mask === 15) continue;
      const path = paths[mask];
      // Jedno číslo identifikuje průsečík i ve dvou sousedních buňkách.
      for (let j = 0; j < path.length; j += 2) {
        next.set(pixel * 2 + edges[path[j]], pixel * 2 + edges[path[j + 1]]);
      }
    }
  }

  const rings: Point[][] = [];
  for (const start of next.keys()) {
    const points: Point[] = [];
    let edge = start;
    do {
      const pixel = edge >> 1, vertical = edge & 1;
      const i = pixel * 4 + 3;
      const t = (127.5 - data[i]) / (data[i + (vertical ? 4 * width : 4)] - data[i]);
      points.push({
        x: pixel % width + .5 + (vertical ? 0 : t),
        y: Math.floor(pixel / width) + .5 + (vertical ? t : 0),
      });
      const following = next.get(edge);
      if (following === undefined) return []; // Oříznuté písmo netvoří uzavřenou plochu.
      next.delete(edge);
      edge = following;
    } while (edge !== start);
    const ring = simplify(points);
    if (ring.length >= 3) rings.push(ring);
  }
  return rings;
}

/** Volat po načtení písma. Obrysy leží v rovině nápisu, s osou Y dolů. */
export function textContours(text: string, fontFamily: string): Point[][] {
  if (!text.trim()) return [];
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  const font = `700 250px ${fontFamily}`;
  ctx.font = font;
  const m = ctx.measureText(text);
  const left = Math.ceil(m.actualBoundingBoxLeft);
  const top = Math.ceil(m.actualBoundingBoxAscent);
  const width = left + Math.ceil(m.actualBoundingBoxRight);
  const height = top + Math.ceil(m.actualBoundingBoxDescent);
  if (!(width > 0 && height > 0)) return [];
  const scale = Math.min(1, 3368 / width, 800 / height);
  canvas.width = Math.min(3400, Math.ceil(width * scale) + 32);
  canvas.height = Math.ceil(height * scale) + 32;
  ctx.font = font;
  ctx.setTransform(scale, 0, 0, scale, 16 + left * scale, 16 + top * scale);
  ctx.fillText(text, 0, 0);
  return trace(ctx.getImageData(0, 0, canvas.width, canvas.height));
}
