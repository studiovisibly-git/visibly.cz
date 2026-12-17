"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { openConsent } from "@/lib/consent";
import { projectFromPath } from "@/lib/workInquiries";
import { temaListy } from "@/lib/poptavka";
import { useProductInquiry } from "@/lib/product-inquiry";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export function MobileCta({ guideServices, workPhotos }: {
  guideServices: Record<string, string>;
  workPhotos: Record<string, string | undefined>;
}) {
  const pathname = usePathname();
  const selection = useProductInquiry();
  const fallback = temaListy(guideServices[pathname] ?? pathname, selection);
  const offer = projectFromPath(pathname);
  const topic = offer ? { ...fallback, href: offer.href, label: offer.brief, hint: offer.name } : fallback;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;

    const content = document.getElementById("obsah");
    const header = document.querySelector("header");
    const introActions = content?.querySelector(
      ".hero__actions, .overview-opening .overview-actions, .solvent-opening .solvent-actions, " +
      ".opening-enquiry, .textile-catalog__actions, .contact-opening a[href='#poptavka'], [data-inquiry-intro]",
    );
    // Na telefonu může být druhý odkaz až pod hlavním tlačítkem.
    const intro = introActions?.querySelector(".btn") ?? introActions;
    const closing = content?.querySelector(".final, .textile-catalog__help") ?? document.querySelector("footer");
    const form = pathname === "/kontakt" ? content?.querySelector("#poptavka") : null;
    const calculation = content?.querySelector("[data-inquiry-clearance]");
    let frame = 0;

    function update() {
      frame = 0;
      if (!bar) return;
      const height = document.documentElement.clientHeight;
      // U interaktivní ukázky ponecháme místo pro výsledek a jeho tlačítko.
      const passedIntro = intro
        ? intro.getBoundingClientRect().bottom <= (header?.getBoundingClientRect().bottom ?? 0)
        : window.scrollY > Math.min(height * 0.28, 180);
      const atClosing = closing && closing.getBoundingClientRect().top <= height;
      const bounds = form?.getBoundingClientRect();
      const formVisible = bounds && bounds.top <= height && bounds.bottom > 0;
      const result = calculation?.getBoundingClientRect();
      const nearResult = result && result.top < height && result.bottom > (header?.getBoundingClientRect().bottom ?? 0);
      const hidden = !passedIntro || Boolean(atClosing || formVisible || nearResult);
      if (hidden !== bar.inert) bar.inert = hidden;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    observer?.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    schedule();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      if (frame) cancelAnimationFrame(frame);
      bar.inert = true;
    };
  }, [pathname]);

  const action = (
    <>
      <span className="mobile-cta__photo">
        <Image src={workPhotos[pathname] ?? topic.photo} alt="" width={48} height={48} />
      </span>
      <span className="mobile-cta__copy">
        <span>{topic.label}</span>
        <span className="mobile-cta__hint">{topic.hint}</span>
      </span>
      <svg className="mobile-cta__arrow arr" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 20 20 4M5 4h15v15" />
      </svg>
    </>
  );
  const primary = "btn btn--solid mobile-cta__inquiry";

  return (
    <nav className="mobile-cta" aria-label="Rychlý kontakt" ref={ref} inert>
      {pathname === "/cookies" ? (
        <button type="button" className={primary} onClick={openConsent}>{action}</button>
      ) : (
        <Link href={topic.href} className={primary} data-contact-action="inquiry" data-contact-placement="floating_bar">
          {action}
        </Link>
      )}
      <a
        href={PHONE_HREF}
        className="mobile-cta__call"
        aria-label={`Zavolat na ${PHONE_DISPLAY}`}
        data-contact-action="phone"
        data-contact-placement="floating_bar"
      >
        <svg
          width="21"
          height="21"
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
        <span className="link-label">{PHONE_DISPLAY}</span>
      </a>
    </nav>
  );
}
