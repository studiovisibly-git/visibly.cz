"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import detail from "@/components/ServiceDetail.module.css";
import s from "./Shopfront.module.css";

const layers = ["Fasáda", "Dveře", "Áčko"];

export function Shopfront({ children }: { children: ReactNode }) {
  const view = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState([true, true, true]);
  const all = visible.every(Boolean);

  useEffect(() => {
    const node = view.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!node.dataset.touched) node.dataset.show = "intro";
    }, { threshold: .35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function update(next: boolean[]) {
    const node = view.current!;
    node.dataset.touched = "true";
    delete node.dataset.show;
    setVisible(next);
  }

  return (
    <figure className={`${detail.installation} ${s.demo}`} ref={view}
      data-pilot-enter data-pilot-controls="" data-inquiry-clearance="">
      <div className={s.photo} data-wall={visible[0]} data-door={visible[1]} data-board={visible[2]}
        role="img" aria-label={`Modelová prodejna keramiky Hlína. ${[
          visible[0] && "Prostorové logo na fasádě.", visible[1] && "Otevírací doba na dveřích.",
          visible[2] && "Stojan před výlohou s nabídkou kurzů.", !visible.some(Boolean) && "Bez označení.",
        ].filter(Boolean).join(" ")}`}>
        {children}
      </div>
      <figcaption className={s.controls}>
        {layers.map((layer, i) => <button key={layer} type="button" aria-pressed={visible[i]}
          onClick={() => update(visible.map((value, index) => index === i ? !value : value))}>
          <span aria-hidden="true" />{layer}
        </button>)}
        <button type="button" onClick={() => update(visible.map(() => !all))}>{all ? "Skrýt vše" : "Ukázat vše"}</button>
      </figcaption>
    </figure>
  );
}
