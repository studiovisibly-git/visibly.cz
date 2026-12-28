import type { LetterOrder } from "@/lib/letter-order";
import { textContours, type Point } from "./contours";

export type Finish = {
  material: NonNullable<LetterOrder["material"]>;
  surface: NonNullable<LetterOrder["surface"]>;
  depth: number;
  light: "ano" | "ne";
};
export type View = { yaw: number; pitch: number };
type Context = CanvasRenderingContext2D;
type Project = (x: number, y: number, z?: number) => Point;
type Edge = { a: Point; b: Point; nx: number; ny: number };

const rad = Math.PI / 180;
const palette = {
  hlinik: { face: ["#7d512d", "#d4974d", "#ffe4a0", "#fff3c9", "#d39a55", "#ac7134", "#efbd70"], side: [160, 104, 49] },
  pvc: { face: ["#112622", "#143f37", "#1a443d", "#29564d", "#153d37", "#0c2e28", "#123a32"], side: [31, 57, 48] },
  plexi: { face: ["#9da19f", "#e7e8e7", "#ffffff", "#ffffff", "#dadcd9", "#c5cbc9", "#ffffff"], side: [142, 149, 151] },
};

function polygon(path: Path2D, ring: Point[]) {
  path.moveTo(ring[0].x, ring[0].y);
  for (let i = 1; i < ring.length; i++) path.lineTo(ring[i].x, ring[i].y);
  path.closePath();
}

function mesh(name: string, family: string) {
  const paths = textContours(name, family);
  const pts = paths.flat();
  if (!pts.length) return null;
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  const left = Math.min(...xs), top = Math.min(...ys);
  const w = Math.max(...xs) - left, h = Math.max(...ys) - top;
  // Samotný vzorek se vejde do metrového pole. Rozměr zákazníka patří do zadání.
  const scale = Math.min(1000 / w, 315 / h);
  for (const p of pts) {
    p.x = (p.x - left - w / 2) * scale;
    p.y = (p.y - top - h / 2) * scale;
  }
  const edges: Edge[] = [];
  for (const ring of paths) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length];
      const dx = b.x - a.x, dy = b.y - a.y;
      const length = Math.hypot(dx, dy);
      if (length) edges.push({ a, b, nx: dy / length, ny: -dx / length });
    });
  }
  return { paths, edges, w: w * scale, h: h * scale };
}

function camera(canvas: HTMLCanvasElement, view: View, w: number, h: number, zFront: number) {
  const { width, height } = canvas;
  const pixelRatio = height / Math.max(1, canvas.clientHeight);
  const a = view.yaw * rad, b = view.pitch * rad, distance = 2200;
  const s = Math.sin(a), c = Math.cos(a), t = Math.sin(b), u = Math.cos(b);
  const eye = { x: s * u * distance, y: t * distance, z: c * u * distance };
  // Perspektivní projekce. Kamera obíhá střed slova, písmena zůstávají na stěně.
  let focal = distance, originX = 0, originY = 0;
  function project(x: number, y: number, z = 0) {
    const d = s * x + c * z;
    const k = focal / Math.max(distance - d * u - y * t, 1);
    return { x: originX + (x * c - z * s) * k, y: originY + (y * u - d * t) * k };
  }
  const corners: Point[] = [];
  for (const x of [-w / 2, w / 2]) for (const y of [-h / 2, h / 2]) {
    corners.push(project(x, y), project(x, y, zFront));
  }
  const xs = corners.map(p => p.x), ys = corners.map(p => p.y);
  const l = Math.min(...xs), r = Math.max(...xs), top = Math.min(...ys), bottom = Math.max(...ys);
  // Tlačítka mají pevnou výšku v CSS pixelech. I na nízkém displeji ponecháme
  // zespodu místo pro celou řadu ovladačů, shora pro diakritiku a světlo.
  const available = Math.min(height * .59, height - 90 * pixelRatio);
  const zoom = Math.min(width * .81 / (r - l), available / (bottom - top), width / 645);
  focal *= zoom;
  originX = (width - (l + r) * zoom) / 2;
  originY = (height - (top + bottom) * zoom) / 2 - 29 * pixelRatio;
  return { project, eye, zoom };
}

// Jemné zrno omítky a podélná kresba dřeva. Textury vytváříme jen jednou.
function texture(ctx: Context, wood: boolean) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 256;
  const c = tile.getContext("2d")!;
  const pixels = c.createImageData(256, 256);
  let seed = 173;
  const sample = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let x = 0; x < 256; x++) {
    const line = sample();
    for (let y = 0; y < 256; y++) {
      const off = (x + y * 256) * 4;
      const n = wood ? line * .73 + sample() * .27 : sample();
      pixels.data[off] = pixels.data[off + 1] = pixels.data[off + 2] = n > .49 ? 255 : 0;
      pixels.data[off + 3] = Math.abs(n - .5) * (wood ? 88 : 44);
    }
  }
  c.putImageData(pixels, 0, 0);
  return ctx.createPattern(tile, "repeat")!;
}

