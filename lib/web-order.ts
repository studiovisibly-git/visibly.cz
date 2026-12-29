export const WEB_SLUG = "webdesign";

export const webKinds = {
  vizitka: "Webová vizitka",
  firemni: "Firemní web",
  redesign: "Redesign",
  udalost: "Web pro událost",
} as const;

export const webOptions = {
  texty: "Texty",
  fotky: "Fotografie",
  identita: "Vizuální identita",
  sprava: "Správa webu",
  jazyky: "Další jazyky",
} as const;

export type WebKind = keyof typeof webKinds;
export type WebOption = keyof typeof webOptions;
export type WebOrder = { kind: WebKind | null; pages: number | null; options: WebOption[] };

const optionOrder = Object.keys(webOptions) as WebOption[];
const isKind = (key: string): key is WebKind => typeof key === "string" && Object.hasOwn(webKinds, key);
const isOption = (key: string): key is WebOption => typeof key === "string" && Object.hasOwn(webOptions, key);

/** Volný text a adresu původního webu vyplní zákazník až v kontaktu. */
export function webInquiryUrl({ kind, pages, options }: WebOrder): string {
  const query = new URLSearchParams({ sluzba: WEB_SLUG });
  if ((kind === null || isKind(kind)) &&
      (pages === null || (Number.isInteger(pages) && pages >= 1 && pages <= 99)) &&
      options.every(isOption)) {
    if (kind) query.set("web", kind);
    if (pages) query.set("stranek", String(pages));
    if (options.length) query.set("doplnky", optionOrder.filter(key => options.includes(key)).join(","));
  }
  return `/kontakt?${query}#poptavka`;
}

const guidance = {
  vizitka: {
    question: "Co se má člověk dozvědět na první pohled?",
    hint: "Napište, co nabízíte, kde působíte a jak vás má zákazník kontaktovat.",
  },
  firemni: {
    question: "Co mají zákazníci na webu vyřídit?",
    hint: "Které služby jim chcete ukázat? Napište, jestli si mají třeba domluvit schůzku nebo poslat poptávku.",
  },
  redesign: {
    question: "Co chcete na současném webu změnit?",
    hint: "Napište, co dnes zákazníci těžko hledají a co naopak funguje a chcete zachovat.",
  },
  udalost: {
    question: "Jakou akci chystáte a pro koho?",
    hint: "Připište datum akce a co mají hosté na webu vyřídit. Třeba potvrdit účast nebo si vybrat jídlo.",
  },
  poradit: {
    question: "Co má web umět?",
    hint: "Napište, koho chcete oslovit a co má návštěvník na webu udělat. Rozsah navrhneme společně.",
  },
};

export function webFields(params: Pick<URLSearchParams, "get" | "getAll" | "keys">) {
  if (params.get("sluzba") !== WEB_SLUG) return null;
  for (const key of params.keys()) {
    if (/^(utm_|gclid$|fbclid$)/.test(key)) continue;
    if (!["sluzba", "web", "stranek", "doplnky"].includes(key) || params.getAll(key).length !== 1) return null;
  }
  const kind = params.get("web");
  const pages = params.get("stranek");
  const options = params.get("doplnky")?.split(",") ?? [];
  if (kind !== null && !isKind(kind)) return null;
  if (pages !== null && !/^[1-9]\d?$/.test(pages)) return null;
  if (options.length > optionOrder.length || !options.every(isOption) || new Set(options).size !== options.length) return null;

  const extras = optionOrder.filter(key => options.includes(key)).map(key => webOptions[key].toLowerCase());
  let description = kind ? webKinds[kind] + "\n" : "";
  if (pages) description += `Přibližný počet stránek – ${pages}\n`;
  if (extras.length) description += `Další služby – ${extras.join(", ")}\n`;
  const files = kind === "redesign"
    ? "Vložte odkaz na současný web. Pokud máte poznámky k jednotlivým stránkám, můžete je přiložit k odpovědi na potvrzovací e-mail."
    : "Máte už texty, fotky nebo logo? Vložte odkaz na složku nebo soubory přiložte k odpovědi na potvrzovací e-mail.";
  return { ...guidance[kind ?? "poradit"], description, files };
}
