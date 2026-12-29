"use client";

import { useEffect } from "react";

/** Prvky, nad kterými prstenec vyroste — stejně jako v šabloně nad klikacím. */
const CLICKABLE =
  'a, button, input, textarea, select, label, summary, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"])';

/**
 * Puntík sledující kurzor — 1:1 podle .circle-cursor v Circle šabloně:
 * plný černý puntík + poloprůhledný prstenec, který se nad klikacím prvkem
 * zvětší. Polohu řídí JS na vnějším obalu, scale běží na vnitřních prvcích
 * (odděleně od polohy → animace neuskakuje).
 * Jen pro myš: dotyková zařízení a prefers-reduced-motion ho nedostanou.
 */
export function CursorDot() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    dot.setAttribute("aria-hidden", "true");
    dot.innerHTML =
      '<span class="cursor-dot__ring"></span><span class="cursor-dot__dot"></span>';
    document.body.appendChild(dot);

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;

    const loop = () => {
      const settled = Math.abs(tx - x) < .05 && Math.abs(ty - y) < .05;
      x = settled ? tx : x + (tx - x) * .2;
      y = settled ? ty : y + (ty - y) * .2;
      dot.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      raf = settled ? 0 : requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
      dot.classList.add("is-visible");
      const target = e.target as Element | null;
      dot.classList.toggle("is-active", !!target?.closest?.(CLICKABLE));
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      dot.classList.remove("is-visible");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      dot.remove();
    };
  }, []);

  return null;
}