function wall(ctx: Context, surface: Finish["surface"], project: Project, yaw: number, grain: CanvasPattern, wood: CanvasPattern) {
  const { width, height } = ctx.canvas;
  const plaster = surface === "stena", slats = surface === "lamely";
  const g = ctx.createLinearGradient(0, 0, width * .73, height);
  g.addColorStop(0, plaster ? "#faf6ec" : slats ? "#352319" : "#96958f");
  g.addColorStop(.51, plaster ? "#e4ded2" : slats ? "#211911" : "#757774");
  g.addColorStop(1, plaster ? "#afa599" : slats ? "#1c1411" : "#363936");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
  function panel(x: number, y: number, w: number, h: number, z1: number, z2: number) {
    const path = new Path2D();
    polygon(path, [project(x,y,z1),project(x+w,y,z2),project(x+w,y+h,z2),project(x,y+h,z1)]);
    return path;
  }
  const grooves = new Path2D();
  if (slats) {
    const order = yaw < 0 ? -1 : 1;
    for (let i = -96; i <= 96; i++) {
      const x = i * 86 * order - 32;
      const l = project(x, 0), r = project(x + 64, 0);
      if (l.x > width * 1.4 || r.x < -width * .4) continue;
      const edgeX = yaw < 0 ? x : x + 64;
      ctx.fillStyle = yaw < 0 ? "#925b35" : "#5c3723";
      ctx.fill(panel(edgeX, -3200, 0, 6400, -23, 0));
      const plank = panel(x, -3200, 64, 6400, 0, 0);
      grooves.addPath(panel(x+64, -3200, 22, 6400, 0, 0));
      // Přechod napříč lamelou musí být kolmý na její promítnutou svislou hranu.
      const along = project(x, 20);
      const slope = (along.x - l.x) / (along.y - l.y);
      const span = (r.x - l.x - slope * (r.y - l.y)) / (1 + slope * slope);
      const strip = ctx.createLinearGradient(l.x, l.y, l.x + span, l.y - span * slope);
      strip.addColorStop(0, "#ffe2a9");
      strip.addColorStop(.036, "#dcac74");
      strip.addColorStop(.42, i % 3 ? "#c48c58" : "#bb8148");
      strip.addColorStop(.965, "#b47a45");
      strip.addColorStop(1, "#7b4827");
      ctx.fillStyle = strip;
      ctx.fill(plank);
    }
    ctx.fillStyle = wood;
    ctx.fillRect(0, 0, width, height);
  } else if (!plaster) {
    for (let i = -4; i <= 4; i++) {
      const x = i * 1240 - 480;
      for (let j = -2; j < 3; j++) {
        const y = j * 560 - 265;
        ctx.fillStyle = "rgba(255,255,255,.32)";
        ctx.fill(panel(x+2, y+2, 1240, 560, 0, 0));
        ctx.fillStyle = "rgba(10,12,11,.32)";
        ctx.fill(panel(x, y, 1240, 560, 0, 0));
        ctx.fillStyle = g;
        ctx.fill(panel(x+4, y+4, 1236, 556, 0, 0));
      }
    }
  }
  const light = ctx.createLinearGradient(0, 0, width, height * .72);
  for (const [k,v] of [[0,.16],[.09,.12],[.2,0],[.43,0],[.55,.085],[.72,.05],[1,.23]]) {
    light.addColorStop(k, `rgba(35,21,10,${v})`);
  }
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = grain;
  ctx.fillRect(0, 0, width, height);
  return grooves;
}

