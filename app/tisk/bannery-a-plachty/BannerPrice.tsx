"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { PrintProof } from "@/components/SizeStudy";
import styles from "@/components/SizeStudy.module.css";
import { readBannerExample, type BannerDistance } from "@/lib/banner-reading";
import { bannerSize } from "@/lib/print-size";
import { registerProductInquiry } from "@/lib/product-inquiry";

const example = bannerSize("200", "100", "1")!;

function BannerArtwork() {
  return (
    <div className="banner-art">
      <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" focusable="false">
        <rect width="800" height="400" fill="#fff9ee" />
        <path d="M-80 250 C260 220 165 -175 560 25 S820 90 980 -70" stroke="#eba51c" strokeWidth="92" fill="none" />
        <path d="M-60 390 C310 350 230 -65 535 128 S835 185 930 30" stroke="#171616" strokeWidth="94" fill="none" />
        <path d="M-50 560 C320 485 300 60 510 242 S860 286 915 210" stroke="#eba51c" strokeWidth="90" fill="none" />
        <circle cx="400" cy="200" r="79" fill="white" />
        <image href="/visibly-logo.svg" x="322" y="122" width="156" height="156" />
      </svg>
      <div className="eyelets" />
      <div className="eyelets" />
      <div className="eyelets" />
    </div>
  );
}

export function BannerPrice({ label }: { label: string }) {
  const [width, setWidth] = useState("200");
  const [height, setHeight] = useState("100");
  const [quantity, setQuantity] = useState("1");
  const [edited, setEdited] = useState(false);
  const [distance, setDistance] = useState<BannerDistance>();
  useEffect(() => {
    const example = readBannerExample(new URLSearchParams(window.location.search));
    if (!example) return;
    setWidth(example.width);
    setHeight(example.height);
    setDistance(example.distance);
    setEdited(true);
  }, []);
  const order = bannerSize(width, height, quantity, distance);
  const selected = edited && order?.href;
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function preset(w: number, h: number) {
    setWidth(String(w));
    setHeight(String(h));
    setEdited(true);
  }

  return (
    <section className={`container ${styles.section}`} id="cena" aria-labelledby="cena-title" data-pilot-sequence="reading">
      <h2 className="h2" id="cena-title" data-pilot-enter="heading">Co ovlivňuje cenu banneru?</h2>
      <div className={styles.layout} data-pilot-controls="">
        <div className={styles.fields} data-pilot-enter>
          <p>Zkuste si vlastní rozměr. Lem počítáme po celém obvodu plachty.</p>
          <div className="banner-presets">
            <span>Ukázky</span>
            <button type="button" onClick={() => preset(200, 100)}>Plot 2 × 1 m</button>
            <button type="button" onClick={() => preset(400, 200)}>Fasáda 4 × 2 m</button>
          </div>
          {distance && <div className="banner-presets">
            <span>Čitelnost ze vzdálenosti {distance} m</span>
            <button type="button" onClick={() => setDistance(undefined)}>Odebrat vzdálenost</button>
          </div>}
          <div className={`${styles.pair} banner-fields`} onChange={() => setEdited(true)}>
            <label>Šířka v cm<input inputMode="decimal" maxLength={7} autoComplete="off" value={width}
              onFocus={e => e.target.select()} onChange={e => setWidth(e.target.value)} /></label>
            <label>Výška v cm<input inputMode="decimal" maxLength={7} autoComplete="off" value={height}
              onFocus={e => e.target.select()} onChange={e => setHeight(e.target.value)} /></label>
            <label>Počet kusů<input inputMode="numeric" maxLength={4} autoComplete="off" value={quantity}
              onFocus={e => e.target.select()} onChange={e => setQuantity(e.target.value)} /></label>
          </div>
        </div>
        <div className={`${styles.diagram} banner-diagram`} data-invalid={!order || undefined} data-pilot-enter>
          <PrintProof {...(order ?? example)}><BannerArtwork /></PrintProof>
        </div>
        <div className={styles.result} data-pilot-enter data-inquiry-clearance="">
          <div aria-live="polite" aria-atomic="true">
            {order ? <>
              <h3>{order.area} m² tisku · {order.hem} m lemu</h3>
              <p>{order.count > 1 ? `Pro ${order.count} ks celkem. ` : ""}{order.short > 320
                ? "Plachtu spojíme z více dílů. Polohu spojů vám ukážeme v návrhu."
                : "Výsledná cena závisí i na materiálu a počtu ok."}</p>
            </> : <p>Zadejte oba rozměry v cm s nejvýš jedním desetinným místem a celý počet kusů. Všechny hodnoty musí být větší než nula.</p>}
          </div>
          {order && <Link className="btn btn--solid btn--lg" prefetch={false} href={order.href}>{label}</Link>}
        </div>
      </div>
      <div className={styles.methods} data-pilot-sequence="reading">
        <div data-pilot-enter>
          <Link className="arrow-link" href="/tiskarna-ostrava"><LinkLabel>Z Opavy do Ostravy i po kraji</LinkLabel></Link>
          <p>Hotový banner si vyzvednete v Opavě na Komárovské 2662/2. Po celém Moravskoslezském kraji domluvíme i dopravu a montáž. Obojí v nabídce vyčíslíme zvlášť.</p>
        </div>
        <div data-pilot-enter>
          <Link className="arrow-link" href="/pro-agentury"><LinkLabel>Tisk pro agentury a grafická studia</LinkLabel></Link>
          <p>Pošlete nám tiskové PDF. Plachtu můžeme doručit přímo vašemu klientovi v neutrálním balení s vaším dodacím listem.</p>
        </div>
      </div>
    </section>
  );
}
