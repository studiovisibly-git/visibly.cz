import {
  agencyArtwork, agencyCount, agencyDate, agencyDelivery, agencyDimension,
  agencyFinishes, agencyMaterials, agencyProducts, type AgencyOrder,
} from "./agency-order";
import { POPTAVKA_FIELD_LIMITS } from "./poptavka";

export type AgencyLine = AgencyOrder & { branch: string; installation?: boolean };
export const MAX_AGENCY_LINES = 30;
export const MAX_AGENCY_BRANCH = 36;

export function isAgencyBranch(value: unknown): value is string {
  return typeof value === "string" && value.length <= MAX_AGENCY_BRANCH &&
    value.normalize("NFC").length <= MAX_AGENCY_BRANCH && !/[\p{Cc}\p{Zl}\p{Zp}]/u.test(value);
}

function option(values: object, key: unknown) {
  return key === null || (typeof key === "string" && Object.hasOwn(values, key));
}

// Nehotová čísla lze po návratu opravit. Typy a návaznost voleb kontrolujeme
// i při čtení z úložiště, abychom do formuláře nepustili cizí údaje.
export function isAgencyDraft(lines: readonly AgencyLine[]) {
  if (!Array.isArray(lines) || !lines.length || lines.length > MAX_AGENCY_LINES) return false;
  for (const line of lines) {
    if (!line || !isAgencyBranch(line.branch) || (line.installation !== undefined && typeof line.installation !== "boolean")) return false;
    const { product, material, finish, artwork, delivery, date } = line as AgencyLine;
    if (!option(agencyProducts, product) ||
        !option(product ? agencyMaterials[product] : {}, material) ||
        !option(product ? agencyFinishes[product] : {}, finish) ||
        !option(agencyArtwork, artwork) || !option(agencyDelivery, delivery) ||
        typeof date !== "string" || (date !== "" && !agencyDate(date)) ||
        date !== lines[0].date || artwork !== lines[0].artwork || delivery !== lines[0].delivery ||
        ![line.width, line.height, line.quantity, line.motifs].every(value => typeof value === "string" && value.length <= 64)) {
      return false;
    }
  }
  return true;
}

// Celé mm² sčítáme přesně i pro velké série, před formátováním nezaokrouhlujeme.
function areaLabel(mm2: bigint) {
  const decimals = (mm2 % 1_000_000n).toString().padStart(6, "0").replace(/0+$/, "");
  return (mm2 / 1_000_000n).toLocaleString("cs-CZ") + (decimals ? "," + decimals : "");
}

export function agencyBatch(lines: readonly AgencyLine[]) {
  if (!isAgencyDraft(lines)) return null;
  let count = 0, mm2 = 0n;
  const rows = [];
  const { date, artwork, delivery } = lines[0];
  const shared = [artwork && agencyArtwork[artwork], delivery && agencyDelivery[delivery]].filter(Boolean).join(" · ");

  for (const line of lines) {
    const { product, material, finish, motifs } = line;
    const width = agencyDimension(line.width);
    const height = agencyDimension(line.height);
    const quantity = agencyCount(line.quantity);
    if (!product || !width || !height || !quantity || (motifs && (!agencyCount(motifs) || Number(motifs) > quantity))) return null;

    const rowArea = BigInt(width) * BigInt(height) * BigInt(quantity);
    count += quantity;
    mm2 += rowArea;
    const branch = line.branch.trim().normalize("NFC");
    const size = `${width} × ${height} mm`;
    const labels = [agencyProducts[product], material ? agencyMaterials[product][material] : "",
      finish ? agencyFinishes[product][finish] : ""];
    const details = [...labels, motifs && "Počet motivů " + motifs, line.installation && "S montáží"].filter(Boolean).join(" · ");
    const text: string = `${rows.length + 1}. ${branch ? branch + " · " : ""}${quantity} ks · ${size}\n${details}`;
    const shortMaterial = product === "plakaty" && material === "vylep" ? "Výlepový papír" : labels[1];
    const columns = [branch, quantity, width + "×" + height, motifs, line.installation ? "+" : "",
      labels[0], shortMaterial, labels[2]].join("\t");
    rows.push({ count: quantity, size, area: Number(rowArea) / 1e6, text, columns });
  }

  const label = areaLabel(mm2);
  const title = `Tisk pro agenturu · ${count} ks · ${label} m²`;
  const header = [title, shared].filter(Boolean).join("\n") + "\n\n";
  const breakdown = [shared, ...rows.map(row => row.text)].filter(Boolean).join("\n\n");
  let description = header + rows.map(row => row.text).join("\n\n");
  // Delší rozpis v e-mailu a obchodní evidenci převezme formát tabulky.
  // Každé pole má vlastní sloupec, oddělovače v názvech poboček nejsou přípustné.
  if (description.length > POPTAVKA_FIELD_LIMITS.popis - 500) {
    description = header + "Pobočka\tks\tš × v (mm)\tmotivů\tmontáž\tvýrobek\tmateriál\tdokončení\n" +
      rows.map(row => row.columns).join("\n");
  }
  if (description.length + 100 > POPTAVKA_FIELD_LIMITS.popis) return null;
  const items = rows.length === 1 ? "položka" : rows.length < 5 ? "položky" : "položek";
  return {
    count, area: Number(mm2) / 1e6, areaLabel: label, rows, breakdown, description,
    rozmer: rows.length === 1 ? rows[0].size : `${rows.length} ${items} · ${label} m² celkem`,
    pocet: String(count), termin: agencyDate(date) ?? "", priceList: false,
    question: "Co máme k zakázce vědět?",
    hint: delivery === "pobocky"
      ? "Připište pokyny k balení nebo předání. Přesné adresy můžete dodat později."
      : "Připište třeba čísla položek, které máme zabalit společně.",
    files: "Vložte odkaz na složku s podklady. Soubory pojmenujte podle položek rozpisu. Můžete je dodat i později.",
  };
}
