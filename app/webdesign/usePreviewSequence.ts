"use client";

import { useEffect, useRef, useState } from "react";

// Jeden průchod po načtení snímků v záběru. Dotyk i klávesnice přebírají řízení.
export function usePreviewSequence<T>(initial: T, sequence: readonly (readonly [T, number])[]) {
  const [current, setCurrent] = useState(initial);
  const [manual, setManual] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const stop = () => setManual(true);

  useEffect(() => {
    const node = preview.current;
    if (manual || !node) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !("IntersectionObserver" in window)) {
      setCurrent(sequence[sequence.length - 1][0]);
      return;
    }
    let cancelled = false;
    const timers: number[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < .42) return;
      observer.disconnect();
      // Úplně zakrytý snímek může zůstat odložený i po vstupu celé ukázky do záběru.
      const ready = Array.from(node.querySelectorAll("img"), img => {
        if (img.loading === "lazy") img.loading = "eager";
        return img.decode();
      });
      Promise.all(ready).then(() => {
        if (cancelled || reduce.matches) return;
        for (const [view, time] of sequence) {
          timers.push(window.setTimeout(() => setCurrent(view), time));
        }
      }).catch(stop);
    }, { threshold: .42 });
    observer.observe(node);
    reduce.addEventListener("change", stop);
    return () => {
      cancelled = true;
      observer.disconnect();
      timers.forEach(clearTimeout);
      reduce.removeEventListener("change", stop);
    };
  }, [manual, sequence]);

  function select(view: T) {
    stop();
    setCurrent(view);
  }

  return { preview, current, select, manual, controls: { onPointerDown: stop, onFocus: stop } };
}
