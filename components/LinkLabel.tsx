import type { ReactNode } from "react";

/** Popisek nese linku z patičky. Šipka má vlastní směr pohybu. */
export function LinkLabel({ children, arrow = "↗" }: { children: ReactNode; arrow?: "↗" | "↓" | "↑" | "→" }) {
  return (
    <>
      <span className="link-label">{children}</span>{" "}
      <span className="arr" data-direction={arrow} aria-hidden="true">{arrow}</span>
    </>
  );
}
