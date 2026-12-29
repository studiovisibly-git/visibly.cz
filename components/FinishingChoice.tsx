import { useState } from "react";
import { replaceUrl } from "@/lib/katalog-url";
import type { Finishing } from "@/lib/finishing-order";
import styles from "./SizeStudy.module.css";

export function useFinishingChoice() {
  const [choice, setChoice] = useState<Finishing | null>(null);

  function remove() {
    if (!choice) return;
    setChoice(null);
    const url = new URL(window.location.href);
    url.searchParams.delete(choice.key);
    replaceUrl(url.pathname + url.search + url.hash);
  }

  return { choice, setChoice, remove };
}

export function FinishingChoice({ choice, remove, hint }: {
  choice: Finishing | null;
  remove: () => void;
  hint?: string;
}) {
  if (!choice) return null;
  return (
    <div className={styles.finishing}>
      <strong>{choice.description}</strong>
      {hint && <p>{hint}</p>}
      <button type="button" onClick={remove}>
        {choice.key === "qr" ? "Odebrat QR kód" : "Odebrat zadání výřezu"}
      </button>
    </div>
  );
}
