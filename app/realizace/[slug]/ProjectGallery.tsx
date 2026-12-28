"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import styles from "./project.module.css";

type Picture = { src: string; label: string; alt: string };

/** Všechny snímky v příběhu tvoří jednu galerii. Bez JS odkaz otevře originál. */
export function ProjectGallery({ pictures, children, label = "Fotografie realizace" }: { pictures: Picture[]; children: ReactNode; label?: string }) {
  const box = useRef<HTMLDialogElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index !== null ? pictures[index] : null;
  const [error, setError] = useState(false);

  function open(event: MouseEvent<HTMLDivElement>) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    const link = (event.target as Element).closest("a[data-picture]");
    if (!link || !box.current) return;
    const i = pictures.findIndex(p => p.src === link.getAttribute("href"));
    if (i < 0) return;
    event.preventDefault();
    setIndex(i);
    setTarget(i);
    box.current.showModal();
  }

  function move(delta: number) {
    setTarget(current => current === null ? null : (current + delta + pictures.length) % pictures.length);
  }

  useEffect(() => {
    setError(false);
    if (target === null || target === index) return;
    let active = true;
    const img = new Image();
    img.src = pictures[target].src;
    // Při pomalém připojení zůstane předchozí obraz na místě.
    img.decode().then(() => { if (active) setIndex(target); },
      () => { if (active) setError(true); });
    return () => { active = false; };
  }, [target, index, pictures]);

  return (
    <>
      <div onClick={open}>{children}</div>
      <dialog ref={box} className={styles.lightbox} aria-label={label}
        onClose={() => { setIndex(null); setTarget(null); }}
        onClick={event => { if (event.target === event.currentTarget) box.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}>
        <button type="button" className={styles.close} aria-label="Zavřít galerii" onClick={() => box.current?.close()}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m4 4 16 16M20 4 4 20" /></svg>
        </button>
        {photo && (
          <figure onTouchStart={e => {
            const point = e.touches[0];
            touch.current = e.touches.length === 1 ? [point.clientX, point.clientY] : null;
          }} onTouchEnd={e => {
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current[0];
            const dy = e.changedTouches[0].clientY - touch.current[1];
            if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.4)) move(dx < 0 ? 1 : -1);
            touch.current = null;
          }}>
            <img src={photo.src} alt={photo.alt} width="1254" height="1254" />
            <figcaption aria-live="polite" aria-atomic="true">
              <span>{(index ?? 0) + 1} / {pictures.length}</span>
              {error ? "Snímek se nepodařilo načíst." : photo.label}
            </figcaption>
          </figure>
        )}
        {pictures.length > 1 && ([-1, 1] as const).map(d => (
          <button type="button" key={d} className={d < 0 ? styles.previous : styles.next}
            aria-label={d < 0 ? "Předchozí snímek" : "Další snímek"} onClick={() => move(d)}>
            <svg width="38" height="38" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M2 16h27M17 4l12 12-12 12" />
            </svg>
          </button>
        ))}
      </dialog>
    </>
  );
}
