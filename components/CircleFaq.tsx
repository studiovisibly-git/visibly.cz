import type { ReactNode } from "react";
import type { Faq } from "@/lib/types";

export type CircleFaqItems = readonly (Faq & { content?: ReactNode })[];

export function CircleFaq({ items, name }: { items: CircleFaqItems; name: string }) {
  return (
    <div className="faq">
      {items.map(({ q, a, content }) => (
        <details className="faq__item" name={name} key={q}>
          <summary className="faq__q">
            <span data-pilot-enter>{q}</span>
            <span className="faq__icon" aria-hidden="true">+</span>
          </summary>
          {content ? <div className="faq__a-inner">{content}</div> : <p className="faq__a-inner">{a}</p>}
        </details>
      ))}
    </div>
  );
}
