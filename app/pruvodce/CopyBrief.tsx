"use client";

import { useRef, useState } from "react";
import s from "./Studies.module.css";

const brief = `Výrobek a rozměr po ořezu:
Materiál, potištěné strany a dokončení:
Název souboru a odkaz na data:
Počet kusů pro každou pobočku:
Náhled schválí:
Termín a adresy doručení:
Příjemci a kontakty:
Balení, označení a dodací listy:`;

export function CopyBrief() {
  const text = useRef<HTMLPreElement>(null);
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setMessage("Zadání je ve schránce.");
    } catch {
      if (text.current) window.getSelection()?.selectAllChildren(text.current);
      setMessage("Zkopírujte označený text.");
    }
  }
  return (
    <div className={s.brief} data-inquiry-clearance="" data-pilot-enter>
      <h3 className="h3">Vzor zadání pro agenturu</h3>
      <pre ref={text}>{brief}</pre>
      <button type="button" className="btn" onClick={copy}>Zkopírovat zadání</button>
      <span role="status">{message}</span>
    </div>
  );
}
