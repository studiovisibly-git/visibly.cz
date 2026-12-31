import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { ScrollCta } from "@/components/ScrollCta";
import { EditorialList, FinalCta } from "@/components/Sections";
import { allGuides, getGuide } from "@/lib/guides";
import { buildMetadata } from "@/lib/seo";
import { temaListy } from "@/lib/poptavka";
import { BUSINESS_ID } from "@/lib/schema";
import { allServices } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import type { Guide, GuideBlock, LinkItem } from "@/lib/types";
import { ProjectGallery } from "@/app/realizace/[slug]/ProjectGallery";
import { WrapGuide } from "../kolik-stoji-polep-auta/WrapGuide";
import { GuideServices } from "../GuideServices";
import { Contents } from "../Contents";
import { studies } from "../Studies";
import { editorialItem } from "../editorial";
import common from "../Guide.module.css";
import s from "../Article.module.css";

const servicePaths = allServices.map(({ hub, slug }) => hub ? `/${hub}/${slug}` : `/${slug}`);

export function generateStaticParams() {
  return allGuides.map((g) => ({ slug: g.slug }));
}

type Route = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Route) {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const meta = buildMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    image: guide.cover.src,
    path: `/pruvodce/${guide.slug}`,
  });
  return { ...meta, openGraph: {
    ...meta.openGraph, type: "article", section: guide.category,
    modifiedTime: guide.modified, images: [{ url: guide.cover.src, alt: guide.cover.alt }],
  } };
}

function Inline({ item }: { item: string | LinkItem }) {
  return typeof item === "string" ? item : <Link className={s.inline} href={item.href}>{item.label}</Link>;
}

