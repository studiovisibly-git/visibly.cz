export const guideFormats = ["A3", "A2", "A1", "A0"] as const;
export type GuideFormat = typeof guideFormats[number];

export function photoPixels(value: string) {
  // Číslo lze zkopírovat i s českými oddělovači tisíců.
  return /^(?:\d{1,6}|\d{1,3}[ \u00a0\u202f]\d{3})$/.test(value) ? Number(value.replace(/\s/g, "")) : 0;
}

/** Fotografie přes celou plochu po ořezu. Měřítko omezuje strana s méně pixely na mm. */
export function posterResolution(pxWidth: number, pxHeight: number, size: readonly [number, number], landscape: boolean) {
  if (!Number.isInteger(pxWidth) || !Number.isInteger(pxHeight) || pxWidth < 1 || pxHeight < 1) return null;
  const [short, long] = size;
  const [w, h] = landscape ? [long, short] : [short, long];
  const pixelsPerMm = Math.min(pxWidth / w, pxHeight / h);
  const cropWidth = Math.min(pxWidth, pxHeight * w / h);
  const cropHeight = Math.min(pxHeight, pxWidth * h / w);
  return {
    w, h, ppi: pixelsPerMm * 25.4,
    widthRatio: cropWidth / pxWidth, heightRatio: cropHeight / pxHeight,
    cropWidth: Math.round(cropWidth), cropHeight: Math.round(cropHeight),
  };
}

export function posterFormatHref(format: GuideFormat, landscape: boolean) {
  return `/tisk/plakaty?format=${format}&orientace=${landscape ? "sirka" : "vyska"}#formaty`;
}

/** Do konfigurátoru předáváme jen zvolený formát a orientaci, rozlišení zůstává u čtenáře. */
export function readPosterFormat(params: URLSearchParams) {
  const format = guideFormats.find(name => name === params.get("format"));
  const orientation = params.get("orientace");
  if (!format || params.getAll("format").length !== 1 || params.getAll("orientace").length !== 1 ||
      (orientation !== "sirka" && orientation !== "vyska")) return null;
  return { format, landscape: orientation === "sirka" };
}
