import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { withRegion } from "@/lib/region-order";
import { servicePhoto, type ServiceGroup } from "@/lib/regional-services";
import type { LinkItem } from "@/lib/types";
import { LinkLabel } from "./LinkLabel";
import { MapLink } from "./RegionalLink";
import s from "./ServiceDirectory.module.css";

type Props = { title: string; region?: boolean } & (
  | { groups: ServiceGroup[]; items?: never }
  | { items: LinkItem[]; groups?: never }
);

export function ServiceDirectory({ title, region, groups, items }: Props) {
  const Target = region ? MapLink : Link;
  const sections: ServiceGroup[] = items ? [{ title: "", items }] : groups;

  return (
    <nav id="nabidka" className={s.directory} aria-labelledby="nabidka-nadpis" data-pilot-sequence="reading" data-inquiry-clearance="">
      <h2 className="h2" id="nabidka-nadpis" data-pilot-enter="heading">{title}</h2>
      <div className={groups ? s.groups : s.compact}>
        {sections.map(group => (
          <div className={s.group} key={group.title} data-pilot-enter={groups ? "card" : undefined}>
            {group.title && <h3>{group.title}</h3>}
            <ul>
              {group.items.map(({ label, href }, index) => {
                return (
                  <li key={href} data-pilot-enter={groups ? undefined : "card"}>
                    <Target className={s.link} href={region ? href : withRegion(href, "Ostrava")} prefetch={false}>
                      <span className={s.photo} style={{ "--order": index } as CSSProperties} aria-hidden="true">
                        <Image alt="" src={servicePhoto(href)} fill sizes="100px" />
                      </span>
                      <LinkLabel>{label}</LinkLabel>
                    </Target>
                  </li>
                );
              })}
            </ul>
            {group.more && (
              <div className={s.more}>
                <Link className="btn" href={group.more.href} prefetch={false}>
                  <LinkLabel arrow={group.more.href.startsWith("#") ? "↓" : "↗"}>{group.more.label}</LinkLabel>
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
