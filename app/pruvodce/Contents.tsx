"use client";

import { useEffect, useRef, useState } from "react";
import { documentTop, onScrollFrame } from "@/lib/motion";
import s from "./Article.module.css";

export function Contents({ headings }: { headings: { id: string; title: string }[] }) {
  const [active, setActive] = useState(0);
  const indicator = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const body = document.getElementById("text-clanku");
    const sections = headings.map(({ id }) => document.getElementById(id));
    if (!body) return;
    let positions: number[] = [];
    let end = 0;
    let current = -1;

    function update(y: number, height: number) {
      const cursor = y + Math.max(150, height * .27);
      const index = Math.max(0, positions.filter(top => top <= cursor).length - 1);
      if (index !== current) {
        setActive(index);
        current = index;
      }
      const distance = Math.max(1, end - positions[0] - height * .4);
      const progress = Math.max(0, Math.min(1, (cursor - positions[0]) / distance));
      if (indicator.current) indicator.current.style.transform = `scaleX(${progress})`;
    }
    function measure() {
      positions = sections.map(el => el ? documentTop(el) : 0);
      end = documentTop(body!) + body!.offsetHeight;
      update(window.scrollY, window.innerHeight);
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(body);
    const stop = onScrollFrame(update);
    return () => { observer.disconnect(); stop(); };
  }, [headings]);

  return (
    <nav className={s.contents} aria-label="Obsah článku" data-pilot-enter>
      <strong>V článku</strong>
      <div className={s.track} aria-hidden="true"><span ref={indicator} /></div>
      <ol>
        {headings.map(({ id, title }, i) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === i ? "location" : undefined}>
              {title.replace(/^(?:\d+\. |Otázka \d+: )/, "")}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
