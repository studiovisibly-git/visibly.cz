import { cutCount, cutInquiryUrl, cutSize } from "./cut-order";
import { millimetres, stickerCount, stickerOrder } from "./sticker-order";

export type PlotterMode = "obrys" | "napis";
export type PlotterOrder = { width: string; height: string; count: string };

// Každý výrobek drží vlastní rozměry v jednotkách cílového konfigurátoru.
export const plotterSamples: Record<PlotterMode, PlotterOrder> = {
  obrys: { width: "80", height: "60", count: "100" },
  napis: { width: "80", height: "20", count: "1" },
};

export function plotterFields(mode: PlotterMode, order: PlotterOrder) {
  const size = mode === "obrys" ? millimetres : cutSize;
  return {
    width: size(order.width),
    height: size(order.height),
    count: mode === "obrys" ? stickerCount(order.count, "pieces") : cutCount(order.count),
  };
}

export function plotterHref(mode: PlotterMode, order: PlotterOrder) {
  const { width, height, count } = plotterFields(mode, order);
  if (!width || !height || !count) return null;
  const query = new URLSearchParams({ plotr: mode, sirka: String(width), vyska: String(height), pocet: String(count) });
  return mode === "obrys"
    ? "/tisk/samolepky-a-folie?" + query + "#serie"
    : "/polepy/rezana-grafika?" + query + "#cena";
}

// Spodní tlačítko a plovoucí poptávka musí respektovat stejnou volbu jako ukázka.
export function plotterInquiry(mode: PlotterMode, order: PlotterOrder) {
  if (!plotterHref(mode, order)) return "#moznosti";
  return mode === "obrys"
    ? stickerOrder("obrys", order.width, order.height, order.count, "1")?.href ?? "#moznosti"
    : cutInquiryUrl({ ...order, motif: "napis", surface: null, color: null, install: null });
}

export function readPlotter(params: URLSearchParams, mode: PlotterMode): PlotterOrder | null {
  if (params.get("plotr") !== mode ||
      ["plotr", "sirka", "vyska", "pocet"].some(key => params.getAll(key).length !== 1) ||
      ["etiketa", "vyrez", "qr", "motivy", "naklady", "tvar", "motiv"].some(key => params.has(key))) return null;
  const { width, height, count } = plotterFields(mode, {
    width: params.get("sirka") ?? "", height: params.get("vyska") ?? "", count: params.get("pocet") ?? "",
  });
  if (!width || !height || !count) return null;
  return { width: String(width).replace(".", ","), height: String(height).replace(".", ","), count: String(count) };
}
