import Link from "next/link";

/**
 * Výrobci strojů, které máme. Loga leží u nás, ne na cizím serveru —
 * načítání webu tak nezávisí na Wikimedii.
 *
 * `width` je optické doladění, ne chyba: značky mají hodně rozdílné poměry
 * stran (Agfa 3,9:1 · Epson 4,1:1 · Mutoh 4,9:1 · Roland 6,6:1). Kdyby se
 * sázely na stejnou šířku, Roland by v kruhu vypadal jako nitka. Sjednocujeme
 * tedy dojem, ne čísla — šířka vychází tak, aby všechna loga měla přibližně
 * stejnou optickou výšku. Roland je jediná výjimka: na tu výšku by potřeboval
 * přes sto procent šířky, takže je zastropovaný.
 *
 * `deviza` je jedna věc, kterou ten stroj umí a jiné neumí — patří ke značce,
 * ne k textu stránky. Tak se objeví všude, kde značka je, a věta na stránce
 * ji nemusí na deseti místech opisovat jinými slovy. Dvojice tvrzení + důkaz
 * je schválně: „fotorealistická barva" sama je reklama, „devět inkoustů"
 * je ověřitelný důvod, proč to tak je.
 */
/**
 * Výrobce stroje. `logo` zůstává nepovinné schválně: značka na web přibude
 * ve chvíli, kdy stroj koupíme, a logo doháníme podle toho, co nám výrobce
 * pošle. Do té doby se sází jméno — viz ZnackaVyrobce. Teď ho mají všichni
 * čtyři, ale u pátého stroje se ta mezera zase otevře.
 */
export type Vyrobce = {
  name: string;
  logo?: string;
  width?: string;
  deviza: { title: string; note: string };
};

export const VYROBCI = {
  epson: {
    name: "Epson",
    logo: "/logos/vyrobci/epson.svg",
    width: "70%",
    deviza: { title: "Fotorealistická barva", note: "Devět inkoustů, ne jen CMYK" },
  },
  agfa: {
    name: "Agfa",
    logo: "/logos/vyrobci/agfa.svg",
    width: "66%",
    deviza: { title: "UV tisk přímo na materiál", note: "Role do 3,2 m · desky do 2,05 m" },
  },
  roland: {
    name: "Roland",
    logo: "/logos/vyrobci/roland.svg",
    width: "86%",
    deviza: { title: "Přesný řez do tvaru", note: "Kontura přesně podle dat" },
  },
  mutoh: {
    name: "Mutoh",
    logo: "/logos/vyrobci/mutoh.svg",
    width: "84%",
    deviza: { title: "Tisk přímo na předmět", note: "Krycí bílá, lak i reliéf" },
  },
  /* `satisfies` místo `as const`: klíče zůstanou konkrétní (keyof funguje),
     ale značka smí přijít bez loga. */
} satisfies Record<string, Vyrobce>;

export type TechItem = {
  name: string;
  /** Jedna věc, kterou s ním umíme — ne parametry, ale výsledek. */
  what: string;
  /** Důkaz pod tvrzením. Na rozcestích ho nepoužíváme, tam stačí `what`. */
  note?: string;
  logo?: string;
  width?: string;
};

/**
 * Značka výrobce u jména stroje — logo, a dokud ho nemáme, jeho jméno.
 * Používá to karta na rozcestníku i hlavička detailu technologie, ať se
 * chybějící logo řeší na jednom místě a ne třikrát.
 */
export function ZnackaVyrobce({ brand, className, decorative = false }: {
  brand: keyof typeof VYROBCI;
  className?: string;
  decorative?: boolean;
}) {
  const vyrobce: Vyrobce = VYROBCI[brand];
  if (!vyrobce.logo) return <span className={className ?? "znacka-text"} aria-hidden={decorative || undefined}>{vyrobce.name}</span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={vyrobce.logo} alt={decorative ? "" : vyrobce.name} loading="lazy" />;
}

