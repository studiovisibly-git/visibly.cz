"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import type { LinkItem } from "@/lib/types";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { mountServicePreviews } from "./servicePreviewMotion";
import styles from "./ServicePreviewList.module.css";

type ServicePreview = {
  title: string;
  href: string;
  text: string;
  cta: LinkItem;
  more?: LinkItem;
  src: string;
  alt: string;
  crop?: string;
};

export function ServicePreviewList({ items }: { items: ServicePreview[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) return mountServicePreviews(root.current);
  }, [items]);

  return (
    <div className={styles.list} data-service-list="" ref={root}>
      {items.map(({ title, href, text, cta, more, src, alt, crop }) => (
        <article className={styles.service} key={href} data-service="">
          <div className={styles.preview} data-preview="" style={{ "--crop": crop } as CSSProperties}>
            <Media
              media={{ label: title, variant: "circle", src, alt }}
              sizes={crop ? "(max-width: 720px) 540px, 920px" : "(max-width: 720px) 210px, 340px"}
            />
          </div>
          <div className={styles.copy} data-service-copy="">
            <h3>
              <Link href={href} className="arrow-link"><LinkLabel>{title}</LinkLabel></Link>
            </h3>
            <p>{text}</p>
            <div className={styles.links}>
              <Link className="btn" href={cta.href}>{cta.label}</Link>
              {more && <Link href={more.href} className="arrow-link"><LinkLabel>{more.label}</LinkLabel></Link>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
