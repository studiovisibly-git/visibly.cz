export const bannerDistances = [5, 10, 20] as const;
export type BannerDistance = typeof bannerDistances[number];
export type BannerWidth = 200 | 400;

// Velikost H v kresbě i na zkušebním archu měříme od účaří po horní hranu.
// Stejný poměr výšky a vzdálenosti znamená stejný zorný úhel při pohledu zpředu.
export function bannerReading(width: BannerWidth, distance: BannerDistance, short: boolean) {
  const height = width / 2;
  const letter = width / (short ? 10 : 20);
  return {
    height, letter,
    smallTest: 5 * distance / letter,
    largeTest: 10 * distance / letter,
    href: `/tisk/bannery-a-plachty?sirka=${width}&vyska=${height}&vzdalenost=${distance}#cena`,
  };
}

type Params = Pick<URLSearchParams, "getAll">;

export function bannerDistance(params: Params) {
  const values = params.getAll("vzdalenost");
  return values.length === 1 ? bannerDistances.find(m => String(m) === values[0]) : undefined;
}

export function readBannerExample(params: Params) {
  const distance = bannerDistance(params);
  const widths = params.getAll("sirka");
  const heights = params.getAll("vyska");
  if (!distance || widths.length !== 1 || heights.length !== 1) return null;
  const width = widths[0], height = heights[0];
  return (width === "200" && height === "100") || (width === "400" && height === "200")
    ? { width, height, distance } : null;
}