/** Projekce uzavřených čel a každé boční plochy zvlášť, včetně otvorů uvnitř znaků. */
export function createScene(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return null;
  const grain = texture(ctx, false), wood = texture(ctx, true);
  let shape: ReturnType<typeof mesh> = null;
  let previous = "";
  return (name: string, finish: Finish, view: View, brightness: number) => {
    const word = name.trim() || "FORMA";
    const family = getComputedStyle(canvas).fontFamily;
    if (previous !== word || !shape) {
      shape = mesh(word, family) ?? mesh("FORMA", family);
      previous = word;
    }
    if (!shape) return;
    const { width, height } = canvas;
    const { paths, edges, w, h } = shape;
    const { material, surface, depth } = finish;
    const gap = 2 + brightness * 23;
    const front = depth + gap;
    const { project, eye, zoom } = camera(canvas, view, w, h, front);
    const metal = material === "hlinik", acrylic = material === "plexi";
    const finishColor = palette[material];
    const grooves = wall(ctx, surface, project, view.yaw, grain, wood);
    ctx.fillStyle = `rgba(9,13,22,${brightness * .83})`;
    ctx.fillRect(0, 0, width, height);

    function face(z: number, dx = 0, dy = 0) {
      const path = new Path2D();
      for (const ring of paths) polygon(path, ring.map(p => project(p.x + dx, p.y + dy, z)));
      return path;
    }
    const base = face(0);
    const cap = face(front);
    ctx.save();
    // Stín na zdi se prodlužuje s hloubkou. Okolní světlo změkčuje jeho vzdálený okraj.
    // Mimo záběr posuneme zdroj, na stěně zůstane jen jeho měkký stín či záře.
    const shadowsOnly = () => {
      ctx.translate(width * 2, 0);
      ctx.shadowOffsetX = -width * 2;
      ctx.fillStyle = "#fff";
    };
    shadowsOnly();
    const shade = (path: Path2D, color: string, blur: number) => {
      ctx.shadowBlur = blur * zoom;
      ctx.shadowColor = color;
      ctx.fill(path);
    };
    shade(base, "#20160b99", 10 + gap);
    shade(face(0, front * .15, front * .28), "#27180945", front * .54);
    shade(face(0, front * .3, front * .58), "#24160969", front * .32);
    ctx.restore();
    if (brightness > 0) {
      ctx.save();
      ctx.globalAlpha = brightness;
      ctx.globalCompositeOperation = "lighter";
      shadowsOnly();
      shade(base, "#ffa54e", 118);
      shade(base, "#ffb05b", 65);
      shade(base, "#ffda99", 36);
      shade(base, "#ffedc5", 21);
      ctx.restore();
      ctx.fillStyle = `rgba(20,10,5,${brightness * .54})`;
      ctx.fill(grooves);
    }

    // Řazení bočních stěn od zadních k předním a ořez odvrácených stran.
    const visible = edges.filter(({ a, nx, ny }) => (eye.x - a.x) * nx + (eye.y - a.y) * ny > 0);
    const distance = ({ a, b }: Edge) => (a.x + b.x) * eye.x + (a.y + b.y) * eye.y;
    visible.sort((a, b) => distance(a) - distance(b));
    ctx.lineJoin = "round";
    const angleOfLight = view.yaw * rad - .7;
    for (const { a, b, nx, ny } of visible) {
      const side = new Path2D();
      const p = project(a.x, a.y, gap), q = project(a.x, a.y, front);
      polygon(side, [p, project(b.x,b.y,gap), project(b.x,b.y,front), q]);
      const diffuse = Math.max(0, -nx * .58 - ny * .81);
      const glint = Math.max(0, nx * Math.sin(angleOfLight) - ny * Math.cos(angleOfLight));
      const luminance = .51 + diffuse * .65 + (metal ? Math.pow(glint, 10) * .29 : 0);
      const tint = (k: number) => `rgb(${finishColor.side.map(v => Math.round(v * luminance * k)).join(",")})`;
      const paint = ctx.createLinearGradient(p.x, p.y, q.x, q.y);
      paint.addColorStop(0, tint(.62 + brightness * .45));
      paint.addColorStop(.6, tint(1));
      paint.addColorStop(.98, tint(1.16));
      paint.addColorStop(1, tint(1.43));
      ctx.lineWidth = .85;
      ctx.fillStyle = ctx.strokeStyle = paint;
      ctx.fill(side);
      ctx.stroke(side);
    }
    const angle = view.yaw * rad;
    const x = width * (.32 + Math.sin(angle) * .17);
    const reflection = ctx.createLinearGradient(x - width * .45, height * .3, x + width * .56, height * .8);
    finishColor.face.forEach((color, i) => reflection.addColorStop([0,.17,.35,.4,.58,.77,1][i],color));
    ctx.fillStyle = reflection;
    ctx.fill(cap);
    ctx.save();
    ctx.clip(cap);
    ctx.globalAlpha = metal ? .62 : .18;
    ctx.fillStyle = grain;
    ctx.fillRect(0, 0, width, height);
    ctx.globalAlpha = 1;
    if (brightness > 0) {
      ctx.fillStyle = `rgba(10,13,20,${brightness * (acrylic ? .21 : .52)})`;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.restore();
    const rim = ctx.createLinearGradient(0, height * .27, 0, height * .72);
    rim.addColorStop(0, metal ? "#fff2c6" : "#ffffffbc");
    rim.addColorStop(.62, "#ffffff66");
    rim.addColorStop(1, "#130e0944");
    ctx.strokeStyle = rim;
    ctx.lineWidth = Math.max(.7, zoom * 1.65);
    ctx.stroke(cap);
  };
}
