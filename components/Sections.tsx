import type { ClientLogo } from "@/lib/clients";
import { LinkLabel } from "@/components/LinkLabel";
import Link from "next/link";
import { Media } from "./Media";
import { ParallaxHeading } from "./ParallaxHeading";
import type { DirItem, FeatureBlock, LinkItem, MediaSpec, ProcessStep } from "@/lib/types";

/* ---------- Hlavička sekce ---------- */

export function SectionHead({
  eyebrow,
  title,
  text,
  indent,
  circleMotion = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  /** Rozhozené nadpisy — 0 = vlevo, 1/2 = posun doprava. */
  indent?: 0 | 1 | 2;
  circleMotion?: boolean | "reading";
  className?: string;
}) {
  const reading = circleMotion === "reading";
  const indentCls = indent === 1 ? " indent-1" : indent === 2 ? " indent-2" : "";
  return (
    <div className={`section-head${indentCls}${className ? ` ${className}` : ""}`}
      data-reveal={circleMotion ? undefined : true} data-pilot-enter={circleMotion === true ? "heading" : undefined}
      data-pilot-sequence={reading ? "reading" : undefined}>
      {eyebrow && <span className="eyebrow" data-pilot-enter={reading || undefined}>{eyebrow}</span>}
      <h2 className="h2" data-pilot-enter={reading ? "heading" : undefined}>{title}</h2>
      {text && <p data-pilot-enter={reading || undefined}>{text}</p>}
    </div>
  );
}

/* ---------- Proof strip (01–04 pod hero) ---------- */

