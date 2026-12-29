"use client";

import Link from "next/link";
import { RegionalLink } from "@/components/RegionalLink";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";
import { ScrollCta } from "./ScrollCta";
import { LERP, onScrollFrame } from "@/lib/motion";
import { temaListy } from "@/lib/poptavka";
import { projectFromPath } from "@/lib/workInquiries";
import { useProductInquiry } from "@/lib/product-inquiry";

/** Logo (černý kruh „visibly") + tagline, který se scrollem mizí a logo se zmenšuje.
    Řízeno CSS proměnnou --logo-progress (0 nahoře → 1 po odscrollování), stejně jako živý web. */
function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className={`logo${compact ? " logo--compact" : ""}`} aria-label="Visibly — úvodní stránka">
      <span className="logo__mark" aria-hidden="true">
        <img src="/visibly-logo.svg" alt="" width={80} height={80} />
      </span>
      {!compact && (
        <span className="logo__tag" aria-hidden="true">
          Reklama &amp; tisk se sídlem
          <br />v srdci Slezska.
        </span>
      )}
      <span className="sr-only">Visibly — reklama a tisk se sídlem v srdci Slezska</span>
    </Link>
  );
}

/** Puntíky ze šablony (původně PNG 500×500, středy 150/350, poloměr 57,5). */
function DotsIcon() {
  return (
    <svg className="nav-toggle__dots" viewBox="0 0 500 500" fill="currentColor" aria-hidden="true">
      <circle cx="150" cy="150" r="57.5" />
      <circle cx="350" cy="150" r="57.5" />
      <circle cx="150" cy="350" r="57.5" />
      <circle cx="350" cy="350" r="57.5" />
    </svg>
  );
}

