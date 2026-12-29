import type { TextileItem } from "@/lib/textile-selection";

export const textileQuantityPattern = "[1-9][0-9]{0,4}";
const validCount = new RegExp("^" + textileQuantityPattern + "$");

export function invalidTextileQuantity(quantity: string) {
  return quantity !== "" && !validCount.test(quantity);
}

/** Jedna varianta na řádek, včetně údajů, které k ní patří. */
export function selectedModels(items: readonly TextileItem[]) {
  return items.map(({ name, code, colorName, color, quantity, sizes }) => [
    `${name}, kód ${code}`,
    colorName ? `barva ${colorName} (${color})` : `barva ${color}`,
    quantity && `${quantity} ks`,
    sizes.trim() && `velikosti ${sizes.trim()}`,
  ].filter(Boolean).join(", ")).join("\n");
}
