"use client";

import { readConsent } from "./consent";

type LeadStep = "lead_form_start" | "lead_form_step_complete" | "lead_form_submit_attempt" | "lead_form_error";
type ContactEvent = "contact_cta_click" | "contact_phone_click" | "contact_email_click" | "contact_maps_click";
type Details = { step?: number; reason?: "validation" | "network" | "server" | "rate_limit" };
const HOSTS = new Set(["www.visibly.cz", "visibly.cz"]);
const PLACEMENTS = new Set(["mobile_bar", "desktop_bar", "header", "footer", "contact_panel", "content", "navigation", "form_fallback"]);
const CATEGORIES = new Set(["tisk", "polep", "reklama", "textil", "studio", "poradit", "other"]);
// Only service codes from the catalogue. Landing pages, cities and free text
// are deliberately excluded. The receipt must confirm the same service group.
const products = new Map<string, string>(Object.entries({
  tisk: ["velkoformatovy-tisk", "bannery-a-plachty", "samolepky-a-folie", "potisk-predmetu",
    "tapety", "roll-upy", "billboardy-a-citylighty", "plakaty", "letaky", "tiskoviny",
    "pos-materialy", "tisk-fotoobrazu", "uv-tisk-na-desky", "solventni-tisk"],
  polep: ["polepy-aut", "polepy-dodavek", "polepy-vyloh", "interierove-polepy", "rezana-grafika"],
  reklama: ["reklamni-cedule", "svetelna-reklama", "3d-loga", "venkovni-reklama",
    "interierova-reklama", "orientacni-systemy", "reklamni-predmety"],
  studio: ["navrh-loga-a-vizualni-identity", "webdesign"],
  textil: ["reklamni-textil"],
}).flatMap(([group, codes]) => codes.map(code => [code, group] as const)));

const acceptedInProgress = new Set<string>();

export function isAnalyticsHost() {
  return typeof window !== "undefined" && HOSTS.has(window.location.hostname);
}

function canTrack() {
  return isAnalyticsHost() && readConsent()?.analytics === true && typeof window.gtag === "function";
}

export function trackLeadStep(name: LeadStep, details: Details = {}) {
  try {
    if (!canTrack()) return;
    const params: Record<string, string> = {};
    if (details.step === 1 || details.step === 2) params.lead_step = String(details.step);
    if (details.reason) params.lead_error_reason = details.reason;
    window.gtag?.("event", name, params);
  } catch {
    // Analytics must never interrupt a form interaction.
  }
}

export async function trackAcceptedLead(analyticsClaim: string, product?: string) {
  if (!canTrack() || acceptedInProgress.has(analyticsClaim)) return;
  acceptedInProgress.add(analyticsClaim);
  try {
    const response = await fetch("/api/poptavka/mereni", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ claim: analyticsClaim }),
      keepalive: true,
    });
    if (!response.ok || !canTrack()) return;
    const result = await response.json();
    if (result.accepted === true && canTrack()) {
      const category = CATEGORIES.has(result.category) ? result.category : "other";
      window.gtag?.("event", "generate_lead", {
        lead_service: category,
        ...(product && products.get(product) === category ? { lead_product: product } : {}),
      });
    }
  } catch {
    // The confirmed receipt is stored independently of Google Analytics.
  } finally {
    acceptedInProgress.delete(analyticsClaim);
  }
}

function clickEvent(anchor: HTMLAnchorElement): ContactEvent | undefined {
  if (anchor.protocol === "tel:") return "contact_phone_click";
  if (anchor.protocol === "mailto:") return "contact_email_click";
  if (anchor.dataset.contactAction === "maps") return "contact_maps_click";
  if (anchor.origin !== location.origin) return;
  if (anchor.hash === "#poptavka" && anchor.pathname === "/kontakt") return "contact_cta_click";
  if (anchor.pathname === "/kontakt" && location.pathname !== "/kontakt") return "contact_cta_click";
}

export function reportContactClick(event: MouseEvent) {
  if (!canTrack() || !event.isTrusted || !(event.target instanceof Element)) return;
  const anchor = event.target.closest("a[href]");
  if (!(anchor instanceof HTMLAnchorElement)) return;
  // Přechod z přehledu není odeslaná poptávka. Pouze kód výrobku a druh
  // odkazu, bez parametrů s rozměry, lokalitou nebo obsahem zadání.
  if ((location.pathname === "/tisk" || location.pathname === "/moravskoslezsky-kraj") && anchor.origin === location.origin && anchor.closest("main")) {
    const product = anchor.pathname.split("/").at(-1);
    const printedProduct = /^\/(?:tisk|technologie)\/[^/]+$/.test(anchor.pathname) && product && products.get(product) === "tisk";
    const relatedProduct = location.pathname === "/tisk" &&
      (anchor.pathname === "/polepy/polepy-vyloh" || anchor.pathname === "/reklama/reklamni-cedule");
    if (printedProduct || relatedProduct) {
      const example = anchor.dataset.printExample !== undefined;
      const kind = example ? "example" : anchor.hash ? "configurator" : "detail";
      window.gtag?.("event", "print_product_click", { lead_product: product, print_link: kind });
      return;
    }
  }
  const eventName = clickEvent(anchor);
  if (!eventName) return;
  let explicit = anchor.dataset.contactPlacement;
  if (explicit === "floating_bar") {
    explicit = window.matchMedia("(max-width: 760px)").matches ? "mobile_bar" : "desktop_bar";
  }
  const placement = explicit && PLACEMENTS.has(explicit) ? explicit
    : anchor.closest(".contact-panel") ? "contact_panel"
    : anchor.closest("header") ? "header"
    : anchor.closest("footer") ? "footer"
    : anchor.closest("nav") ? "navigation"
    : "content";
  window.gtag?.("event", eventName, { contact_placement: placement });
}
