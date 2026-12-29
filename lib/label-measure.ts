export type LabelMeasurement = {
  basis: "obvod" | "prumer";
  around: string;
  height: string;
  gap: string;
};

// Desetiny milimetru držíme jako celá čísla i při odčítání mezery.
function tenths(value: string) {
  return /^\d{1,4}([.,]\d)?$/.test(value) ? Math.round(Number(value.replace(",", ".")) * 10) : null;
}

export function labelMeasure({ basis, around, height, gap }: LabelMeasurement) {
  const size = tenths(around);
  const h = tenths(height);
  const space = tenths(gap);
  if (!size) return { field: "around", error: "Zadejte kladný rozměr v mm s nejvýše jedním desetinným místem." };
  if (!h) return { field: "height", error: "Zadejte výšku od 0,1 do 9 999,9 mm s nejvýše jedním desetinným místem." };
  if (space === null) return { field: "gap", error: "Zadejte mezeru od 0 mm s nejvýše jedním desetinným místem." };
  // Při měření průměru zaokrouhlujeme dolů, aby zbyla alespoň požadovaná mezera.
  const circumference = basis === "prumer" ? Math.floor(size * Math.PI) : size;
  const w = circumference - space;
  if (w <= 0) return { field: "gap", error: "Mezera musí být menší než obvod skla alespoň o 0,1 mm." };
  if (w > 99999) return { field: "around", error: "Šířka přesahuje 9 999,9 mm. Zkontrolujte průměr." };
  return {
    width: w / 10, height: h / 10, circumference: circumference / 10,
    href: `/tisk/samolepky-a-folie?etiketa=${w / 10}x${h / 10}#serie`,
  };
}

/** Rozměr z Průvodce. Počet a motivy se volí až na stránce samolepek. */
export function labelFromQuery(params: Pick<URLSearchParams, "getAll">) {
  const sizes = params.getAll("etiketa");
  if (sizes.length !== 1) return null;
  const parts = sizes[0].split("x");
  if (parts.length !== 2) return null;
  const [w, h] = parts.map(tenths);
  if (!w || !h) return null;
  return { width: String(w / 10).replace(".", ","), height: String(h / 10).replace(".", ",") };
}
