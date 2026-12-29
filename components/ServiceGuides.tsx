import Link from "next/link";
import type { LinkItem } from "@/lib/types";
import { LinkLabel } from "./LinkLabel";
import styles from "./ServiceGuides.module.css";

function GuideLink({ item }: { item: LinkItem }) {
  return (
    <Link href={item.href} className="arrow-link" data-pilot-enter prefetch={false}>
      <LinkLabel>{item.label}</LinkLabel>
    </Link>
  );
}

export function ServiceGuides({ items }: { items: LinkItem[] }) {
  const articles = items.filter(item => item.href.startsWith("/pruvodce/"));
  const related = items.filter(item => !item.href.startsWith("/pruvodce/"));
  return (
    <div className={styles.links}>
      {articles.length > 0 && (
        <nav aria-label="Z Průvodce">
          <span className="eyebrow" data-pilot-enter>Z Průvodce</span>
          {articles.map(item => <GuideLink key={item.href} item={item} />)}
        </nav>
      )}
      {related.map(item => <GuideLink key={item.href} item={item} />)}
    </div>
  );
}
