import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { CircleFaq } from "./CircleFaq";
import { CircleMotion } from "./CircleMotion";
import { JsonLd } from "./JsonLd";
import { LazyVideo } from "./LazyVideo";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { InquiryButton } from "./FinalCta";
import { ServiceGuides } from "./ServiceGuides";
import { portfolioHref, ServiceProjects } from "./ServiceProjects";
import { ScrollCta } from "./ScrollCta";
import { FinalCta, SectionHead } from "./Sections";
import { serviceSchema } from "@/lib/schema";
import { EMAIL, EMAIL_HREF, SITE_URL } from "@/lib/site";
import { realizaceProSluzbu } from "@/lib/works";
import type { AgencyDetailPage, BrandingDetailPage, CutDetailPage, InteriorWrapDetailPage, GiftDetailPage, IdentityDetailPage, LetterDetailPage, LightDetailPage, WayfindingDetailPage, OutdoorDetailPage, SignDetailPage, LinkItem, PrintDetailPage, StorefrontDetailPage, VehicleDetailPage, WebDetailPage } from "@/lib/types";
import hub from "./ServiceHub.module.css";
import styles from "./ServiceDetail.module.css";

export type TextileDetailPage = Omit<PrintDetailPage, "printLayout"> & { printLayout: "textile" };

type DetailProps = {
  page: AgencyDetailPage | BrandingDetailPage | CutDetailPage | InteriorWrapDetailPage | GiftDetailPage | IdentityDetailPage | LetterDetailPage | LightDetailPage | WayfindingDetailPage | OutdoorDetailPage | SignDetailPage | PrintDetailPage | VehicleDetailPage | StorefrontDetailPage | TextileDetailPage | WebDetailPage;
  crumbs: LinkItem[];
  quote: LinkItem;
  aside?: ReactNode;
  wide?: ReactNode;
  children: ReactNode;
};

// V doplňkové galerii vynecháme zakázky už zobrazené na stránce nebo bez snímku daného výrobku.
const skipInGallery: Partial<Record<PrintDetailPage["printLayout"] | "textile", string[]>> = {
  "large-format": ["rezani-betonu", "hotel-andante"],
  banners: ["hotel-andante", "rezani-betonu", "ribenhouse", "bbq-art"],
  stickers: ["bbq-art"],
  flyers: ["witwit"],
  stationery: ["witwit", "ps-green", "bbq-art"],
  pos: ["bbq-art", "ribenhouse"],
  rollups: ["hotel-andante", "ps-green"],
  textile: ["bbq-art", "ps-green"],
  photo: ["hotel-andante"],
};

function excludedProjects(page: DetailProps["page"]) {
  if ("printLayout" in page) return skipInGallery[page.printLayout] ?? [];
  if ("interiorProjects" in page) return page.interiorProjects;
  if ("signProject" in page) return [page.signProject, "ribenhouse"];
  if ("giftProject" in page) return [page.giftProject, "ps-green", "reformlab"];
  if ("lightProject" in page) return [page.lightProject];
  if ("letterProject" in page) return [page.letterProject, "hotel-andante"];
  if ("identityProject" in page) return [page.identityProject, "linealux", "hotel-andante", "ps-green", "reformlab"];
  if ("wayfindingProject" in page) return [page.wayfindingProject];
  if ("brandingProject" in page) return [page.brandingProject, "linealux", "ribenhouse"];
  if ("outdoorProject" in page) return [page.outdoorProject, "ribenhouse"];
  if ("webProject" in page) return ["ps-green", "linealux", "reformlab"];
  return [];
}

