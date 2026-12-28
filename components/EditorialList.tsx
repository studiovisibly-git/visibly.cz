import Link from "next/link";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import styles from "./EditorialList.module.css";

export type EditorialItem = {
  hidden?: boolean;
  eyebrow?: string;
  title: string;
  text?: string;
  href: string;
  cta?: string;
  cover?: { src: string; alt: string };
};

export function EditorialList({ items, variant = "text" }: {
  items: EditorialItem[];
  variant?: "text" | "photos" | "shortcuts";
}) {
  const compact = variant === "shortcuts";
  const count = variant === "photos" ? items.filter(item => !item.hidden).length : undefined;
  const sizes = count && count < 3
    ? "(max-width: 610px) 92vw, (max-width: 1440px) 46vw, 660px"
    : "(max-width: 610px) 92vw, (max-width: 990px) 45vw, (max-width: 1440px) 30vw, 430px";
  return (
    <div data-count={count} className={`editorial ${variant === "text" ? "" : styles[variant]}`}>
      {items.map(item => (
        <article className="edit-card" hidden={item.hidden} key={item.href + item.title}
          data-pilot-enter={variant === "photos" ? "card" : compact || undefined} data-pilot-mask={variant === "photos" || undefined}
          data-reveal={variant === "text" || undefined}>
          {item.cover && (
            <Media media={{ ...item.cover, label: item.title, variant: compact ? "circle" : "wide" }}
              parallax={false} priority={compact}
              sizes={compact ? "90px" : sizes} />
          )}
          {item.eyebrow && <span className="eyebrow">{item.eyebrow}</span>}
          {compact ? (
            <h3>
              <Link href={item.href} prefetch={false} className="edit-card--link">
                <LinkLabel>{item.title}</LinkLabel>
              </Link>
            </h3>
          ) : (
            <>
              <h3>{item.title}</h3>
              {item.text && <p>{item.text}</p>}
              <Link href={item.href} className="edit-card__link edit-card--link"
                prefetch={item.cover ? false : undefined} aria-label={`${item.cta ?? "Číst průvodce"} – ${item.title}`}>
                <LinkLabel>{item.cta ?? "Číst průvodce"}</LinkLabel>
              </Link>
            </>
          )}
        </article>
      ))}
    </div>
  );
}
