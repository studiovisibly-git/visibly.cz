import Link from "next/link";
import { LinkLabel } from "./LinkLabel";
import type { ReactNode } from "react";
import { CircleDisclosure } from "./CircleDisclosure";
import { CircleMotion } from "./CircleMotion";
import type { Faq } from "@/lib/types";

export type CircleFaqItems = readonly (Faq & { content?: ReactNode })[];

export function CircleFaq({ items, name, inSequence = false }: {
  items: CircleFaqItems;
  name: string;
  inSequence?: boolean;
}) {
  const rows = items.map(({ q, a, content, guide }) => (
    <CircleDisclosure className="faq__item" summaryClassName="faq__q" name={name} key={q} label={<span>{q}</span>}>
      {content || guide ? (
        <div className="faq__a-inner">
          {content ?? <p>{a}</p>}
          {guide && (
            <Link className="arrow-link" href={guide.href} prefetch={false}>
              <LinkLabel>{guide.label}</LinkLabel>
            </Link>
          )}
        </div>
      ) : <p className="faq__a-inner">{a}</p>}
    </CircleDisclosure>
  ));

  // Pokud sekvence začíná už nadpisem sekce, načasování řádků řídí stejný pozorovatel.
  return inSequence
    ? <div className="faq">{rows}</div>
    : <CircleMotion className="faq" sequence="reading">{rows}</CircleMotion>;
}
