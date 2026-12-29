"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { desktopNav, studioLinks } from "@/lib/nav";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";

function StudioLinks({ pathname }: { pathname: string }) {
  return (
    <div className="container mega__inner mega__studio">
      {studioLinks.map(({ href, label, photo, detail }) => (
        <Link key={href} href={href} className="mega__service" aria-current={pathname === href ? "page" : undefined}>
          <Media media={{ label, variant: "circle", src: photo, alt: "" }} sizes="156px" />
          <div>
            <span className="arrow-link"><LinkLabel>{label}</LinkLabel></span>
            <p>{detail}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function DesktopNav({ pathname }: { pathname: string }) {
  const nav = useRef<HTMLElement>(null);
  const timer = useRef<number>(undefined);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const cancelHover = useCallback(() => window.clearTimeout(timer.current), []);
  const show = useCallback((key: string | null) => {
    cancelHover();
    setActive(key);
  }, [cancelHover]);

  // Při šikmém přejezdu z názvu do nabídky může kurzor krátce potkat sousední obor.
  function hover(key: string | null) {
    cancelHover();
    if (key !== active) timer.current = window.setTimeout(() => setActive(key), active ? 180 : 110);
  }

  useEffect(() => {
    setReady(true);
    show(null);
    const mobile = window.matchMedia("(max-width: 960px)");
    const close = () => show(null);
    mobile.addEventListener("change", close);
    return () => {
      cancelHover();
      mobile.removeEventListener("change", close);
    };
  }, [pathname, cancelHover, show]);

  useEffect(() => {
    if (!active) return;
    function dismiss(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) show(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const button = nav.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]');
      if (button?.parentElement?.contains(document.activeElement)) button.focus({ preventScroll: true });
      show(null);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [active, show]);

  return (
    <nav ref={nav} className="nav" aria-label="Hlavní navigace" data-ready={ready || undefined}
      onPointerLeave={event => {
        if (event.pointerType === "mouse" && !event.currentTarget.querySelector(".mega :focus-visible")) hover(null);
      }}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest("a")) show(null);
      }}
    >
      {desktopNav.map(item => {
        const studio = "services" in item;
        const key = studio ? "studio" : item.href.slice(1);
        const hasPanel = studio || !!item.groups;
        const expanded = key === active;
        const panelId = `nabidka-${key}`;
        return (
          <div className="nav__item" key={key}
            onBlur={event => {
              if (expanded && !event.currentTarget.contains(event.relatedTarget)) show(null);
            }}
            onPointerEnter={event => {
              if (event.pointerType === "mouse") hover(hasPanel ? key : null);
            }}
            onKeyDown={event => {
              if (event.key !== "ArrowDown" || !hasPanel || (event.target as Element).closest(".mega")) return;
              event.preventDefault();
              const first = event.currentTarget.querySelector<HTMLAnchorElement>(".mega a");
              show(key);
              requestAnimationFrame(() => first?.focus());
            }}
          >
            {!studio && (
              <Link href={item.href} className="nav__link"
                aria-current={pathname === item.href ? "page" : pathname.startsWith(`${item.href}/`) ? "location" : undefined}
              >
                {item.label}
              </Link>
            )}
            {hasPanel && (
              <>
                <button className={studio ? "nav__expand nav__studio" : "nav__expand"} type="button"
                  aria-expanded={expanded} aria-controls={panelId}
                  aria-current={studio && item.services.some(link => link.href === pathname) ? "location" : undefined}
                  aria-label={studio ? undefined : `Nabídka – ${item.label}`} onClick={() => show(expanded ? null : key)}>
                  {studio && <span className="nav__link">{item.label}</span>}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                <div className="mega" id={panelId} onPointerEnter={cancelHover}>
                  {studio ? <StudioLinks pathname={pathname} /> : item.groups && (
                    <div className="container mega__inner">
                      {item.groups.map(({ title, links }) => (
                        <div key={title} className="mega__group">
                          <div className="eyebrow">{title}</div>
                          <ul aria-label={title}>
                            {links.map(link => (
                              <li key={link.href}>
                                <Link className="mega__link" href={link.href}
                                  aria-current={pathname === link.href ? "page" : undefined}>
                                  <LinkLabel>{link.label}</LinkLabel>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link href={item.href} className="mega__hub">
                        <Media media={{ label: item.label, variant: "circle", src: item.photo, alt: "" }} sizes="220px" />
                        <span className="arrow-link"><LinkLabel>{item.overview}</LinkLabel></span>
                      </Link>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        );
      })}
    </nav>
  );
}
