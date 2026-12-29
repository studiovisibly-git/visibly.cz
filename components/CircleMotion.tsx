"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { documentTop, LERP, onScrollFrame } from "@/lib/motion";
import { mountCircleRow } from "./circleRowMotion";
import "@/styles/circle-motion.css";

function animateCircle(root: HTMLElement, fullViewport: boolean, dynamic: boolean) {
  const stopRows = Array.from(root.querySelectorAll<HTMLElement>(".circle-row[data-pilot-sequence]"), mountCircleRow);
  const entries = () => root.querySelectorAll<HTMLElement>("[data-pilot-enter]:not(.pilot-entered)");
  let elements = entries();
  const headings = Array.from(root.querySelectorAll<HTMLElement>("[data-pilot-drift]"), element => ({
    element,
    hero: element.dataset.pilotDrift === "hero",
    top: 0,
    height: 0,
    position: NaN,
  }));
  const opening = root.querySelector("[data-pilot-opening]");
  const home = opening?.classList.contains("hero--home");
  const observers: IntersectionObserver[] = [];
  const visible = new Map<HTMLElement, number>();
  let nextStart = new WeakMap<Element, number>();
  let lastScroll = window.scrollY;
  let previousY = lastScroll;
  let previousTime = performance.now();
  let fastUntil = home && lastScroll > 0 ? previousTime + 150 : 0;
  let frame = 0;
  const touch = window.matchMedia("(pointer: coarse)");
  let observedWidth = 0;
  let observedHeight = 0;

  function measure() {
    for (const heading of headings) {
      heading.top = documentTop(heading.element);
      heading.height = heading.element.offsetHeight;
    }
  }

  const stopScrolling = headings.length || home ? onScrollFrame((scrollY, viewport) => {
    // Při průjezdu přes dvě obrazovky za sekundu by se obsah teprve
    // objevoval ve chvíli, kdy už mizí z okna. Využijeme stávající snímky.
    if (home) {
      const now = performance.now();
      const elapsed = Math.max(8, Math.min(100, now - previousTime));
      if (Math.abs(scrollY - previousY) > viewport * 2 * elapsed / 1000) fastUntil = now + 150;
      previousY = scrollY;
      previousTime = now;
    }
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
    element.classList.remove("pilot-entering", "pilot-waiting");
    element.classList.add("pilot-entered");
  }

  function interact(event: Event) {
    if (!(event.target instanceof Element)) return;
    // Při stisku se nesmí odkaz nebo tlačítko přesunout pod prstem před událostí click.
    if (event.type === "focusin" && event.target.matches(":active:not(:focus-visible)")) return;
    const target = event.target.closest<HTMLElement>("[data-pilot-enter]");
    if (target) settle(target);
    const control = event.target.closest("a, button, summary, input, select, textarea, label");
    if (control) {
      // U odkazu na kartu nebo u summary se animuje obsah uvnitř ovladače.
      control.querySelectorAll<HTMLElement>(".pilot-waiting, .pilot-entering").forEach(settle);
      // Kliknutí v prvním kroku nesmí přeskočit nástupy dalších kroků pod obrazovkou.
      control.closest("[data-pilot-controls]")?.querySelectorAll<HTMLElement>(".pilot-entering").forEach(settle);
    }
  }

  function startEntries() {
    frame = 0;
    const now = performance.now();
    // Po skoku na jinou část stránky nečekáme na položky z předchozí obrazovky.
    if (Math.abs(window.scrollY - lastScroll) > observedHeight / 2) {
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
      if (now < fastUntil) {
        settle(element);
        continue;
      }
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
      element.classList.remove("pilot-waiting");
      element.classList.add("pilot-entered", "pilot-entering");
    }
    visible.clear();
  }

  function register() {
    for (const element of elements) {
      if (element.classList.contains("pilot-entered")) continue;
      // Jen úvod a výslovně označené ovládání začínají už u spodní hrany.
      const edge = element.closest("[data-pilot-opening], [data-pilot-edge]");
      const index = edge ? 2 : element.closest("summary") ? 1 : 0;
      (observers[index] ?? observers[0]).observe(element);
      element.classList.add("pilot-waiting");
    }
  }

  function observe() {
    const { innerWidth: width, innerHeight: height } = window;
    // Observer sám sleduje viditelnou oblast. Při zasouvání lišty prohlížeče
    // stačí ponechat jeho spodní odsazení a nepřeregistrovat celou stránku.
    if (observers.length && width === observedWidth &&
        (height === observedHeight || (touch.matches && Math.abs(height - observedHeight) < observedHeight * .2))) return;
    observedWidth = width;
    observedHeight = height;
    for (const observer of observers) observer.disconnect();
    observers.length = 0;
    const footer = root.classList.contains("footer__grid");
    const insets = fullViewport ? [0] : footer ? [.10] : [.15, .20, 0];
    for (const inset of insets) {
      observers.push(new IntersectionObserver(changes => {
        for (const change of changes) {
          const element = change.target as HTMLElement;
          if (change.isIntersecting && !element.classList.contains("pilot-entered")) visible.set(element, change.boundingClientRect.top);
          else visible.delete(element);
        }
        if (visible.size && !frame) frame = requestAnimationFrame(startEntries);
      }, { rootMargin: `0px 0px -${Math.round(observedHeight * inset)}px 0px` }));
    }
    register();
  }

  function end(event: AnimationEvent) {
    if (event.target instanceof HTMLElement && event.target.hasAttribute("data-pilot-enter") && event.animationName.startsWith("pilot-")) {
      event.target.classList.remove("pilot-entering");
    }
  }

  // Při pomalém načtení skriptů už CSS ukázalo obsah. Čtenáři ho znovu neschováme.
  if (getComputedStyle(root).getPropertyValue("--pilot-visible").trim() === "1") {
    const shown = Array.from(elements).filter(element => {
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
  // Nová pole poptávky i filtrované karty se mohou objevit až po načtení.
  // Odpojíme i dosud neviděné položky z předchozího výběru.
  const additions = dynamic ? new MutationObserver(changes => {
    const hasEntries = (node: Node) => node instanceof Element
      && (node.matches("[data-pilot-enter]") || node.querySelector("[data-pilot-enter]"));
    if (!changes.some(change => [...change.addedNodes, ...change.removedNodes].some(hasEntries))) return;
    for (const observer of observers) observer.disconnect();
    visible.clear();
    elements = entries();
    register();
  }) : null;
  additions?.observe(root, { childList: true, subtree: true });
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
    additions?.disconnect();
    for (const observer of observers) observer.disconnect();
    cancelAnimationFrame(frame);
    root.classList.remove("pilot-motion-ready");
    root.querySelectorAll(".pilot-entering, .pilot-waiting").forEach(element => element.classList.remove("pilot-entering", "pilot-waiting"));
    for (const heading of headings) heading.element.style.removeProperty("--pilot-drift");
    window.removeEventListener("resize", observe);
    root.removeEventListener("toggle", measure, true);
    root.removeEventListener("animationend", end);
    root.removeEventListener("animationcancel", end);
    root.removeEventListener("focusin", interact);
    root.removeEventListener("click", interact);
  };
}

export function CircleMotion({ children, className, sequence, fullViewport = false, persist = false, dynamic = false, ...props }: {
  children: ReactNode;
  className: string;
  sequence?: "reading" | "";
  "aria-busy"?: boolean;
  /** V úvodu zobrazit i akce těsně nad spodním okrajem obrazovky. */
  fullViewport?: boolean;
  /** Zachovat průběh při změně adresy v dialogu nad stejným obsahem. */
  persist?: boolean;
  /** Sledovat i dodatečně vložené položky seznamu. */
  dynamic?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const motionKey = persist ? null : pathname;
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window) || !("ResizeObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const configure = (reduced: boolean) => {
      stop?.();
      stop = reduced ? undefined : animateCircle(root, fullViewport, dynamic);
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
  }, [motionKey, fullViewport, dynamic]);
  return <div ref={ref} {...props} className={className} data-pilot-root="" data-pilot-sequence={sequence}>{children}</div>;
}