function Block({ block }: { block: GuideBlock }) {
  if ("study" in block) {
    const Study = studies[block.study];
    return <div id="nastroj" className={s.tool}><Study /></div>;
  }
  if ("link" in block) return <Link className="arrow-link" href={block.link.href} data-pilot-enter><LinkLabel>{block.link.label}</LinkLabel></Link>;
  if ("h3" in block) return <h3 className="h3" data-pilot-enter>{block.h3}</h3>;
  if ("p" in block) return (
    <p data-pilot-enter>
      {typeof block.p === "string" ? block.p : block.p.map((part, i) => <Inline key={i} item={part} />)}
    </p>
  );
  if ("checklist" in block)
    return (
      <ul className={s.checklist}>
        {block.checklist.map(item => (
          <li key={item} data-pilot-enter><label><input type="checkbox" /><span>{item}</span></label></li>
        ))}
      </ul>
    );
  if ("ul" in block || "ol" in block) {
    const List = "ul" in block ? "ul" : "ol";
    const items = "ul" in block ? block.ul : block.ol;
    return <List className={s.list}>{items.map(item => <li key={item} data-pilot-enter>{item}</li>)}</List>;
  }
  if ("tip" in block)
    return (
      <aside className={s.tip} data-pilot-enter>
        <h3 className="h3">{block.tip.title}</h3>
        <p>{block.tip.text}</p>
      </aside>
    );
  if ("table" in block) {
    const { head, rows } = block.table;
    return (
      <table className={s.table} data-pilot-enter>
        <thead><tr>{head.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={typeof name === "string" ? name : name.label}>
              <th scope="row"><Inline item={name} /></th>
              {cells.map((cell, i) => <td key={head[i + 1]}>
                <span aria-hidden="true">{head[i + 1]}</span>{cell}
              </td>)}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return null;
}

function Opening({ guide }: { guide: Extract<Guide, { layout?: undefined }> }) {
  const pictures = [guide.cover, ...(guide.detail ? [guide.detail] : [])]
    .map(photo => ({ ...photo, label: photo.alt }));
  const words = guide.title.split(" ");
  const lines = [words.slice(0, guide.breakAfter).join(" "), words.slice(guide.breakAfter).join(" ")];

  return (
    <header className={`container ${s.opening}`} id="uvod" data-pilot-opening="" data-pilot-sequence="reading" data-wide={!guide.detail || undefined}>
      <div className={s.spread}>
        <h1 className="display-xl" data-pilot-drift="hero" data-long={guide.title.length > 30 || undefined}>
          {lines.map((line, i) => <span key={line} data-pilot-line>{i ? " " : ""}{line}</span>)}
        </h1>
        <div className={s.intro}>
          <p className="hero__sub" data-pilot-enter>{guide.body[0].p}</p>
          <div className={s.actions} data-pilot-enter>
            <ScrollCta href="#clanek">Číst článek</ScrollCta>
            <span>Visibly · {guide.category}</span>
          </div>
        </div>
      </div>
      <ProjectGallery pictures={pictures} label="Fotografie k článku">
        <div className={s.pictures} data-focus={guide.pictureFocus} data-inquiry-intro="">
          {pictures.map(photo => (
            <a key={photo.src} href={photo.src} data-picture="" data-pilot-enter aria-haspopup="dialog"
              aria-label={`Zvětšit snímek – ${photo.alt}`}>
              <Media media={{ ...photo, variant: "wide" }} priority
                sizes={pictures.length > 1 ? "(max-width: 1440px) 50vw, 680px" : "(max-width: 1440px) 94vw, 1344px"} />
              <span className={s.zoom} aria-hidden="true" />
            </a>
          ))}
        </div>
      </ProjectGallery>
    </header>
  );
}

function Related({ guide }: { guide: Guide }) {
  const items = guide.related.flatMap(item => {
    const related = getGuide(item.href.replace(/^\/pruvodce\//, ""));
    return related ? [editorialItem(related)] : [];
  });
  return (
    <section className={`container ${s.related}`} aria-labelledby="dalsi" data-pilot-sequence="reading">
      <div className={s.more}>
        <h2 className="h2" id="dalsi" data-pilot-enter="heading">Čtěte dál</h2>
        <Link className="arrow-link" href="/pruvodce#temata" data-pilot-enter><LinkLabel>Všechny články</LinkLabel></Link>
      </div>
      <EditorialList variant="photos" items={items} />
    </section>
  );
}

export default async function GuidePage({ params }: Route) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  if (guide.layout === "wrap-budget") return <WrapGuide guide={guide} />;

  const path = `/pruvodce/${guide.slug}`;
  const inquiry = temaListy(guide.service.href, null);
  const services = [guide.service];
  const links = [];
  for (const item of guide.related) {
    if (item.href.startsWith("/pruvodce/")) continue;
    const path = item.href.split(/[?#]/, 1)[0];
    if (servicePaths.some(base => path === base || path.startsWith(base + "/"))) services.push(item);
    else links.push(item);
  }
  const blocks = guide.body;
  const headings = blocks.flatMap((block, index) => "h2" in block ? [{ title: block.h2, index }] : [])
    .map((heading, i) => ({ ...heading, id: `cast-${i + 1}` }));

  const studio = { "@type": "Organization", "@id": BUSINESS_ID, name: "Visibly", url: SITE_URL };
  return (
    <CircleMotion className={common.page}>
      <Breadcrumbs items={[
        { label: "Průvodce", href: "/pruvodce" },
        { label: guide.title, href: path },
      ]} />
      <article>
        <Opening guide={guide} />
        <div className={`container ${s.reading}`} id="clanek">
          <Contents headings={headings} />
          <div id="text-clanku" className={s.body}>
            {headings.map(({ id, title, index }, i) => (
              <section key={id} aria-labelledby={id} className={s.chapter} data-pilot-sequence="reading">
                <h2 className="h2" id={id} data-pilot-enter="heading">{title}</h2>
                {blocks.slice(index + 1, headings[i + 1]?.index).map((block, j) => (
                  <Block block={block} key={j} />
                ))}
              </section>
            ))}
            <footer className={s.end} data-pilot-sequence="reading">
              <GuideServices services={services} />
              {links.map(item => <Link className="arrow-link" key={item.href} href={item.href} data-pilot-enter><LinkLabel>{item.label}</LinkLabel></Link>)}
              <div className={s.credit} data-pilot-enter>
                <span>Visibly · Opava{guide.modified && <> · Aktualizováno{" "}
                  <time dateTime={guide.modified}>{new Date(guide.modified).toLocaleDateString("cs-CZ", { timeZone: "UTC" })}</time></>}</span>
                <a className="arrow-link" href="#uvod"><LinkLabel arrow="↑">Na začátek</LinkLabel></a>
              </div>
            </footer>
          </div>
        </div>
      </article>
      <Related guide={guide} />
      <FinalCta circleMotion title="Co pro vás vyrobíme?" text={inquiry.hint}
        cta={{ href: inquiry.href, label: inquiry.label }}
        secondary={guide.service} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article",
        headline: guide.title, description: guide.metaDescription, dateModified: guide.modified,
        image: SITE_URL + guide.cover.src, inLanguage: "cs", articleSection: guide.category,
        url: SITE_URL + path, mainEntityOfPage: SITE_URL + path,
        isPartOf: { "@id": SITE_URL + "/pruvodce" }, author: studio, publisher: studio,
      }} />
    </CircleMotion>
  );
}
