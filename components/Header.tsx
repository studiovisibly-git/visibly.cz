"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { ScrollCta } from "./ScrollCta";
import { LERP, onScrollFrame } from "@/lib/motion";
import { mainNav, studioLinks } from "@/lib/nav";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { poptavkaUrl, tematStranky } from "@/lib/poptavka";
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

export function Header() {
  const [open, setOpen] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const pathname = usePathname();
  /* I tlačítko v hlavičce nese, na které stránce se kliklo. */
  const productInquiry = useProductInquiry();
  // Lokální kotva zachová výběr služby i barvu modelu v adrese Kontaktu.
  const poptat = pathname === "/kontakt" ? "#poptavka"
    : (pathname === "/realizace" || pathname.startsWith("/reklama/reklamni-textil/katalog-malfini")) && productInquiry
    ? productInquiry : poptavkaUrl(tematStranky(pathname).slug);
  const headerRef = useRef<HTMLElement>(null);

  const menuRef = useRef<HTMLDialogElement>(null);

  // Dialog podrží fokus i zámek stránky až do konce prolnutí.
  useEffect(() => {
    const menu = menuRef.current;
    if (open || !menu?.open) return;
    const fade = menu.getAnimations().find((animation) =>
      "transitionProperty" in animation && animation.transitionProperty === "opacity"
    );
    if (!fade) {
      menu.close();
      return;
    }
    const finish = () => menu.close();
    fade.addEventListener("finish", finish);
    fade.addEventListener("cancel", finish);
    return () => {
      fade.removeEventListener("finish", finish);
      fade.removeEventListener("cancel", finish);
    };
  }, [open]);

  useEffect(() => {
    const menu = menuRef.current;
    if (!open || !menu) return;

    // Po prvním posunu už nápovědu nevracíme ani při otočení telefonu.
    const observer = new ResizeObserver(() => {
      setShowMore(menu.scrollHeight > menu.clientHeight);
    });
    observer.observe(menu);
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
    const links = menu.querySelectorAll<HTMLAnchorElement>("nav a, .mobile-menu__cta a");
    const next = Array.from(links).find((link) => link.getBoundingClientRect().bottom > edge);
    if (!next) return;

    next.focus({ preventScroll: true });
    next.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  useEffect(() => {
    menuRef.current?.close();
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

          <nav className="nav" aria-label="Hlavní navigace">
            {mainNav.map((item) => (
              <div className="nav__item" key={item.href}>
                <Link
                  href={item.href}
                  className="nav__link"
                  aria-current={
                    pathname === item.href || (item.children && pathname.startsWith(`${item.href}/`))
                      ? "page"
                      : undefined
                  }
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mega">
                    <Link href={item.href} className="mega__hub">
                      Přehled: {item.label}
                    </Link>
                    <span className="mega__rule" aria-hidden="true" />
                    {item.children.map((child) => (
                      <Link href={child.href} key={child.href} className="mega__link">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="header__actions">
            <ThemeToggle />
            <Link href={poptat} className="btn header__cta">
              Poptat výrobu
            </Link>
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
              setOpen(true);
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
        data-closing={!open || undefined}
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClose={() => {
          setOpen(false);
          setShowMore(false);
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) {
            event.currentTarget.close();
          }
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
              onClick={() => setOpen(false)}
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

        <nav aria-label="Mobilní navigace">
          {mainNav.map((item) => (
            <div className="mobile-menu__group" key={item.href}>
              <Link
                href={item.href}
                className="mobile-menu__link"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="mobile-menu__sub">
                  {item.children.map((child) => (
                    <Link
                      href={child.href}
                      key={child.href}
                      aria-current={pathname === child.href ? "page" : undefined}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mobile-menu__sub mobile-menu__extra">
            {studioLinks.map((link) => (
              <Link href={link.href} key={link.href} aria-current={pathname === link.href ? "page" : undefined}>
                {link.label}
              </Link>
            ))}
            <Link href="/pruvodce" aria-current={pathname === "/pruvodce" ? "page" : undefined}>Průvodce</Link>
            <Link href="/pro-agentury" aria-current={pathname === "/pro-agentury" ? "page" : undefined}>Pro agentury</Link>
          </div>
        </nav>

        <div className="mobile-menu__cta">
          <Link href={poptat} className="btn">
            Poptat výrobu
          </Link>
          <p className="hero__note" style={{ marginTop: "1rem" }}>
            Nebo rovnou zavolejte: <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </p>
        </div>
      </dialog>
    </>
  );
}
