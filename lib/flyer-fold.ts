import type { FlyerFold } from "./flyer-order";

export type Pose = "flat" | "bent" | "closed";

// Poměr šířek pro náhled A4 zavinuté do C (100 + 100 + 97 mm).
// Přesný rozkres pro tisk určí až papír a konkrétní zpracování.
export function panels(fold: FlyerFold) {
  const count = fold === "bez" ? 1 : fold === "pul" ? 2 : 3;
  const width = 1 / (fold === "c" ? 2.97 : count);
  return { count, width };
}

export function angles(fold: FlyerFold, pose: Pose, reverse: boolean) {
  const shut = pose === "closed", bent = pose === "bent";
  const roll = fold === "c";
  return {
    left: shut ? 180 : bent ? 57 : 0,
    right: (roll ? -1 : 1) * (shut ? 180 : bent ? roll ? 49 : 57 : 0),
    yaw: (reverse ? 180 : 0) - (bent ? roll ? 5 : 22 : shut ? 10 : 0),
    pitch: bent ? -22 : shut ? -7 : 0,
    offset: shut && fold === "pul" ? -.25 : 0,
  };
}

type Angles = ReturnType<typeof angles>;
export function interpolate(start: Angles, end: Angles, elapsed: number, roll: boolean) {
  function mix(key: keyof Angles, delay = 0) {
    const t = Math.min(1, Math.max(0, (elapsed - delay) / 720));
    return start[key] + (end[key] - start[key]) * t * t * (3 - 2 * t);
  }
  // U zavinutí přiklopíme obálku až po vložení chlopně. Při otevření jde první obálka.
  return {
    left: mix("left", roll && end.left === 180 ? 340 : 0),
    right: mix("right", roll && start.left === 180 ? 340 : 0),
    yaw: mix("yaw"), pitch: mix("pitch"), offset: mix("offset"),
  };
}

const rad = Math.PI / 180;

/** Rovnoběžné promítání. Každý díl se otáčí kolem svislého ohybu.
 * Znaménko normály určuje viditelnou stranu, hloubka pořadí při překrytí.
 * Prohlížeč tak nemusí skládat vnořené 3D vrstvy ani zrcadlit text na rubu. */
export function projectSheet(fold: FlyerFold, frame: Angles, aspect: number) {
  const { count, width } = panels(fold);
  const yaw = frame.yaw * rad, pitch = frame.pitch * rad;
  const center = count === 1 ? 0 : width * 1.5 - .5 + frame.offset;
  const sin = Math.sin(pitch);

  function plane(id: "left" | "center" | "right", hinge: number, span: number, turn: number, lift: number) {
    const theta = yaw + turn * rad;
    const dx = Math.cos(theta), dz = -Math.sin(theta);
    const x = hinge * Math.cos(yaw) + span * dx / 2;
    const z = -hinge * Math.sin(yaw) + span * dz / 2 + lift * Math.cos(yaw);
    const side = dx < 0 ? -1 : 1;
    const size = Math.abs(span) || width;
    return {
      id, x, z, size, back: side < 0,
      a: Math.abs(dx), b: -sin * dz * side, d: Math.cos(pitch),
      y: -sin * z * aspect,
    };
  }
  const pieces = [plane("center", center, 0, 0, 0)];
  if (count > 1) pieces.push(plane("left", center - width / 2, -width, frame.left, .002));
  if (count === 3) pieces.push(plane("right", center + width / 2, 1 - width * 2, frame.right, fold === "c" ? .001 : -.001));

  // Při naklonění listu na jeho přehybech vystředíme celý náhled včetně krajů.
  const extent = pieces.flatMap(p => [p.y - p.b * aspect * p.size / 2, p.y + p.b * aspect * p.size / 2]);
  const mid = (Math.min(...extent) + Math.max(...extent)) / 2;
  for (const piece of pieces) piece.y -= mid;
  return pieces.sort((a, b) => a.z - b.z);
}
