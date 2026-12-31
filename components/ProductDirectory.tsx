import type { ReactNode } from "react";
import { ConfigLink } from "./ConfigLink";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { poptavkaUrl } from "@/lib/poptavka";
import type { LinkItem } from "@/lib/types";
import hub from "./ServiceHub.module.css";
import s from "./ProductDirectory.module.css";

type DirectoryItem = {
  title: string;
  href: string;
  text: string;
  src: string;
  alt: string;
  tools: { label: string; anchor: string }[];
};

export type DirectoryGroup = {
  id: string;
  title: string;
  items: DirectoryItem[];
  supplement?: ReactNode;
};

type Props = {
  title: string;
  groups: DirectoryGroup[];
  inquiry: LinkItem;
  advice: ReactNode;
  secondary: LinkItem;
};

function ServiceRow({ title, href, src, alt, text, tools }: DirectoryItem) {
  const slug = href.split("/").at(-1);
  return (
    <article data-pilot-enter="card" data-pilot-controls="">
      <ConfigLink className={s.product} href={href} prefetch={false}>
        <Media media={{ label: title, variant: "circle", src, alt }} sizes="(max-width: 720px) 72px, 112px" />
        <h4><LinkLabel>{title}</LinkLabel></h4>
        <p>{text}</p>
      </ConfigLink>
      <div className={s.tools}>
        <div>
          {tools.map(({ label, anchor }) => (
            <ConfigLink key={anchor} className="arrow-link" href={`${href}#${anchor}`} prefetch={false}
              aria-label={`${label} – ${title}`}>
              <LinkLabel>{label}</LinkLabel>
            </ConfigLink>
          ))}
        </div>
        <ConfigLink data-inquiry="" href={poptavkaUrl(slug)} aria-label={`Poptat – ${title}`} prefetch={false}>Poptat</ConfigLink>
      </div>
    </article>
  );
}

export function ProductDirectory({ title, groups, inquiry, advice, secondary }: Props) {
  return (
    <section className={`container ${hub.guide} ${s.directory}`} id="rozcestnik" data-inquiry-clearance="" aria-labelledby="vyber">
      <h2 className="h2" id="vyber" data-pilot-enter="heading">{title}</h2>
      <nav className={s.jumps} aria-labelledby="vyber" data-pilot-enter>
        {groups.map(group => <a key={group.id} href={`#${group.id}`} className="arrow-link">
          <LinkLabel arrow="↓">{group.title}</LinkLabel>
        </a>)}
      </nav>
      <div className={s.groups}>
        {groups.map(group => (
          <section key={group.id} id={group.id} aria-labelledby={`nadpis-${group.id}`} data-pilot-sequence="reading">
            <h3 id={`nadpis-${group.id}`} data-pilot-enter>{group.title}</h3>
            {group.items.map(item => <ServiceRow key={item.href} {...item} />)}
            {group.supplement}
          </section>
        ))}
      </div>
      <div className={hub.advice} data-pilot-sequence="reading">
        <p data-pilot-enter>{advice}</p>
        <div className={hub.actions} data-pilot-enter data-inline-inquiry="">
          <ConfigLink className="btn btn--solid" href={inquiry.href}>{inquiry.label}</ConfigLink>
          <ConfigLink className="arrow-link" href={secondary.href}><LinkLabel>{secondary.label}</LinkLabel></ConfigLink>
        </div>
      </div>
    </section>
  );
}
