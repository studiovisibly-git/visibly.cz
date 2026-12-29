export const RENTAL_SLUG = "reklamni-plochy-opava";

const months = ["leden", "únor", "březen", "duben", "květen", "červen", "červenec", "srpen", "září", "říjen", "listopad", "prosinec"];
const extras = { navrh: "grafický návrh", tisk: "tisk", instalace: "instalaci" };
export type RentalExtra = keyof typeof extras;
type RentalOrder = { from: string; to: string; extras: RentalExtra[] };

function isMonth(value: string) {
  return typeof value === "string" && /^(?!0000)\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

/** Bez koncového měsíce poptáváme jen ten počáteční. */
export function rentalPeriod(from: string, to: string) {
  if (!isMonth(from) || (to !== "" && (!isMonth(to) || to < from))) return "";
  const month = (value: string) => months[Number(value.slice(5)) - 1];
  const start = month(from), year = from.slice(0, 4);
  if (!to || from === to) return `${start} ${year}`;
  const endYear = to.slice(0, 4);
  return year === endYear ? `${start}–${month(to)} ${year}` : `${start} ${year} – ${month(to)} ${endYear}`;
}

function selectedExtras(values: string[]) {
  return (Object.keys(extras) as RentalExtra[]).filter(key => values.includes(key));
}

export function rentalUrl(order: RentalOrder | null) {
  const params = new URLSearchParams({ sluzba: RENTAL_SLUG });
  if (order && rentalPeriod(order.from, order.to)) {
    params.set("od", order.from);
    if (order.to && order.to !== order.from) params.set("do", order.to);
  }
  const selected = Array.isArray(order?.extras) ? selectedExtras(order.extras) : [];
  if (selected.length) params.set("doplnky", selected.join(","));
  return `/kontakt?${params}#poptavka`;
}

export function rentalFields(params: Pick<URLSearchParams, "get" | "getAll" | "keys">) {
  if (params.get("sluzba") !== RENTAL_SLUG) return null;
  for (const key of params.keys()) {
    if (/^(utm_|gclid$|fbclid$)/.test(key)) continue;
    if (!["sluzba", "od", "do", "doplnky"].includes(key) || params.getAll(key).length !== 1) return null;
  }

  const values = (params.get("doplnky") ?? "").split(",");
  const selected = selectedExtras(values);
  let description = "Prosím o ověření dostupnosti a ceny pronájmu reklamních ploch na Těšínské v Opavě naproti zimnímu stadionu.\n";
  if (selected.length === values.length) {
    const labels = selected.map(key => extras[key]);
    const list = labels.length === 1 ? labels[0] : labels.slice(0, -1).join(", ") + " a " + labels.at(-1);
    description += `Do nabídky prosím zahrňte i ${list}.\n`;
  }
  return {
    description,
    termin: rentalPeriod(params.get("od") ?? "", params.get("do") ?? ""),
    question: "Co máme zahrnout do nabídky pronájmu?",
    hint: "Zadání můžete upravit. Připište, co chcete propagovat a jestli už máte grafiku.",
    files: "K ověření volného termínu grafiku nepotřebujeme. Můžete ji poslat později v odpovědi na potvrzovací e-mail.",
  };
}
