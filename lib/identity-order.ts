export const IDENTITY_SLUG = "navrh-loga-a-vizualni-identity";

export const identityScopes = {
  prekresleni: "Překreslení loga",
  logo: "Nové logo",
  identita: "Vizuální identita",
} as const;

export const identityUses = {
  tiskoviny: "Vizitky a tiskoviny",
  auta: "Auta",
  oznaceni: "Výloha nebo cedule",
  textil: "Textil",
  web: "Web",
} as const;

export type IdentityScope = keyof typeof identityScopes;
export type IdentityUse = keyof typeof identityUses;
const useOrder = Object.keys(identityUses) as IdentityUse[];

function isScope(value: string): value is IdentityScope {
  return Object.hasOwn(identityScopes, value);
}

function isUse(value: string): value is IdentityUse {
  return Object.hasOwn(identityUses, value);
}

/** Pořadí v odkazu i zadání zůstává stejné bez ohledu na pořadí kliknutí. */
export function identityInquiryUrl(scope: IdentityScope | null, uses: readonly IdentityUse[] = []) {
  const query = new URLSearchParams({ sluzba: IDENTITY_SLUG });
  if ((scope === null || isScope(scope)) && uses.every(isUse)) {
    if (scope) query.set("zadani", scope);
    if (uses.length) query.set("pouziti", useOrder.filter(id => uses.includes(id)).join(","));
  }
  return `/kontakt?${query}#poptavka`;
}

const guidance = {
  prekresleni: {
    question: "Co máme při překreslení zachovat?",
    hint: "Napište název firmy, obor a jestli chcete logo jen převést do křivek, nebo také upravit písmo či barvy.",
    files: "Pošlete původní logo v nejlepší kvalitě, kterou máte. Stačí i fotka staré vizitky. Soubor můžete přiložit k odpovědi na potvrzovací e-mail.",
  },
  logo: {
    question: "Jak se vaše značka jmenuje a co děláte?",
    hint: "Napište přesné znění názvu, koho chcete oslovit a podle čeho vás zákazníci poznají.",
    files: "Máte skicu nebo fotku místa, kam logo přijde? Vložte odkaz nebo soubor přiložte k odpovědi na potvrzovací e-mail.",
  },
  identita: {
    question: "Co už pro svou značku máte a co potřebujete navrhnout?",
    hint: "Představte nám firmu a její zákazníky. Napište, které prvky značky chcete zachovat a co budete potřebovat jako první.",
    files: "Pomůže nám odkaz na váš web nebo ukázky dosavadních tiskovin. Podklady můžete přiložit i k odpovědi na potvrzovací e-mail.",
  },
  poradit: {
    question: "Co pro svou značku potřebujete?",
    hint: "Napište název firmy, obor a jestli už nějaké logo máte. S výběrem rozsahu vám poradíme.",
    files: "Pokud už máte logo nebo web, přidejte odkaz. Podklady můžete přiložit i k odpovědi na potvrzovací e-mail.",
  },
};

/** Text zadání sestavujeme pouze ze známých voleb, nikdy z volného textu v URL. */
export function identityFields(params: Pick<URLSearchParams, "get" | "getAll" | "has">) {
  if (params.get("sluzba") !== IDENTITY_SLUG ||
      ["sluzba", "zadani", "pouziti"].some(key => params.getAll(key).length > 1) ||
      ["produkt", "vyber", "realizace", "misto", "polep", "rozsah"].some(key => params.has(key))) return null;

  const scope = params.get("zadani");
  if (scope !== null && !isScope(scope)) return null;
  const uses = params.get("pouziti")?.split(",") ?? [];
  if (uses.length > useOrder.length || !uses.every(isUse) || new Set(uses).size !== uses.length) return null;

  const copy = guidance[scope ?? "poradit"];
  const selected = useOrder.filter(id => uses.includes(id));
  const applications = selected.map(id => identityUses[id].toLowerCase()).join(", ");
  const description = (scope ? `${identityScopes[scope]}\n` : "") + (applications ? `Použití – ${applications}\n` : "");
  const hint = applications ? copy.hint : `${copy.hint} Kde budete logo používat?`;
  return { ...copy, hint, description };
}
