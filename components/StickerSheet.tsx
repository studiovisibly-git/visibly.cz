"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import type { MediaSpec } from "@/lib/types";
import { LinkLabel } from "./LinkLabel";
import detail from "./ServiceDetail.module.css";
import styles from "./Stickers.module.css";

/** Jediný snímek. Lupa ukazuje stejný bod na archu ve větším měřítku. */
export function StickerSheet({ media }: { media: MediaSpec }) {
  const [zoom, setZoom] = useState(true);
  const lens = useRef<HTMLSpanElement>(null);

  function follow(e: PointerEvent<HTMLButtonElement>) {
    if (!zoom || e.pointerType === "touch" || !lens.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const position = (px: number) => Math.min(78, Math.max(22, px / rect.width * 100)) + "%";
    lens.current.style.setProperty("--x", position(e.clientX - rect.left));
    lens.current.style.setProperty("--y", position(e.clientY - rect.top));
  }

  return (
    <figure className={`${detail.installation} ${styles.arch}`} data-pilot-enter>
      <button type="button" className={styles.sample} onClick={() => setZoom(!zoom)}
        onPointerMove={follow} aria-pressed={zoom} aria-label="Lupa nad archem samolepek">
        <img src={media.src} alt={media.alt} width={1254} height={1254} fetchPriority="high" />
        <span className={styles.lens} ref={lens} aria-hidden="true">
          <img alt="" src={media.src} width={1254} height={1254} />
        </span>
      </button>
      <figcaption>
        <Link className="arrow-link" href="#realizace"><LinkLabel arrow="↓">{media.label}</LinkLabel></Link>
        <button type="button" className={styles.zoom} onClick={() => setZoom(!zoom)}>
          {zoom ? "Celý arch" : "Detail výřezu"}<span aria-hidden="true">{zoom ? "−" : "+"}</span>
        </button>
      </figcaption>
    </figure>
  );
}
