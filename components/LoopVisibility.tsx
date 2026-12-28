"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function LoopVisibility() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    /* Nekonečné animace (marquee pásy, rotující badge) běží i mimo obrazovku
       a zbytečně zatěžují kompozitor při scrollu — pásy jsou přes 4000 px
       široké. Pouštíme je jen když jsou vidět. */
    const loops = document.querySelectorAll<HTMLElement>("[data-loop]");
    const loopObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("is-paused", !entry.isIntersecting);
        }
      },
      { rootMargin: "10% 0px" },
    );
    loops.forEach((el) => {
      el.classList.add("is-paused");
      loopObserver.observe(el);
    });

    return () => loopObserver.disconnect();
  }, [pathname]);

  return null;
}