/** Logo výrobce, nebo jeho název, dokud logo nemáme. */
function BrandMark({ item }: { item: TechItem }) {
  if (!item.logo) return <span className="tech-strip__wordmark">{item.name}</span>;
  // Loga jsou SVG — optimalizátor obrázků by je jen protáhl bez užitku.
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={item.logo}
      alt={item.name}
      style={item.width ? { width: item.width } : undefined}
      loading="lazy"
    />
  );
}

/**
 * Pás o výrobní technice. Značky v kruzích místo odstavců: „na čem tiskneme"
 * se pozná na první pohled a text zůstane na to jediné, co si zákazník může
 * ověřit proti svojí zakázce.
 *
 * Údaje musí sedět s /technologie — ta stránka je zdroj pravdy.
 */
export function TechStrip({
  eyebrow,
  title,
  text,
  items,
  href,
  cta,
}: {
  eyebrow: string;
  title: string;
  text: string;
  items: TechItem[];
  href: string;
  cta: string;
}) {
  // Když značky nesou i důkaz, dostane tvrzení inkoust a důkaz šeď. Bez toho
  // by dva šedé řádky pod sebou splynuly v jeden odstaveček.
  const sDukazem = items.some((t) => t.note);

  return (
    <Link
      href={href}
      className={sDukazem ? "tech-strip tech-strip--dukaz" : "tech-strip"}
      data-pilot-sequence="reading"
    >
      <div className="tech-strip__copy">
        <span className="eyebrow" data-pilot-enter>{eyebrow}</span>
        <h2 className="tech-strip__title" data-pilot-enter="heading">{title}</h2>
        <p className="tech-strip__text" data-pilot-enter>{text}</p>
        <span className="arrow-link tech-strip__cta" data-pilot-enter>
          {cta}{" "}
          <span className="arr" aria-hidden="true">
            ↗
          </span>
        </span>
      </div>

      <ul className="tech-strip__items" data-pilot-sequence="">
        {items.map((t) => (
          <li className="tech-strip__item" key={t.name} data-pilot-enter="circle">
            <span className="tech-strip__disc">
              <BrandMark item={t} />
            </span>
            <span className="tech-strip__what">{t.what}</span>
            {t.note && <span className="tech-strip__note">{t.note}</span>}
          </li>
        ))}
      </ul>
    </Link>
  );
}

/**
 * Technika na podstránce služby.
 *
 * Je to tentýž pás jako na rozcestích, ne jeho příbuzný — stejná komponenta,
 * stejné CSS. Liší se jen obsahem: nadpis mluví o téhle jedné službě a pod
 * značkou stojí navíc důkaz („Devět inkoustů, ne jen CMYK"). Kdo přijde
 * z /tisk na /tisk/bannery, pozná blok okamžitě a čte jen to, co je nové.
 *
 * Devízy visí na značkách ve VYROBCI, ne na stránkách. Devatenáct podstránek
 * tak nemusí opisovat totéž jinými slovy a při změně stačí jedno místo.
 *
 * Kam blok vede, rozhoduje `lib/technika.ts`. Kde o výsledku rozhoduje
 * jediný stroj, míří rovnou na jeho stránku — je to konkrétnější slib
 * i pro člověka, i pro vyhledávač. Kde stroje spolupracují, vede na
 * rozcestník: vybrat jeden z nich by druhý zamlčelo.
 */
export function TechNote({
  title,
  brands,
  text,
  odkaz,
}: {
  title: string;
  brands: (keyof typeof VYROBCI)[];
  text: string;
  odkaz?: { href: string; cta: string };
}) {
  return (
    <TechStrip
      eyebrow="Vlastní výroba"
      title={title}
      text={text}
      items={brands.map((key) => ({
        ...VYROBCI[key],
        what: VYROBCI[key].deviza.title,
        note: VYROBCI[key].deviza.note,
      }))}
      href={odkaz?.href ?? "/technologie"}
      cta={odkaz?.cta ?? "Projít technologie"}
    />
  );
}
