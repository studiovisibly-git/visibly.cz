export type Faq = { q: string; a: string; guide?: LinkItem };

/** `square` je pro fotky, které přišly jako čtverec — 16/9 by z nich ubralo
    skoro polovinu výšky, aniž by za to něco dalo. */
export type MediaVariant = "circle" | "wide" | "tall" | "square";

export type MediaSpec = {
  /** Popisek placeholderu — říká, jaká fotografie sem patří. */
  label: string;
  variant: MediaVariant;
  /** Původní poměr stran pro nezkrácené zobrazení celé fotografie nebo grafiky. */
  aspect?: number;
  /** Cesta k finální fotografii nebo videu (.mp4) — jinak se zobrazí placeholder. */
  src?: string;
  /** Náhledový obrázek videa. */
  poster?: string;
  /** Volitelná verze stejné ukázky pro prohlížeče bez podpory H.264. */
  webm?: string;
  alt?: string;
  /** Produktová fotka na bílém — pozadí splyne s plochou (mix-blend-mode). */
  blend?: boolean;
};

export type DirItem = {
  num?: string;
  title: string;
  text?: string;
  href: string;
  cta: string;
};

export type ProcessStep = { title: string; text?: string };

export type LinkItem = { label: string; href: string };

/**
 * Výrazný blok pro jednu hlavní akci stránky — něco, co se nemá ztratit
 * mezi kartami rozcestníku (např. online katalog textilu).
 */
export type FeatureBlock = {
  /** Kotva, na kterou míří scroll CTA v heru. */
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  /** Co uvnitř najdu — krátké body, ne věty. */
  points: string[];
  cta: LinkItem;
  secondary?: LinkItem;
  /** Popisek rotujícího kruhového odznaku přes fotku. */
  badge?: string;
  media: MediaSpec;
  /** Text scroll CTA v heru — vede sem místo rozcestníku. */
  scrollLabel: string;
  /** Drobná poznámka pod tlačítky (zdroj dat, podmínky). */
  note?: string;
};

/** SEO podstránka služby (např. /polepy/polepy-aut). */
type ServicePageBase = {
  slug: string;
  hub: "tisk" | "polepy" | "reklama" | null;
  /** Krátký název do navigace, footeru a rozcestníků. */
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroMedia: MediaSpec;
  faqTitle: string;
  faq: Faq[];
  guides: LinkItem[];
  finalTitle: string;
  finalCta: string;
};

export type StandardServicePage = ServicePageBase & {
  /** Sekce s postojem — proč to děláme takhle. */
  split: { title: string; text: string; media: MediaSpec };
  proof: { title: string; text: string }[];
  /** Volitelný výrazný blok pod proof stripem — hlavní akce stránky. */
  feature?: FeatureBlock;
  /** „Jakou variantu / plochu řešíte?" — interní prolinkování. */
  variantsTitle: string;
  variantsText?: string;
  variants: DirItem[];
  band: { title: string; text: string; cta: string; href: string };
  process: { title: string; steps: ProcessStep[] };
  /** Slugy souvisejících realizací. */
  works: string[];
};

type DetailPageBase = ServicePageBase & {
  hint?: string;
  finalText: string;
  scroll: LinkItem;
};

export type AgencyDetailPage = DetailPageBase & { hub: null; slug: "pro-agentury" };

export type PrintDetailPage = DetailPageBase & {
  printLayout: "large-format" | "banners" | "stickers" | "objects" | "posters" | "flyers" | "stationery" | "pos" | "rollups" | "wallpaper" | "outdoor" | "photo";
  heightMark?: { value: string; href: string };
};

