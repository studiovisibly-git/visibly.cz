import type { ReactNode } from "react";
import { CircleDisclosure } from "./CircleDisclosure";
import type { Faq } from "@/lib/types";

export type CircleFaqItems = readonly (Faq & { content?: ReactNode })[];

export function CircleFaq({ items, name }: { items: CircleFaqItems; name: string }) {
  return (
    <div className="faq">
      {items.map(({ q, a, content }) => (
        <CircleDisclosure className="faq__item" summaryClassName="faq__q" name={name} key={q} label={<span>{q}</span>}>
          {content ? <div className="faq__a-inner">{content}</div> : <p className="faq__a-inner">{a}</p>}
        </CircleDisclosure>
      ))}
    </div>
  );
}
