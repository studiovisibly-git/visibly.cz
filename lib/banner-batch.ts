import { bannerOrder, type BannerConfig } from "./banner-order";

export type BannerLine = { config: BannerConfig; branch: string };
export const MAX_BANNER_LINES = 15;
export const MAX_BRANCH_LENGTH = 48;

const places = { plot: "Na plot", fasada: "Na fasádu", leseni: "Na lešení" };
const materials = { plna: "plná plachta", sitovina: "síťovina", poradit: "materiál doporučit" };
const deliveries = { odber: "odběr v Opavě", doprava: "doprava", montaz: "doprava a montáž" };

function lineDetails({ place, material, finish, spacing, delivery, distance }: BannerConfig) {
  const mounting = finish === "tunel" ? "tunel na tyč" : finish === "poradit" ? "uchycení doporučit"
    : spacing === "poradit" ? "lem s oky (rozteč doporučit)" : `lem s oky (rozteč do ${spacing} cm)`;
  const parts = [places[place], materials[material], mounting, deliveries[delivery]];
  if (distance) parts.push(`čitelnost z ${distance} m`);
  return parts.join(" · ");
}

// U více velkých sérií se součet v mm² nemusí vejít do bezpečného celého čísla.
// Na setiny zaokrouhlujeme až celý náklad, stejně jako u jediné plachty.
function measure(value: bigint, unit: bigint) {
  if (value === 0n) return "0";
  if (value * 100n < unit) return "< 0,01";
  const hundredths = (value * 100n + unit / 2n) / unit;
  return (Number(hundredths) / 100).toLocaleString("cs-CZ", { maximumFractionDigits: 2 });
}

export function bannerBatch(lines: readonly BannerLine[]) {
  if (!Array.isArray(lines) || !lines.length || lines.length > MAX_BANNER_LINES) return null;
  const rows: { size: string; area: string; count: number; details: string }[] = [];
  const brief: string[] = [];
  let count = 0, areaMm2 = 0n, hemMm = 0n;

  for (const line of lines) {
    // Rozpis lze načíst i z úložiště prohlížeče. Neplatný řádek nikdy nevynecháme.
    if (!line || typeof line.branch !== "string" || line.branch.length > MAX_BRANCH_LENGTH ||
        /[\p{Cc}\p{Zl}\p{Zp}]/u.test(line.branch)) return null;
    const config: BannerConfig = line.config;
    if (!config || typeof config.width !== "string" || typeof config.height !== "string" ||
        typeof config.quantity !== "string") return null;
    const order = bannerOrder(config);
    if (!order) return null;
    const w = BigInt(Math.round(order.w * 10)), h = BigInt(Math.round(order.h * 10));
    const qty = BigInt(order.count);
    count += order.count;
    areaMm2 += w * h * qty;
    if (config.finish === "oka") hemMm += 2n * (w + h) * qty;

    const details = lineDetails(config);
    const branch = line.branch.trim() || (config.ostrava ? "Ostrava" : "");
    rows.push({ size: order.size, area: order.area, count: order.count, details });
    brief.push(`${rows.length}. ${branch ? branch + " · " : ""}${order.count} ks · ${order.size}\n${details}`);
  }

  const area = measure(areaMm2, 1_000_000n);
  const items = rows.length < 5 ? "položky" : "položek";
  const breakdown = brief.join("\n\n");
  const hasDelivery = lines.some(line => line.config.delivery !== "odber");
  return {
    count, area, hem: measure(hemMm, 1_000n), hasHem: hemMm > 0n, rows,
    breakdown,
    description: `Reklamní plachty celkem · ${count} ks · ${area} m²\n\n${breakdown}\n`,
    rozmer: rows.length === 1 ? rows[0].size : `${rows.length} ${items} · ${area} m² celkem`,
    pocet: String(count),
    question: "Co máme k plachtám vědět?",
    hint: (hasDelivery ? "Připište adresy k číslům položek. " : "") +
      (lines.some(line => line.config.finish === "tunel") ? "U tunelu pomůže průměr tyče a strana uchycení." :
        "Pokud se motivy liší, uveďte, který patří ke které položce."),
    files: "Vložte odkaz na tisková PDF nebo na složku s podklady. Soubory můžete poslat i v odpovědi na potvrzovací e-mail.",
  };
}
