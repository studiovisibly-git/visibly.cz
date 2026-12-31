import { bannerDistance, bannerDistances, readBannerExample, type BannerDistance } from "./banner-reading";
import { bannerSize } from "./print-size";

const places = { plot: "na plot", fasada: "na fasádu", leseni: "na lešení" };
const materials = {
  plna: "Plná bannerovina.",
  sitovina: "Síťovina (mesh).",
  poradit: "Materiál si nechám doporučit.",
};
const finishes = {
  oka: "Zpevněný lem s oky po celém obvodu.",
  tunel: "Tunel na tyč.",
  poradit: "Prosím o doporučení, jak plachtu uchytit.",
};
const deliveries = {
  odber: "Osobní odběr v Opavě.",
  doprava: "Prosím o nacenění dopravy.",
  montaz: "Prosím o nacenění dopravy i montáže.",
};
const spacings = ["25", "50", "poradit"] as const;

export type BannerConfig = {
  width: string;
  height: string;
  quantity: string;
  place: keyof typeof places;
  material: keyof typeof materials;
  finish: keyof typeof finishes;
  spacing: typeof spacings[number];
  delivery: keyof typeof deliveries;
  ostrava: boolean;
  distance?: BannerDistance;
};

export const defaultBanner: BannerConfig = {
  width: "200", height: "100", quantity: "1", place: "plot",
  material: "plna", finish: "oka", spacing: "50", delivery: "odber", ostrava: false,
};

function known<T extends string>(labels: Record<T, string>, value: unknown): value is T {
  return typeof value === "string" && Object.hasOwn(labels, value);
}

function bannerParams(config: BannerConfig) {
  const { width, height, quantity, place, material, finish, spacing, delivery, distance, ostrava } = config;
  const query = new URLSearchParams({
    sirka: width, vyska: height, pocet: quantity, umisteni: place,
    material, uchyceni: finish, predani: delivery,
  });
  if (finish === "oka") query.set("roztec", spacing);
  if (ostrava) query.set("mesto", "ostrava");
  if (distance) query.set("vzdalenost", String(distance));
  return query;
}

export function bannerConfigHref(config: BannerConfig) {
  return `/tisk/bannery-a-plachty?${bannerParams(config)}#cena`;
}

export const ostravaBannerHref = bannerConfigHref({
  ...defaultBanner, width: "300", quantity: "2", delivery: "montaz", ostrava: true, spacing: "poradit",
});

export function bannerOrder(config: BannerConfig) {
  const { width, height, quantity, place, material, finish, spacing, delivery, distance, ostrava } = config;
  if (!known(places, place) || !known(materials, material) || !known(finishes, finish) ||
      !known(deliveries, delivery) || !spacings.includes(spacing) || typeof ostrava !== "boolean" ||
      (distance !== undefined && !bannerDistances.includes(distance))) return null;
  const size = bannerSize(width, height, quantity);
  if (!size) return null;
  const params = bannerParams({ ...config, width: String(size.w), height: String(size.h), quantity: String(size.count) });
  // Orientačně jedno oko v každém rohu, mezi rohy stejné rozestupy nejvýše podle volby.
  const eyelets = finish === "oka" && spacing !== "poradit"
    ? 2 * (Math.ceil(size.w / Number(spacing)) + Math.ceil(size.h / Number(spacing))) : null;
  return { ...size, eyelets, href: `/kontakt?sluzba=bannery-a-plachty&${params}#poptavka` };
}

type Params = Pick<URLSearchParams, "getAll" | "has">;
const optionKeys = ["umisteni", "material", "uchyceni", "roztec", "predani", "mesto"];

function single(params: Params, key: string) {
  const values = params.getAll(key);
  return values.length === 1 ? values[0] : "";
}

/** Tytéž volby přečte konfigurátor z ukázky i kontaktní formulář z hotového zadání. */
function readSelection(params: Params): BannerConfig | null {
  const width = single(params, "sirka"), height = single(params, "vyska"), quantity = single(params, "pocet");
  const place = single(params, "umisteni"), material = single(params, "material");
  const finish = single(params, "uchyceni"), delivery = single(params, "predani");
  const requestedSpacing = single(params, "roztec");
  const spacing = spacings.find(value => value === requestedSpacing);
  const distance = bannerDistance(params);
  const ostrava = single(params, "mesto") === "ostrava";
  if (!known(places, place) || !known(materials, material) || !known(finishes, finish) ||
      !known(deliveries, delivery) || (finish === "oka" ? !spacing : params.has("roztec")) ||
      (params.has("mesto") && !ostrava) || (params.has("vzdalenost") && !distance)) return null;
  return { width, height, quantity, place, material, finish, delivery, spacing: spacing ?? "poradit", ostrava, distance };
}

export function readBannerConfig(params: Params): BannerConfig | null {
  if (params.has("sluzba") || params.has("plachty")) return null;
  if (!optionKeys.some(key => params.has(key)) && !params.has("pocet")) {
    const example = readBannerExample(params);
    return example ? { ...defaultBanner, ...example } : null;
  }
  const config = readSelection(params);
  return config && bannerSize(config.width, config.height, config.quantity) ? config : null;
}

function productionBrief(config: BannerConfig) {
  const { place, material, finish, spacing, delivery, ostrava } = config;
  const eyelets = finish !== "oka" ? "" : spacing === "poradit"
    ? " Rozteč si nechám doporučit." : ` Orientační rozteč do ${spacing} cm.`;
  return [
    `Reklamní plachta ${places[place]}${ostrava ? " v Ostravě" : ""}.`,
    materials[material],
    finishes[finish] + eyelets,
    deliveries[delivery],
  ].join("\n") + "\n";
}

export function bannerFields(params: Params) {
  if (single(params, "sluzba") !== "bannery-a-plachty" ||
      ["plachty", "produkt", "realizace", "vyber", "predmety", "misto", "polep", "zadani", "kalkulacka", "tiskovina"]
        .some(key => params.has(key))) return null;
  // Starší odkazy posílaly jen rozměr, počet a případně čtecí vzdálenost.
  // Nepřidáváme k nim materiál ani dokončení, které zákazník nevybral.
  const configured = optionKeys.some(key => params.has(key));
  const config = configured ? readSelection(params) : null;
  if (configured && !config) return null;
  const size = bannerSize(single(params, "sirka"), single(params, "vyska"), single(params, "pocet"));
  if (!size) return null;
  const distance = bannerDistance(params);
  return {
    rozmer: size.size, pocet: String(size.count),
    editHref: config ? bannerConfigHref(config) : null,
    description: (config ? productionBrief(config) : "") + (distance ? `Nápis má být čitelný ze vzdálenosti ${distance} m.\n` : ""),
    question: config ? "Co máme na plachtu vytisknout?" : "Kam banner pověsíte?",
    hint: config
      ? (config.finish === "tunel" ? "Pokud znáte průměr tyče, připište ho. " : "") +
        (config.delivery === "odber" ? "Napište, jestli máte hotovou grafiku, nebo potřebujete návrh."
          : "Připište adresu a uveďte, jestli máte vlastní grafiku.")
      : "Popište místo a způsob uchycení. Připište, jestli si plachtu vyzvednete v Opavě, nebo potřebujete dopravu či montáž.",
    files: "Vložte odkaz na tiskové PDF nebo fotku místa s detailem uchycení. Soubory můžete přiložit i k odpovědi na potvrzovací e-mail.",
  };
}
