"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { poptavkaUrl, tematStranky } from "@/lib/poptavka";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const MOBILE_BREAKPOINT = "(max-width: 760px)";

export function MobileCta() {
  const pathname = usePathname();
  const tema = tematStranky(pathname);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;

    // PS Green MobileInquiryBar.astro (b6c2a04), adapted to Visibly's anchors.
    const mobile = window.matchMedia(MOBILE_BREAKPOINT);
    const content = document.getElementById("obsah");
    const intro = content?.querySelector(".hero__actions");
    const closing = content?.querySelector(".final__actions") ?? document.querySelector("footer");
    let frame = 0;

    function update() {
      frame = 0;
      if (!bar) return;
      const height = document.documentElement.clientHeight;
      const revealGap = bar.inert ? 24 : 0;
      const offerEdge = height + 56 + revealGap;
      const passedIntro = window.scrollY > Math.min(height * 0.28, 180) + revealGap &&
        (!intro || intro.getBoundingClientRect().bottom <= -revealGap);
      const atClosing = closing && closing.getBoundingClientRect().top <= offerEdge;
      const hidden = !mobile.matches || !passedIntro || Boolean(atClosing);
      if (hidden !== bar.inert) bar.inert = hidden;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function watch() {
      if (mobile.matches) window.addEventListener("scroll", schedule, { passive: true });
      else window.removeEventListener("scroll", schedule);
      schedule();
    }

    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    observer?.observe(document.body);
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    mobile.addEventListener("change", watch);
    watch();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      mobile.removeEventListener("change", watch);
      if (frame) cancelAnimationFrame(frame);
      bar.inert = true;
    };
  }, [pathname]);

  if (pathname === "/kontakt") return null;

  return (
    <nav className="mobile-cta" aria-label="Rychlý kontakt" ref={ref} inert>
      <Link
        href={poptavkaUrl(tema.slug)}
        className="btn btn--solid mobile-cta__inquiry"
        data-contact-action="inquiry"
        data-contact-placement="mobile_bar"
      >
        <span>{tema.label}</span>
        <span className="mobile-cta__arrow" aria-hidden="true">↗</span>
      </Link>
      <a
        href={PHONE_HREF}
        className="mobile-cta__call"
        aria-label={`Zavolat na ${PHONE_DISPLAY}`}
        data-contact-action="phone"
        data-contact-placement="mobile_bar"
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7.1 3.8 9.5 8l-1.7 2a14 14 0 0 0 6.2 6.2l2-1.7 4.2 2.4v2.2a1.8 1.8 0 0 1-2 1.8A17.2 17.2 0 0 1 3.1 5.8a1.8 1.8 0 0 1 1.8-2z" />
        </svg>
        Zavolat
      </a>
    </nav>
  );
}