export type VehicleDetailPage = DetailPageBase & {
  hub: "polepy";
  slug: "polepy-aut" | "polepy-dodavek";
  vehicleProject: string;
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type InteriorWrapDetailPage = DetailPageBase & {
  hub: "polepy";
  slug: "interierove-polepy";
  interiorProjects: [string, string];
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type CutDetailPage = DetailPageBase & {
  hub: "polepy";
  slug: "rezana-grafika";
  cutProject: string;
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type StorefrontDetailPage = DetailPageBase & {
  hub: "polepy";
  slug: "polepy-vyloh";
  storefrontProject: string;
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type IdentityDetailPage = DetailPageBase & {
  hub: null;
  slug: "navrh-loga-a-vizualni-identity";
  identityProject: string;
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type LightDetailPage = DetailPageBase & {
  hub: "reklama";
  slug: "svetelna-reklama";
  lightProject: string;
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type WayfindingDetailPage = DetailPageBase & {
  hub: "reklama";
  slug: "orientacni-systemy";
  wayfindingProject: "ribenhouse";
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type BrandingDetailPage = DetailPageBase & {
  hub: "reklama";
  slug: "interierova-reklama";
  brandingProject: "hotel-andante";
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type OutdoorDetailPage = DetailPageBase & {
  hub: "reklama";
  slug: "venkovni-reklama";
  outdoorProject: string;
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type SignDetailPage = DetailPageBase & {
  hub: "reklama";
  slug: "reklamni-cedule";
  signProject: string;
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type LetterDetailPage = DetailPageBase & {
  hub: "reklama";
  slug: "3d-loga";
  letterProject: string;
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type GiftDetailPage = DetailPageBase & {
  hub: "reklama";
  slug: "reklamni-predmety";
  giftProject: string;
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type WebDetailPage = DetailPageBase & {
  hub: null;
  slug: "webdesign";
  webProject: "psgreen";
  heroMedia: MediaSpec & { src: string; alt: string };
};

export type StudioPage = IdentityDetailPage | WebDetailPage;

export type ServicePage = StandardServicePage | BrandingDetailPage | GiftDetailPage | LetterDetailPage | WayfindingDetailPage | OutdoorDetailPage | SignDetailPage | LightDetailPage | IdentityDetailPage | PrintDetailPage | VehicleDetailPage | StorefrontDetailPage | CutDetailPage | InteriorWrapDetailPage;

export type GuideBlock =
  | { study: "bleed" | "vector" | "laminate" | "crop" | "brief" | "hem" | "canvaProof" | "posterResolution" | "labelMeasure" | "signPrint" | "rollupProof" | "bannerReading" | "stickerCut" | "qrProof" }
  | { link: LinkItem }
  | { h2: string }
  | { h3: string }
  | { p: string | (string | LinkItem)[] }
  | { ul: string[] }
  | { ol: string[] }
  | { checklist: string[] }
  | { tip: { title: string; text: string } }
  | { table: { head: string[]; rows: [string | LinkItem, ...string[]][] } };

export type Guide = {
  slug: string;
  modified?: string;
  category: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  /** Služba, ke které článek vede. */
  service: LinkItem;
  related: LinkItem[];
  /** Synonyma a další tvary slov pro místní hledání. */
  searchTerms?: string;
  featured?: { position: number; title: string };
  pictureFocus?: "top" | "first-top";
  /** Druhý snímek do úvodní dvojice, například detail uchycení. */
  detail?: { src: string; alt: string };
  cover: { src: string; alt: string };
} & (
  | {
      layout?: undefined;
      /** Počet slov v první skupině nadpisu. */
      breakAfter: number;
      /** Odpověď v úvodu, pak alespoň jedna pojmenovaná část. */
      body: [{ p: string }, { h2: string }, ...GuideBlock[]];
    }
  | { layout: "wrap-budget" }
);

export type Work = {
  slug: string;
  client: string;
  /** Krátký popisek hlavní fotky, jinak se použije první výrobek. */
  previewTitle?: string;
  /** Město, kde zakázka vznikla. Do drobného popisku i do structured dat. */
  location: string;
  /** Místa s doloženou vazbou na zakázku pro filtr, včetně sídla klienta. */
  locations?: string[];
  /** Zobrazený popisek rozlišuje například sídlo od místa výroby. */
  placeLabel?: string;
  /** Ověřené technologie, oddělené od štítků služeb. */
  technologies?: string[];
  /** Snímek pro konkrétní filtr. Index 0 je hero, dál následují fotografie v kapitolách. */
  views?: { photo: number; title: string; tags: string[] }[];
  /** Rok realizace — jeden („2023"), nebo rozsah přes zimu („2025–26"). */
  rok: string;
  /** Web klienta. Nepovinný — u některých zakázek prostě není co ukázat. */
  clientUrl?: string;
  title: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  hero: MediaSpec;
  intro: string;
  headline: string[];
  cover?: MediaSpec;
  /** Volitelný výřez z jiné části zakázky v kruhu nad hlavním snímkem. */
  focus?: { photo: number; x: number; y: number; zoom: number };
  sections: {
    heading: string;
    text: string;
    media?: MediaSpec;
    second?: MediaSpec;
    compare?: boolean;
    linkLabel?: string;
    link?: string;
    action?: "primary" | "alternative" | "both";
  }[];
  closing: string;
  related: string[];
  deliverables: string[];
  /** Slugy služeb, které na zakázce byly. Viz lib/stitky.ts. */
  stitky: string[];
};
