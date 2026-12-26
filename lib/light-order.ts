export const LIGHT_SLUG = "svetelna-reklama";

export const lightKinds = {
  pismena: "Prosvětlená písmena",
  podsviceni: "Podsvícená písmena",
  box: "Světelný box",
} as const;
export type LightKind = keyof typeof lightKinds;

function isLightKind(value: string): value is LightKind {
  return Object.hasOwn(lightKinds, value);
}

/** Přepnutí dne a noci je součástí ukázky. Do poptávky patří jen vybrané provedení. */
export function lightInquiryUrl(kind: LightKind | null) {
  const query = new URLSearchParams({ sluzba: LIGHT_SLUG });
  if (kind !== null && isLightKind(kind)) query.set("svetlo", kind);
  return `/kontakt?${query}#poptavka`;
}

export function lightFields(params: Pick<URLSearchParams, "get" | "getAll" | "has">) {
  if (params.get("sluzba") !== LIGHT_SLUG ||
      ["sluzba", "svetlo"].some(key => params.getAll(key).length > 1) ||
      ["produkt", "vyber", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti"].some(key => params.has(key))) return null;

  const kind = params.get("svetlo");
  if (kind !== null && !isLightKind(kind)) return null;
  return {
    description: kind ? `${lightKinds[kind]}\n` : "",
    question: kind === "box" ? "Kam přijde světelný box?" :
      kind ? "Kam připevníme písmena?" : "Kam chcete umístit světelnou reklamu?",
    hint: "Napište město, místo montáže a přibližnou výšku nad zemí. Pokud víte, z čeho je podklad a jestli je na místě přívod elektřiny, připište to.",
    files: "Vyfoťte místo z ulice, ideálně ze stejného úhlu ve dne i po setmění. Vložte odkaz na fotky nebo je přiložte k odpovědi na potvrzovací e-mail.",
  };
}
