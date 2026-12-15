"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { FinalCta } from "@/components/FinalCta";
import { poptavkaUrl } from "@/lib/poptavka";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { mountPortfolio } from "./portfolioMotion";

/** Obsah i odkazy jsou na stránce už v HTML. Stejné ovládání používá přenosný pilot. */
export function Portfolio({ children, after }: { children: ReactNode; after: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [service, setService] = useState("");
  useEffect(() => {
    if (service) return registerProductInquiry(poptavkaUrl(service));
  }, [service]);
  useEffect(() => {
    if (ref.current) return mountPortfolio(ref.current, undefined, setService);
  }, []);
  return (
    <>
      <div className="container" ref={ref} data-portfolio="" data-view="galerie">{children}</div>
      {after}
      <FinalCta
        circleMotion
        title="Co připravíme pro vás?"
        text="Napište, která zakázka vás zaujala. Přidejte rozměr nebo počet kusů a místo dodání či montáže."
        cta={{ label: "Poptat výrobu", href: poptavkaUrl(service) }}
      />
    </>
  );
}
