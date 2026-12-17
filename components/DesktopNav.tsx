"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { mainNav } from "@/lib/nav";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";

const items = mainNav.map(item => {
  if (!item.children) return { ...item, groups: null };
  const links = item.children;
  const groups = Array.from(new Set(links.map(link => link.group)), title => ({
    title, links: links.filter(link => link.group === title),
  }));
  return { ...item, groups };
});

export function DesktopNav({ pathname }: { pathname: string }) {
  const nav = useRef<HTMLElement>(null);
  const timer = useRef<number>(undefined);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const cancelHover = useCallback(() => window.clearTimeout(timer.current), []);
  const show = useCallback((href: string | null) => {
    cancelHover();
    setActive(href);
  }, [cancelHover]);

  // Při šikmém přejezdu z názvu do nabídky může kurzor krátce potkat sousední obor.
  function hover(href: string | null) {
    cancelHover();
    if (href !== active) timer.current = window.setTimeout(() => setActive(href), active ? 180 : 110);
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
      {items.map(item => {
        const expanded = item.href === active;
        const panelId = `nabidka-${item.href.slice(1)}`;
        return (
          <div className="nav__item" key={item.href}
            onBlur={event => {
              if (expanded && !event.currentTarget.contains(event.relatedTarget)) show(null);
            }}
            onPointerEnter={event => {
              if (event.pointerType === "mouse") hover(item.groups ? item.href : null);
            }}
            onKeyDown={event => {
              if (event.key !== "ArrowDown" || !item.groups || (event.target as Element).closest(".mega")) return;
              event.preventDefault();
              const first = event.currentTarget.querySelector<HTMLAnchorElement>(".mega a");
              show(item.href);
              requestAnimationFrame(() => first?.focus());
            }}
          >
            <Link href={item.href} className="nav__link"
              aria-current={pathname === item.href ? "page" : pathname.startsWith(`${item.href}/`) ? "location" : undefined}
            >
              {item.label}
            </Link>
            {item.groups && (
              <>
                <button className="nav__expand" type="button" aria-expanded={expanded} aria-controls={panelId}
                  aria-label={`Nabídka – ${item.label}`} onClick={() => show(expanded ? null : item.href)}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                <div className="mega" id={panelId} onPointerEnter={cancelHover}>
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
                </div>
              </>
            )}
          </div>
        );
      })}
    </nav>
  );
}
