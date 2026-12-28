import Link from "next/link";
import { CircleMotion } from "@/components/CircleMotion";
import { INQUIRY_URL } from "@/lib/site";

export default function NotFound() {
  return (
    <CircleMotion className="final container" sequence="reading">
      <span className="eyebrow" data-pilot-enter>Chyba 404</span>
      <h1 data-pilot-drift="hero" style={{ fontSize: "clamp(2.5rem, 7vw, 5.25rem)", fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.02em" }}>
        <span data-pilot-line>Tahle stránka není vidět.</span>
      </h1>
      <p data-pilot-enter style={{ marginTop: "1.4rem", color: "var(--muted)", fontWeight: 500 }}>
        Což je u nás docela ironie. Zkuste rozcestník, nebo nám rovnou napište.
      </p>
      <div className="final__actions" data-pilot-enter>
        <Link href="/" className="btn">
          Na úvodní stránku
        </Link>
        <Link href={INQUIRY_URL} className="arrow-link">
          Poptat výrobu <span className="arr" aria-hidden="true">↗</span>
        </Link>
      </div>
    </CircleMotion>
  );
}