export function Header({ guideServices }: { guideServices: Record<string, string> }) {
  const [phase, setPhase] = useState<"closed" | "open" | "closing">("closed");
  const open = phase === "open";
  const [showMore, setShowMore] = useState(false);
  const pathname = usePathname();
  const desktopNav = useMemo(() => <DesktopNav pathname={pathname} />, [pathname]);
  /* I tlačítko v hlavičce nese, na které stránce se kliklo. */
  const productInquiry = useProductInquiry();
  const poptat = projectFromPath(pathname)?.href ?? temaListy(guideServices[pathname] ?? pathname, productInquiry).href;
  const inquirySubject = pathname === "/reklamni-plochy-opava" ? "pronájem" : "výrobu";
  const headerRef = useRef<HTMLElement>(null);

  const menuRef = useRef<HTMLDialogElement>(null);
  const menuAnchor = useRef("");

  // Dialog podrží fokus i zámek stránky až do zavření kruhového výřezu.
  useEffect(() => {
    const menu = menuRef.current;
    if (phase !== "closing" || !menu?.open) return;
    const exit = menu.getAnimations().find((animation) =>
      "transitionProperty" in animation && animation.transitionProperty === "clip-path"
    );
    if (!exit) {
      menu.close();
      return;
    }
    const finish = () => menu.close();
    exit.addEventListener("finish", finish);
    exit.addEventListener("cancel", finish);
    return () => {
      exit.removeEventListener("finish", finish);
      exit.removeEventListener("cancel", finish);
    };
  }, [phase]);

  useEffect(() => {
    const menu = menuRef.current;
    const nav = menu?.querySelector("nav");
    if (!open || !menu || !nav) return;

    // Po prvním posunu už nápovědu nevracíme ani při otočení telefonu.
    const observer = new ResizeObserver(() => {
      // Do scrollHeight dočasně zasahují i řádky, které právě odjíždějí.
      const bottom = nav.offsetTop + nav.offsetHeight + parseFloat(getComputedStyle(menu).paddingBottom);
      setShowMore(Math.round(bottom) > menu.clientHeight);
    });
    observer.observe(menu);
    observer.observe(nav);
    const stop = () => {
      observer.disconnect();
      menu.removeEventListener("scroll", dismiss);
    };
    const dismiss = () => {
      // Reset scrollTop při opětovném otevření také vyvolá scroll.
      if (menu.scrollTop <= 0) return;
      stop();
      setShowMore(false);
    };
    menu.addEventListener("scroll", dismiss);
    return stop;
  }, [open]);

  function scrollToMore(event: React.MouseEvent<HTMLButtonElement>) {
    const menu = menuRef.current;
    if (!menu) return;

    // Navážeme prvním řádkem, který už zasahuje do přechodu.
    const edge = event.currentTarget.getBoundingClientRect().top - 16;
    const links = menu.querySelectorAll<HTMLAnchorElement>("nav a");
    const next = Array.from(links).find(link =>
      !link.closest("details:not([open])") && link.getBoundingClientRect().bottom > edge
    );
    if (!next) return;

    next.focus({ preventScroll: true });
    const group = next.closest(".mobile-nav__group");
    const target = group?.querySelector("a") === next ? group : next;
    target.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  useEffect(() => {
    // Až nová stránka překryje původní obsah, můžeme jej odkrýt i s novou lištou.
    if (menuRef.current?.open) setPhase("closing");
  }, [pathname]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 960px)");
    const closeOnDesktop = () => {
      if (!mobile.matches) menuRef.current?.close();
    };
    mobile.addEventListener("change", closeOnDesktop);
    return () => mobile.removeEventListener("change", closeOnDesktop);
  }, []);

  /* Scroll-linked progress: tagline fade + logo shrink (jako --visibly-logo-text-progress na živém webu).
     Běží na sdíleném tickeru. Progress se hýbe jen prvních 90 px scrollu, pak
     je konstantní — dál se už nic nepřepočítává. */
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    let last = "";
    let cur: number | null = null;
    return onScrollFrame((scrollY) => {
      if (menuRef.current?.open) return;
      const target = Math.min(scrollY / 90, 1);
      // Dojíždění (smoothing) — plynulé i při zmeškaném snímku.
      if (cur === null) cur = target;
      cur += (target - cur) * LERP;
      if (Math.abs(target - cur) < 0.002) cur = target;
      const next = cur.toFixed(3);
      if (next !== last) {
        last = next;
        el.style.setProperty("--logo-progress", next);
      }
      return cur !== target;
    });
  }, []);

  return (
    <>
      <header className="header" ref={headerRef}>
        <div className="container header__inner">
          <div className="header__logo">
            <Logo />
          </div>

          {desktopNav}

          <div className="header__actions">
            <ThemeToggle />
            <RegionalLink href={poptat} className="btn header__cta" aria-label={`Poptat ${inquirySubject}`}>
              <span>Poptat<span className="header__cta-detail"> {inquirySubject}</span></span>
            </RegionalLink>
          </div>

          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => {
              const menu = menuRef.current;
              if (!menu) return;
              // Zachovat přesnou velikost a polohu loga i během dojezdu po posunu.
              const progress = headerRef.current?.style.getPropertyValue("--logo-progress");
              menu.style.setProperty("--logo-progress", progress || "0");
              menu.showModal();
              menu.scrollTop = 0;
              setPhase("open");
            }}
          >
            <DotsIcon />
            <span>Menu</span>
          </button>
        </div>
      </header>

      <dialog
        ref={menuRef}
        className="mobile-menu"
        id="mobile-menu"
        aria-label="Menu"
        data-closing={phase === "closing" || undefined}
        onCancel={(event) => {
          event.preventDefault();
          setPhase("closing");
        }}
        onClose={(event) => {
          event.currentTarget.querySelectorAll("details[open]").forEach(item => item.removeAttribute("open"));
          setPhase("closed");
          setShowMore(false);
          // Během zavírání je cíl mimo dialog neaktivní. Fokus předáme až teď.
          if (menuAnchor.current && menuAnchor.current === location.hash) {
            document.getElementById(menuAnchor.current.slice(1))?.focus({ preventScroll: true });
          }
          menuAnchor.current = "";
        }}
        onClick={(event) => {
          const link = event.target instanceof Element && event.target.closest("a");
          if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          menuAnchor.current = link.hash;
          // U stejné cesty (včetně kotvy) a volání se pathname nezmění.
          if (link.origin !== location.origin || link.pathname === pathname) setPhase("closing");
        }}
      >
        <div className="mobile-menu__top">
          <div className="header__logo">
            <Logo compact />
          </div>
          <div className="mobile-menu__tools">
            <ThemeToggle className="theme-toggle--wide" />
            <button
              autoFocus
              type="button"
              className="nav-toggle mobile-menu__close"
              aria-label="Zavřít menu"
              onClick={() => setPhase("closing")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4L20 20M20 4L4 20" stroke="currentColor" strokeWidth="2.5" />
              </svg>
              <span>Zavřít</span>
            </button>
          </div>
        </div>

        <div className="mobile-menu__more" inert={!showMore}>
          <ScrollCta onClick={scrollToMore}>Další položky</ScrollCta>
        </div>

        <MobileNav pathname={pathname} poptat={poptat} inquirySubject={inquirySubject} />
      </dialog>
    </>
  );
}
