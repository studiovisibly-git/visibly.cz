"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import type { MediaSpec } from "@/lib/types";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { mountWorkStrip } from "./workStripMotion";
import styles from "./WorkStrip.module.css";

export function WorkStrip({
  items,
}: {
  items: {
    href: string;
    media: MediaSpec;
    eyebrow: string;
    title: string;
  }[];
}) {
  const root = useRef<HTMLElement>(null);
  const id = useId();
  const trackId = useId();
  useEffect(() => {
    if (root.current) return mountWorkStrip(root.current);
  }, [items]);

  if (!items.length) return null;
  return (
    <section ref={root} id="realizace" data-work-strip="" className={styles.strip} data-pilot-sequence aria-labelledby={id}>
      <h2 className={`h2 ${styles.heading}`} id={id} data-pilot-enter="heading">Vyrobeno u nás. Vidět všude.</h2>
      <div className={styles.controls} data-strip-controls="" data-pilot-enter role="group" aria-label="Posun realizací" hidden>
        <button type="button" aria-controls={trackId} aria-label="Předchozí realizace" data-strip-prev="">
          <svg viewBox="0 0 38 20" aria-hidden="true"><path d="M37 10H2m8-8-8 8 8 8" /></svg>
        </button>
        <span className={styles.position} role="status" aria-atomic="true">
          <span data-strip-current="" /> / <span data-strip-total="" />
        </span>
        <button type="button" aria-controls={trackId} aria-label="Další realizace" data-strip-next="">
          <svg viewBox="0 0 38 20" aria-hidden="true"><path d="M1 10h35m-8-8 8 8-8 8" /></svg>
        </button>
      </div>
      <div id={trackId} className={styles.track} data-strip-track="">
        {items.map(({ href, media, eyebrow, title }) => (
          <Link href={href} key={href} className={styles.item} data-pilot-sequence prefetch={false}>
            <div data-pilot-enter>
              <Media media={{ ...media, variant: "square" }} parallax={false} sizes="(max-width: 640px) 80vw, (max-width: 960px) 44vw, 30vw" />
            </div>
            <div className={styles.caption}>
              <span className="eyebrow" data-pilot-enter>{eyebrow}</span>
              <strong data-pilot-enter><LinkLabel>{title}</LinkLabel></strong>
            </div>
          </Link>
        ))}
      </div>
      <div className={styles.more} data-pilot-enter>
        <Link href="/realizace" className="arrow-link"><LinkLabel>Všechny realizace</LinkLabel></Link>
      </div>
    </section>
  );
}
