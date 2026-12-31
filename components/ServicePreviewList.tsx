"use client";

import NextLink from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import type { LinkItem } from "@/lib/types";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { RegionalLink } from "./RegionalLink";
import { mountServicePreviews } from "./servicePreviewMotion";
import styles from "./ServicePreviewList.module.css";

type ServicePreview = {
  title: string;
  href: string;
  text: string;
  detailLabel?: string;
  cta?: LinkItem;
  configurator?: LinkItem;
  more?: LinkItem;
  src: string;
  alt: string;
  crop?: string;
  anchor?: string;
};

const number = (index: number) => String(index).padStart(2, "0");

type PreviewListProps = {
  items: ServicePreview[];
  detailLabel?: string;
  passCity?: boolean;
};

export function ServicePreviewList({ items, detailLabel: defaultLabel = "Detail služby", passCity }: PreviewListProps) {
  const Link = passCity ? RegionalLink : NextLink;
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) return mountServicePreviews(root.current);
  }, [items]);

  return (
    <div className={styles.list} data-service-list="" ref={root} style={{ "--rows": items.length } as CSSProperties}>
      {items.map(({ title, href, text, cta, detailLabel = defaultLabel, configurator, more, src, alt, crop, anchor }, index) => (
        <article className={styles.service} key={href} data-service="">
          {/* Fotografie a text mají stejný cíl. Klávesnicí stačí jeden krok. */}
          <Link className={styles.preview} data-preview="" href={href} tabIndex={-1}
            aria-label={`${detailLabel} – ${title}`} prefetch={false}>
            <div className={styles.disc} data-pilot-enter="circle">
              <div className={styles.photo} style={{ "--crop": crop } as CSSProperties}>
                <Media
                  media={{ label: title, variant: "circle", src, alt }}
                  sizes={crop
                    ? "(max-width: 720px) 310px, 1100px"
                    : "(max-width: 720px) 23vw, (max-width: 1210px) 43vw, 528px"}
                />
              </div>
              <span className={styles.open} aria-hidden="true">↗</span>
            </div>
          </Link>

          <div className={styles.copy} id={anchor} data-service-copy="">
            <div className={styles.content} data-single={!cta || undefined} data-pilot-controls="" data-pilot-enter>
              <Link className={styles.detail} href={href} aria-label={`${title} – ${detailLabel}`}>
                <div className={styles.intro}>
                  <div className={styles.heading}>
                    <span className={styles.number} aria-hidden="true">{number(index + 1)}</span>
                    <h3>{title}</h3>
                  </div>
                  <p>{text}</p>
                </div>
                <span className="btn"><LinkLabel>{detailLabel}</LinkLabel></span>
              </Link>
              {cta && <Link className={styles.inquiry} data-inquiry="" href={cta.href}>{cta.label}</Link>}
              {configurator && (
                <Link className={`arrow-link ${styles.extra} ${styles.configurator}`} href={configurator.href}>
                  <LinkLabel>{configurator.label}</LinkLabel>
                </Link>
              )}
              {more && <Link className={`arrow-link ${styles.extra}`} href={more.href}><LinkLabel>{more.label}</LinkLabel></Link>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
