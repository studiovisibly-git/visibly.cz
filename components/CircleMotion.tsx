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
  const observers: IntersectionObserver[] = [];
  const visible = new Set<HTMLElement>();
  const nextStart = new WeakMap<Element, number>();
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
    const target = event.target.closest<HTMLElement>("[data-pilot-enter]");
    if (target) settle(target);
    const control = event.target.closest("a, button, summary");
    if (control) {
      const group = control.closest("[data-pilot-controls]") ?? control;
      group.querySelectorAll<HTMLElement>("[data-pilot-enter]").forEach(settle);
    }
  }

  function startEntries() {
    frame = 0;
    const now = performance.now();
    const mobile = window.innerWidth <= 700;
    const headingGap = mobile ? 300 : 200;
    const copyGap = mobile ? 190 : 150;
    // Oba prahy mohou být překročeny v témže snímku. Nástupy drží pořadí textu v DOM.
    for (const element of elements) {
      if (!visible.has(element)) continue;
      for (const observer of observers) observer.unobserve(element);
      const group = element.closest<HTMLElement>("[data-pilot-sequence]");
      if (group) {
        const circle = element.dataset.pilotEnter === "circle";
        const reading = group.dataset.pilotSequence === "reading";
        const remaining = Math.max(0, (nextStart.get(group) ?? now) - now);
        // V běžných skupinách zachovej dosavadní strop. V posloupnosti textu z něj nevytvářej společný nástup.
        const delay = reading ? remaining : Math.min(circle ? 800 : 600, remaining);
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
    for (const inset of footer ? [.10] : [.15, .20]) {
      observers.push(new IntersectionObserver(changes => {
        for (const change of changes) {
          const element = change.target as HTMLElement;
          if (change.isIntersecting && !element.classList.contains("pilot-entered")) visible.add(element);
          else visible.delete(element);
        }
        if (visible.size && !frame) frame = requestAnimationFrame(startEntries);
      }, { rootMargin: `0px 0px -${Math.round(observedHeight * (fullViewport ? 0 : inset))}px 0px` }));
    }
    for (const element of elements) {
      if (!element.classList.contains("pilot-entered")) observers[element.closest("summary") ? 1 : 0].observe(element);
    }
  }

  function end(event: AnimationEvent) {
    if (event.target instanceof HTMLElement && event.target.hasAttribute("data-pilot-enter") && event.animationName.startsWith("pilot-")) {
      event.target.classList.remove("pilot-entering");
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
