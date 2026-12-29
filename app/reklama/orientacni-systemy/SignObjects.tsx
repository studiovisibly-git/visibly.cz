"use client";

import { useState, type ReactNode } from "react";
import s from "./SignCollection.module.css";

type SignObjectProps = {
  title: string;
  description: string;
  states: string[];
  action: string | [string, string];
  children: ReactNode;
};

// Obrázky a texty sestavuje server. Každý vzorek si pamatuje vlastní polohu.
export function SignObject({ title, description, states, action, children }: SignObjectProps) {
  const [index, setIndex] = useState(0);
  return (
    <article className={s.item} data-state={index} data-pilot-enter="card">
      {children}
      <h3>{title}</h3>
      <p>{description}</p>
      <button type="button" className={s.action} onClick={() => setIndex(value => (value + 1) % states.length)}>
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M2.5 3.5V9H8M2.5 9a7.5 7.5 0 1 1 1.8 6" />
        </svg>
        <span className="link-label">{typeof action === "string" ? action : action[index]}</span>
      </button>
      <span className="sr-only" role="status">{states[index]}</span>
    </article>
  );
}
