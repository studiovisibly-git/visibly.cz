"use client";

import Image from "next/image";
import { RegionalLink } from "@/components/RegionalLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { openConsent } from "@/lib/consent";
import { projectFromPath } from "@/lib/workInquiries";
import { temaListy } from "@/lib/poptavka";
import { useProductInquiry } from "@/lib/product-inquiry";
import { PhoneLink } from "./PhoneLink";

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
    function findIntro() {
      const actions = content?.querySelector(
        ".hero__actions, .overview-opening .overview-actions, .solvent-opening .solvent-actions, " +
        ".opening-enquiry, .textile-catalog__actions, .contact-opening a[href='#poptavka'], [data-inquiry-intro]",
      );
      // Na telefonu může být druhý odkaz až pod hlavním tlačítkem.
      return actions?.querySelector(".btn") ?? actions;
    }
    let intro = findIntro();
    const closing = content?.querySelector(".final, .textile-catalog__help") ?? document.querySelector("footer");
    const form = pathname === "/kontakt" ? content?.querySelector("#poptavka") : null;
    const clearances = Array.from(content?.querySelectorAll("[data-inquiry-clearance]") ?? []);
    const home = content?.querySelector(".hero--home");
    const foot = home?.querySelector(".hero__foot");
    let limits: { from: number; until: number } | undefined;
    let frame = 0;

    function shouldHide() {
      // Na homepage se při posunu rozměry nemění. Na užších tabletech
      // může být pod vzorníkem ještě poptávka. Její obal při nástupu stojí.
      if (foot && observer && clearances.length === 1 && closing) {
        const y = window.scrollY;
        limits ??= {
          from: y + Math.max(foot.getBoundingClientRect().bottom, clearances[0].getBoundingClientRect().bottom)
            - (header?.getBoundingClientRect().bottom ?? 0),
          until: y + closing.getBoundingClientRect().top - document.documentElement.clientHeight,
        };
        return y < limits.from || y >= limits.until;
      }

      const height = document.documentElement.clientHeight;
      // Po načtení regionálního odkazu React nahradí původní tlačítko.
      if (intro && !intro.isConnected) intro = findIntro();
      // U interaktivní ukázky ponecháme místo pro výsledek a jeho tlačítko.
      const passedIntro = intro
        ? intro.getBoundingClientRect().bottom <= (header?.getBoundingClientRect().bottom ?? 0)
        : window.scrollY > Math.min(height * 0.28, 180);
      const atClosing = closing && closing.getBoundingClientRect().top <= height;
      const bounds = form?.getBoundingClientRect();
      const formVisible = bounds && bounds.top <= height && bounds.bottom > 0;
      const nearResult = clearances.some(element => {
        const bounds = element.getBoundingClientRect();
        return bounds.top < height && bounds.bottom > (header?.getBoundingClientRect().bottom ?? 0);
      });
      return !passedIntro || Boolean(atClosing || formVisible || nearResult);
    }

    function update() {
      frame = 0;
      if (!bar) return;
      const hidden = shouldHide();
      if (hidden !== bar.inert) bar.inert = hidden;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function invalidate() {
      limits = undefined;
      schedule();
    }

    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(invalidate);
    observer?.observe(document.body);
    if (home) {
      observer?.observe(home);
      if (foot) observer?.observe(foot);
      for (const element of clearances) observer?.observe(element);
      if (header) observer?.observe(header);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", invalidate);
    window.addEventListener("pageshow", invalidate);
    schedule();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", invalidate);
      window.removeEventListener("pageshow", invalidate);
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
    <nav key={pathname} className="mobile-cta" aria-label="Rychlý kontakt" ref={ref} inert>
      {pathname === "/cookies" ? (
        <button type="button" className={primary} onClick={openConsent}>{action}</button>
      ) : (
        <RegionalLink href={topic.href} className={primary} data-contact-action="inquiry" data-contact-placement="floating_bar">
          {action}
        </RegionalLink>
      )}
      <PhoneLink className="mobile-cta__call" placement="floating_bar" />
    </nav>
  );
}