export function ProofStrip({
  items,
  equalHeight = false,
}: {
  items: { title: string; text?: string }[];
  equalHeight?: boolean;
}) {
  return (
    <section className="proof" aria-label="Proč Visibly">
      <div className={`container proof__grid${equalHeight ? " proof__grid--equal" : ""}`}>
        {items.map((item, i) => (
          <div className="proof__item" key={item.title} data-reveal>
            <span className="proof__num" aria-hidden="true">
              {i + 1}
            </span>
            <div className="proof__body">
              <h3>{item.title}</h3>
              {item.text && <p>{item.text}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Directory (rozcestník otázek) ---------- */

export function Directory({ items, cols = 2 }: { items: DirItem[]; cols?: 2 | 3 }) {
  return (
    <div className={`directory${cols === 3 ? " directory--3" : ""}`}>
      {items.map((item, i) => (
        <article className="dir-card" key={item.title} data-reveal>
          <span className="num">{item.num ?? String(i + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          {item.text && <p>{item.text}</p>}
          <Link href={item.href} className="dir-card__link dir-card--link">
            <LinkLabel>{item.cta}</LinkLabel>
          </Link>
        </article>
      ))}
    </div>
  );
}

/* ---------- Rotující kruhový badge (vzor: Circle „PLAY") ---------- */

/** Popisek se sází po obvodu kružnice — nad ~32 znaků se konec ořízne. */
export function SpinBadge({ label, href, action }: { label: string; href: string; action?: string }) {
  const id = `spin-${label.replace(/\W/g, "").slice(0, 14)}`;
  return (
    <Link href={href} className="spin-badge" aria-label={action ? `${label} ${action}` : label} data-loop={!action || undefined}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          {/* Kružnice r=40 se středem 50,50. Záměrně bez relativního „m" —
              doplňovač nezlomitelných mezer bere „50 m" jako číslo s jednotkou
              a nezlomitelná mezera rozbije parsování cesty (text pak zmizí). */}
          <path id={id} d="M 10,50 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none" />
          {action && <path id={`${id}-action`} d="M 2,50 a 48,48 0 0,0 96,0" fill="none" />}
        </defs>
        <text>
          <textPath href={`#${id}`} startOffset={action ? "25%" : undefined} textAnchor={action ? "middle" : undefined}>{label}</textPath>
          {action && <textPath href={`#${id}-action`} startOffset="50%" textAnchor="middle">{action}</textPath>}
        </text>
      </svg>
      <span className="spin-badge__arrow" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}

/* ---------- Feature — výrazný tmavý panel pro hlavní akci stránky ----------
   Jedna věc, kterou má návštěvník udělat. Tmavá plocha ji vytrhne z toku
   světlých sekcí, takže se neztratí mezi kartami rozcestníku. */

export function Feature({ block }: { block: FeatureBlock }) {
  return (
    <section className="feature" id={block.id} data-reveal>
      <div className="feature__media">
        <Media media={block.media} sizes="(max-width: 860px) 60vw, 22rem" />
        {block.badge && <SpinBadge label={block.badge} href={block.cta.href} />}
      </div>

      <div className="feature__copy">
        <span className="eyebrow">{block.eyebrow}</span>
        <ParallaxHeading as="h2" text={block.title} className="feature__title" stagger />
        <p className="feature__text">{block.text}</p>

        {block.points.length > 0 && (
          <ul className="feature__points">
            {block.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        <div className="feature__actions">
          <Link href={block.cta.href} className="btn btn--invert">
            {block.cta.label}
          </Link>
          {block.secondary && (
            <Link href={block.secondary.href} className="arrow-link">
              {block.secondary.label}{" "}
              <span className="arr" aria-hidden="true">
                ↗
              </span>
            </Link>
          )}
        </div>

        {block.note && <p className="feature__note">{block.note}</p>}
      </div>
    </section>
  );
}

/* ---------- Split (kruhové médium + postoj) ---------- */

export function Split({
  media,
  eyebrow,
  title,
  text,
  sub,
  cta,
  badge,
  flip = false,
}: {
  media: MediaSpec;
  eyebrow?: string;
  title: string;
  text: string;
  sub?: string;
  cta?: LinkItem;
  badge?: { label: string; href: string };
  flip?: boolean;
}) {
  const mediaEl = (
    <div className="split__media" data-reveal>
      <Media media={media} />
      {badge && <SpinBadge label={badge.label} href={badge.href} />}
    </div>
  );
  const copyEl = (
    <div className="split__copy" data-reveal>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <ParallaxHeading as="h2" text={title} className="split__title" stagger />
      <p>{text}</p>
      {sub && <p className="split__sub">{sub}</p>}
      {cta && (
        <p>
          <Link href={cta.href} className="btn btn--solid">
            {cta.label}
          </Link>
        </p>
      )}
    </div>
  );

  return (
    <div className={flip ? "split split--flip" : "split"}>
      {flip ? (
        <>
          {copyEl}
          {mediaEl}
        </>
      ) : (
        <>
          {mediaEl}
          {copyEl}
        </>
      )}
    </div>
  );
}

/* ---------- Band (CTA) — vycentrovaný blok s cik-cak parallaxem ----------
   Eyebrow na středu nahoře, titulek na 2 řádky s parallaxem (menší než
   závěrečné CTA), pod ním text a tlačítko. Stejný jazyk jako final CTA. */

/** Rozdělí titulek na 2 vyvážené řádky podle počtu slov. */
function twoLines(title: string): string[] {
  // Dělíme jen na běžných mezerách — nezlomitelná mezera drží slova u sebe.
  const words = title.trim().split(/[ \t\n]+/);
  if (words.length < 2) return [title.trim()];
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ").length;
    const b = words.slice(i).join(" ").length;
    const diff = Math.abs(a - b);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

export function Band({
  eyebrow,
  title,
  text,
  cta,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  cta: LinkItem;
}) {
  return (
    <div className="cta-block" data-reveal>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <ParallaxHeading as="h2" text={title} lines={twoLines(title)} className="cta-block__title" />
      {text && <p className="cta-block__text">{text}</p>}
      <Link href={cta.href} className="btn btn--solid">
        {cta.label}
      </Link>
    </div>
  );
}

/* ---------- Process (kroky 01–04) ---------- */

export function Process({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="process" style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {steps.map((step, i) => (
        <li className="process__item" key={step.title} data-reveal>
          <span className="num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{step.title}</h3>
          {step.text && <p>{step.text}</p>}
        </li>
      ))}
    </ol>
  );
}

/* ---------- Editorial list (karty průvodce) ---------- */

export function EditorialList({
  items,
}: {
  items: { eyebrow?: string; title: string; text?: string; href: string; cta?: string }[];
}) {
  return (
    <div className="editorial">
      {items.map((item) => (
        <article className="edit-card" key={item.href + item.title} data-reveal>
          {item.eyebrow && <span className="eyebrow">{item.eyebrow}</span>}
          <h3>{item.title}</h3>
          {item.text && <p>{item.text}</p>}
          <Link href={item.href} className="edit-card__link edit-card--link">
            <LinkLabel>{item.cta ?? "Číst průvodce"}</LinkLabel>
          </Link>
        </article>
      ))}
    </div>
  );
}

/* ---------- Final CTA — sdílená klientská komponenta s řádkovým parallaxem ---------- */

export { FinalCta } from "./FinalCta";

/* ---------- Circle Home 1 a 3 · loga klientů ---------- */

export function LogoStrip({ logos, inquiryHref }: { logos: readonly ClientLogo[]; inquiryHref?: string }) {
  return (
    <div className="logo-strip">
      {logos.map(({ name, src, width, shift }) => (
        <div className="logo-strip__item" key={src} data-pilot-enter>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={name} loading="lazy" style={{ width: `${width}%`, translate: shift }} />
        </div>
      ))}
      {inquiryHref && (
        <div className="logo-strip__action" data-pilot-enter>
          <SpinBadge href={inquiryHref} label="Vaše značka?" action="Poptat tisk" />
        </div>
      )}
    </div>
  );
}

/* ---------- Showcase rozcestník služeb (vzor: work-2) ---------- */

export function ServiceShowcase({
  items,
}: {
  items: readonly {
    title: string;
    text: string;
    href: string;
    media: MediaSpec;
    shortcuts: readonly LinkItem[];
  }[];
}) {
  return (
    <div className="showcase">
      {items.map((item) => (
        <article className="showcase__item" key={item.href} data-pilot-sequence="reading">
          <Link className="showcase__hub" href={item.href} aria-label={item.title}>
            <div className="showcase__media" data-pilot-enter>
              <Media media={item.media} sizes="(max-width: 720px) 92vw, (max-width: 1360px) 42vw, 544px" />
            </div>
            <h3 className="showcase__title" data-pilot-enter="heading">
              <LinkLabel>{item.title}</LinkLabel>
            </h3>
          </Link>
          <p className="showcase__text" data-pilot-enter>{item.text}</p>
          <div className="showcase__links" data-pilot-enter>
            {item.shortcuts.map(({ href, label }) => (
              <Link key={href} href={href} className="arrow-link showcase__shortcut">
                <LinkLabel>{label}</LinkLabel>
              </Link>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

/* ---------- Kruhové chipy (vzor: Core Services) ---------- */

export function CircleRow({
  items,
  circleMotion = false,
}: {
  items: { title: string; note?: string; href?: string }[];
  circleMotion?: boolean;
}) {
  const enter = circleMotion ? "circle" : undefined;
  return (
    <div className="circle-row" data-reveal={circleMotion ? undefined : true} data-pilot-sequence={circleMotion || undefined}>
      {items.map((item) =>
        item.href ? (
          <Link href={item.href} className="circle-chip" key={item.title} data-pilot-enter={enter}>
            {circleMotion ? <span>{item.title}</span> : item.title}
            {item.note && <small>{item.note}</small>}
          </Link>
        ) : (
          <div className="circle-chip" key={item.title} data-pilot-enter={enter}>
            {circleMotion ? <span>{item.title}</span> : item.title}
            {item.note && <small>{item.note}</small>}
          </div>
        ),
      )}
    </div>
  );
}

/* ---------- Pohyblivý pás přínosů · Circle International Awards ---------- */

export function GiantMarquee({ items }: { items: string[] }) {
  return (
    <div className="marquee-xl" role="group" aria-label="Co pro vás zajistíme">
      <input id="stop-benefits" type="checkbox" className="sr-only" aria-label="Pozastavit pás výhod" />
      <label htmlFor="stop-benefits" aria-hidden="true" />
      <div className="marquee-xl__track" data-loop>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy}>
            {items.map((item) => (
              <li className="marquee-xl__item" key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export { WorkStrip } from "./WorkStrip";

/* ---------- Karta realizace ---------- */

export function WorkCard({
  href,
  media,
  eyebrow,
  title,
  text,
  circleMotion = false,
  portfolio,
}: {
  href: string;
  media: MediaSpec;
  eyebrow: string;
  title: string;
  text?: string;
  circleMotion?: boolean;
  portfolio?: {
    location: string;
    tags: string[];
    shots: ReturnType<typeof import("@/lib/portfolio").portfolioShots>;
    priority: boolean;
  };
}) {
  if (portfolio) {
    return (
      <Link href={href} prefetch={false} className="work-card" data-pilot-sequence=""
        data-work={portfolio.tags.join(" ")} data-shots={JSON.stringify(portfolio.shots)}>
        <div data-photo="" data-pilot-enter>
          <Media media={media} priority={portfolio.priority} parallax={false} sizes="(max-width: 767px) 90vw, (max-width: 1280px) 42vw, 520px" />
          <span data-detail="" aria-hidden="true" />
        </div>
        <div className="work-card__meta">
          <div className="eyebrow" data-pilot-enter>
            <span>{eyebrow}</span> <span data-city="">{portfolio.location}</span>
          </div>
          <h2 data-pilot-enter><LinkLabel>{title}</LinkLabel></h2>
        </div>
      </Link>
    );
  }
  return (
    <Link href={href} className="work-card"
      data-reveal={circleMotion ? undefined : true} data-pilot-enter={circleMotion || undefined}>
      <Media media={media} />
      <div className="work-card__meta">
        <span className="eyebrow">{eyebrow}</span>
        <h3><span className="link-label">{title}</span></h3>
        {text && <p>{text}</p>}
      </div>
    </Link>
  );
}
