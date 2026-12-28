"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { documentTop, LERP, onScrollFrame } from "@/lib/motion";
import { mountCircleRow } from "./circleRowMotion";
import "@/styles/circle-motion.css";

function animateCircle(root: HTMLElement, fullViewport: boolean) {
  const stopRows = Array.from(root.querySelectorAll<HTMLElement>(".circle-row[data-pilot-sequence]"), mountCircleRow);
  const elements = Array.from(root.querySelectorAll<HTMLElement>("[data-pilot-enter]"));
  const headings = Array.from(root.querySelectorAll<HTMLElement>("[data-pilot-drift]"), element => ({
    element,
    hero: element.dataset.pilotDrift === "hero",
    top: 0,
    height: 0,
    position: NaN,
  }));
  const opening = root.querySelector("[data-pilot-opening]");
  const observers: IntersectionObserver[] = [];
  const visible = new Map<HTMLElement, number>();
  let nextStart = new WeakMap<Element, number>();
  let lastScroll = window.scrollY;
  let frame = 0;
  let observedHeight = 0;

  function measure() {
    for (const heading of headings) {
      heading.top = documentTop(heading.element);
      heading.height = heading.element.offsetHeight;
    }
  }

  const stopScrolling = headings.length ? onScrollFrame((scrollY, viewport) => {
    let moving = false;
    for (const heading of headings) {
      const progress = heading.hero ? Math.max(0, scrollY / viewport)
        : (viewport + 2 * (scrollY - heading.top) - heading.height) / (viewport + heading.height);
      const target = Math.max(-1, Math.min(1, progress));
      const current = Number.isFinite(heading.position) ? heading.position : target;
      const eased = current + (target - current) * LERP;
      const next = Math.abs(target - eased) < .0004 ? target : eased;
      if (heading.position !== next) heading.element.style.setProperty("--pilot-drift", next.toFixed(4));
      heading.position = next;
      if (next !== target) moving = true;
    }
    return moving;
  }) : undefined;

  function settle(element: HTMLElement) {
    for (const observer of observers) observer.unobserve(element);
    visible.delete(element);
    element.classList.remove("pilot-entering");
    element.classList.add("pilot-entered");
  }

  function interact(event: Event) {
    if (!(event.target instanceof Element)) return;
    // Při stisku se nesmí odkaz nebo tlačítko přesunout pod prstem před událostí click.
    if (opening && event.type === "focusin" && event.target.matches("a:active, button:active")) return;
    const target = event.target.closest<HTMLElement>("[data-pilot-enter]");
    if (target) settle(target);
    const control = event.target.closest("a, button, summary, input, select, textarea, label");
    if (control) {
      const group = control.closest("[data-pilot-controls]") ?? control;
      group.querySelectorAll<HTMLElement>("[data-pilot-enter]").forEach(settle);
    }
  }

  function startEntries() {
    frame = 0;
    const now = performance.now();
    // Po skoku na jinou část průvodce nečekáme na položky z předchozí obrazovky.
    if (opening && Math.abs(window.scrollY - lastScroll) > observedHeight / 2) {
      nextStart = new WeakMap();
    }
    lastScroll = window.scrollY;
    const mobile = window.innerWidth <= 700;
    const headingGap = mobile ? 300 : 200;
    const copyGap = mobile ? 190 : 150;
    let row: { group: Element; top: number; delay: number } | undefined;
    // Oba prahy mohou být překročeny v témže snímku. Nástupy drží pořadí textu v DOM.
    for (const element of elements) {
      const top = visible.get(element);
      if (top === undefined) continue;
      for (const observer of observers) observer.unobserve(element);
      const group = element.closest<HTMLElement>("[data-pilot-sequence]");
      if (group) {
        const circle = element.dataset.pilotEnter === "circle";
        const reading = group.dataset.pilotSequence === "reading";
        const remaining = Math.max(0, (nextStart.get(group) ?? now) - now);
        // V běžných skupinách zachovej dosavadní strop. V posloupnosti textu z něj nevytvářej společný nástup.
        let delay = reading ? remaining : Math.min(circle ? 800 : 600, remaining);
        // Když se odkryje více řádků naráz, další řádek navazuje na začátek předchozího.
        if (element.dataset.pilotEnter === "card") {
          if (row?.group === group && row.top !== top) delay = row.delay + (mobile ? copyGap : headingGap);
          if (row?.group !== group || row.top !== top) row = { group, top, delay };
        }
        const heading = element.dataset.pilotEnter === "heading";
        let gap = circle ? 100 : 150;
        if (reading && !circle) gap = heading ? headingGap : copyGap;
        element.style.setProperty("--pilot-entry-delay", Math.round(delay) + "ms");
        nextStart.set(group, now + delay + gap);
      }
      element.classList.add("pilot-entered", "pilot-entering");
    }
    visible.clear();
  }

  function observe() {
    if (window.innerHeight === observedHeight && observers.length) return;
    observedHeight = window.innerHeight;
    for (const observer of observers) observer.disconnect();
    observers.length = 0;
    const footer = root.classList.contains("footer__grid");
    const insets = footer ? [.10] : [.15, .20];
    if (opening) insets.push(0);
    for (const inset of insets) {
      observers.push(new IntersectionObserver(changes => {
        for (const change of changes) {
          const element = change.target as HTMLElement;
          if (change.isIntersecting && !element.classList.contains("pilot-entered")) visible.set(element, change.boundingClientRect.top);
          else visible.delete(element);
        }
        if (visible.size && !frame) frame = requestAnimationFrame(startEntries);
      }, { rootMargin: `0px 0px -${Math.round(observedHeight * (fullViewport ? 0 : inset))}px 0px` }));
    }
    for (const element of elements) {
      if (element.classList.contains("pilot-entered")) continue;
      // Úvod a ovládání mohou sahat až k okraji. Články počkají, až budou v záběru.
      const edge = opening && element.closest("[data-pilot-opening], [data-pilot-edge]");
      const index = edge ? 2 : element.closest("summary") ? 1 : 0;
      observers[index].observe(element);
    }
  }

  function end(event: AnimationEvent) {
    if (event.target instanceof HTMLElement && event.target.hasAttribute("data-pilot-enter") && event.animationName.startsWith("pilot-")) {
      event.target.classList.remove("pilot-entering");
    }
  }

  // Při pomalém načtení skriptů už CSS ukázalo obsah. Čtenáři ho znovu neschováme.
  if (opening && getComputedStyle(root).getPropertyValue("--pilot-visible").trim() === "1") {
    const shown = elements.filter(element => {
      const rect = element.getBoundingClientRect();
      return rect.height && rect.bottom > 0 && rect.top < window.innerHeight;
    });
    shown.forEach(settle);
  }

  // Pokud je další sekce vidět už při otevření, nejprve nastoupí úvodní text.
  if (opening && window.scrollY === 0) {
    const next = root.querySelector("[data-pilot-edge]")?.closest("[data-pilot-sequence]");
    if (next && next.getBoundingClientRect().top < window.innerHeight) {
      nextStart.set(next, performance.now() + (window.innerWidth <= 700 ? 800 : 620));
    }
  }

  measure();
  const resize = new ResizeObserver(measure);
  resize.observe(root);
  root.querySelectorAll("section, [data-pilot-drift]").forEach(node => resize.observe(node));
  observe();
  root.classList.add("pilot-motion-ready");
  window.addEventListener("resize", observe);
  root.addEventListener("toggle", measure, true);
  root.addEventListener("animationend", end);
  root.addEventListener("animationcancel", end);
  root.addEventListener("focusin", interact);
  root.addEventListener("click", interact);
  return () => {
    for (const stopRow of stopRows) stopRow();
    stopScrolling?.();
    resize.disconnect();
    for (const observer of observers) observer.disconnect();
    cancelAnimationFrame(frame);
    root.classList.remove("pilot-motion-ready");
    root.querySelectorAll(".pilot-entering").forEach(element => element.classList.remove("pilot-entering"));
    for (const heading of headings) heading.element.style.removeProperty("--pilot-drift");
    window.removeEventListener("resize", observe);
    root.removeEventListener("toggle", measure, true);
    root.removeEventListener("animationend", end);
    root.removeEventListener("animationcancel", end);
    root.removeEventListener("focusin", interact);
    root.removeEventListener("click", interact);
  };
}

export function CircleMotion({ children, className, sequence, fullViewport = false, persist = false }: {
  children: ReactNode;
  className: string;
  sequence?: "reading";
  /** V úvodu zobrazit i akce těsně nad spodním okrajem obrazovky. */
  fullViewport?: boolean;
  /** Zachovat průběh při změně adresy v dialogu nad stejným obsahem. */
  persist?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const motionKey = persist ? null : pathname;
  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window) || !("ResizeObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const configure = (reduced: boolean) => {
      stop?.();
      stop = reduced ? undefined : animateCircle(root, fullViewport);
    };
    const change = (event: MediaQueryListEvent) => configure(event.matches);
    configure(preference.matches);
    preference.addEventListener("change", change);
    return () => {
      preference.removeEventListener("change", change);
      stop?.();
      root.querySelectorAll<HTMLElement>(".pilot-entered").forEach(element => {
        element.classList.remove("pilot-entered");
        element.style.removeProperty("--pilot-entry-delay");
      });
    };
  }, [motionKey, fullViewport]);
  return <div ref={ref} className={className} data-pilot-sequence={sequence}>{children}</div>;
}