/** Společný rám detailu. Mezi úvod a otázky patří výběr, praktická ukázka a zakázky. */
export function ServiceDetail({ page, crumbs, quote, aside, wide, children }: DetailProps) {
  const film = page.heroMedia;
  const mark = "heightMark" in page ? page.heightMark : undefined;
  const collection = "printLayout" in page && page.printLayout === "objects";
  const lines = page.h1.split("\n");
  // Auta, výlohy a řezaná grafika mají vlastní výběr podle štítku i s popisem práce.
  const ownGallery = "vehicleProject" in page || "storefrontProject" in page || "cutProject" in page;
  const works = ownGallery ? [] : realizaceProSluzbu(page.slug, []);
  const excluded = excludedProjects(page);
  const extra = works.filter(work => !excluded.includes(work.slug));
  const guides = works.length && !extra.length
    ? [...page.guides, { label: "Všechny ukázky v portfoliu", href: portfolioHref(page.slug) }]
    : page.guides;
  return (
    <CircleMotion className={`${hub.page} ${styles.detail}`}>
      <Breadcrumbs items={crumbs} />
      <section className={`container product-opening ${styles.opening} ${mark || aside ? styles.measured : ""}${aside ? " " + styles.withAside : ""}`} id="uvod" aria-labelledby="nazev" data-pilot-opening="">
        <div className={styles.spread}>
          <h1 className="display-xl" id="nazev" data-pilot-drift="hero">
            {lines.map((line, i) => <span data-pilot-line key={line}>{i ? " " : ""}{line}</span>)}
          </h1>
          <div className={styles.copy} data-pilot-sequence="reading">
            <p className="hero__sub" data-pilot-enter>{page.intro}</p>
            <div className="hero__actions" data-pilot-enter>
              <InquiryButton {...quote} />
              {page.scroll.href.startsWith("#")
                ? <ScrollCta href={page.scroll.href}>{page.scroll.label}</ScrollCta>
                : <Link className="arrow-link" href={page.scroll.href}><LinkLabel>{page.scroll.label}</LinkLabel></Link>}
            </div>
            {page.hint && <p className={styles.hint} data-pilot-enter>{page.hint}</p>}
          </div>
        </div>
        {aside ? aside : mark ? (
          <figure className={styles.installation} data-pilot-enter>
            <div className={styles.measuredPhoto}>
              <Media media={film} priority parallax={false} sizes="(max-width: 800px) 92vw, 44vw" />
              <span className={styles.measure} aria-hidden="true"><span>{mark.value}</span></span>
            </div>
            <figcaption>
              <Link className="arrow-link" href={mark.href}><LinkLabel arrow="↓">{film.label}</LinkLabel></Link>
            </figcaption>
          </figure>
        ) : wide ?? (
          <div data-product={page.slug} className={`${styles.film} ${collection ? styles.collection : ""}`} data-pilot-enter>
            {film.src?.endsWith(".mp4")
              ? <LazyVideo src={film.src} webm={film.webm} poster={film.poster} label={film.alt} toggle />
              : <Media media={film} priority parallax={!collection && page.slug !== "pos-materialy"} sizes="(max-width: 1440px) 94vw, 1344px" />}
          </div>
        )}
      </section>

      {children}

      <ServiceProjects compact slug={page.slug} works={extra} />

      <section id="otazky" className={`container ${hub.questions}`} data-pilot-sequence="reading">
        <div className={styles.guides}>
          <SectionHead circleMotion title={page.faqTitle} />
          <ServiceGuides items={guides} />
        </div>
        <CircleFaq inSequence name={`${page.slug}-faq`} items={page.faq} />
      </section>
      <FinalCta circleMotion title={page.finalTitle} text={page.finalText} cta={quote}
        secondary={{ label: EMAIL, href: EMAIL_HREF }} />
      <JsonLd data={serviceSchema({
        name: page.navLabel, description: page.metaDescription, url: `${SITE_URL}${page.hub ? "/" + page.hub : ""}/${page.slug}`,
      })} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: page.faq.map(({ q, a }) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }} />
    </CircleMotion>
  );
}

type ProductChoiceProps = {
  id?: string;
  title: string;
} & ({
  items: (LinkItem & { src: string; alt: string; note: string })[];
  extra?: LinkItem;
} | { text: string; children: ReactNode });

export function ProductChoices(props: ProductChoiceProps) {
  return (
    <section id={props.id ?? "varianty"} className={`container ${hub.handover}`}>
      <SectionHead circleMotion title={props.title} text={"text" in props ? props.text : undefined} />
      {"children" in props ? props.children : <>
        <div className={styles.choices} data-pilot-sequence>
          {props.items.map(({ label, href, src, alt, note }) => (
            <Link key={href} href={href} className={styles.choice} data-pilot-enter="circle" prefetch={false}>
              <Media media={{ label, src, alt, variant: "circle" }} sizes="(max-width: 760px) 42vw, 22vw" />
              <h3><LinkLabel>{label}</LinkLabel></h3>
              <p>{note}</p>
            </Link>
          ))}
        </div>
        {props.extra && <div className={styles.extra} data-pilot-enter>
          <Link className="arrow-link" href={props.extra.href}><LinkLabel>{props.extra.label}</LinkLabel></Link>
        </div>}
      </>}
    </section>
  );
}

export function ProductIndex({ items }: { items: LinkItem[] }) {
  return (
    <nav className={`container product-index ${styles.index}`} aria-label="Na této stránce" data-pilot-edge="" data-pilot-sequence="" data-pilot-controls="">
      {items.map(item => (
        <Link key={item.href} className="arrow-link" href={item.href} data-pilot-enter><LinkLabel arrow="↓">{item.label}</LinkLabel></Link>
      ))}
    </nav>
  );
}

export function PrintPair({ id, title, intro, items, square, linkPhotos }: {
  id: string;
  title: string;
  intro?: string;
  items: ({
    id?: string; src: string; alt: string; title: string; text: string; detail?: string;
  } & ({ href: string; link?: never } | { href?: never; link?: LinkItem }))[];
  square?: boolean;
  linkPhotos?: boolean;
}) {
  return (
    <section className={`container finish-gallery ${hub.handover}`} id={id} data-pilot-sequence data-inquiry-clearance={items.some(item => item.href) ? "" : undefined}>
      <SectionHead title={title} text={intro} circleMotion />
      <div className={`finish-pair ${styles.pair}`}>
        {items.map(item => {
          const photo = <img src={item.src} className={item.detail} width={1280} height={square ? 1280 : 853} loading="lazy" alt={item.alt} />;
          const mask = `finish-mask ${styles.mask}`;
          if (item.href) {
            return (
              <Link className={styles.destination} href={item.href} key={item.href} id={item.id} prefetch={false} aria-label={item.title} data-pilot-edge="">
                <div className={mask} data-pilot-enter data-pilot-mask>{photo}</div>
                <div data-pilot-enter>
                  <h3><LinkLabel>{item.title}</LinkLabel></h3>
                  <p>{item.text}</p>
                </div>
              </Link>
            );
          }
          return (
            <figure id={item.id} key={item.title}>
              {linkPhotos && item.link ? (
                <Link className={mask} href={item.link.href} aria-label={item.link.label} data-pilot-enter data-pilot-mask>
                  {photo}
                </Link>
              ) : (
                <div className={mask} data-pilot-enter data-pilot-mask>{photo}</div>
              )}
              <figcaption data-pilot-enter>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {item.link && <Link className="arrow-link" href={item.link.href}><LinkLabel>{item.link.label}</LinkLabel></Link>}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
