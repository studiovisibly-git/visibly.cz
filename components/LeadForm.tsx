"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { projectForForm } from "@/lib/workInquiries";
import { useSearchParams } from "next/navigation";
import { trackAcceptedLead, trackLeadStep } from "@/lib/contact-analytics";
import { AGENCY_SLUG, agencyFields, outdatedSplit } from "@/lib/agency-order";
import { agencyBatch } from "@/lib/agency-batch";
import { editAgencyHref, readAgencyDraft } from "@/lib/agency-draft";
import { finishingBrief } from "@/lib/finishing-order";
import { flyerFields } from "@/lib/flyer-order";
import { cutFields } from "@/lib/cut-order";
import { WEB_SLUG, webFields } from "@/lib/web-order";
import { interiorWrapFields } from "@/lib/interior-wrap";
import { giftFields } from "@/lib/gift-order";
import { identityFields } from "@/lib/identity-order";
import { letterFields } from "@/lib/letter-order";
import { lightFields } from "@/lib/light-order";
import { brandingFields } from "@/lib/branding-order";
import { wayfindingFields } from "@/lib/wayfinding-order";
import { exteriorFields } from "@/lib/exterior-order";
import { posFields } from "@/lib/pos-order";
import { posterFields } from "@/lib/poster-order";
import { objectDescription } from "@/lib/print-objects";
import { RegionalLink } from "@/components/RegionalLink";
import { boardFields } from "@/lib/board-order";
import { solventFields } from "@/lib/solvent-order";
import { bannerBatch } from "@/lib/banner-batch";
import { editBannerHref, readBannerDraft } from "@/lib/banner-draft";
import { bannerFields } from "@/lib/banner-order";
import { largeFormatFields } from "@/lib/large-format";
import { printPurpose, regionFields } from "@/lib/region-order";
import { rentalFields } from "@/lib/rental-order";
import { rollupFields } from "@/lib/rollup-order";
import { photoFields } from "@/lib/photo-order";
import { wallpaperFields } from "@/lib/wallpaper";
import { outdoorFields } from "@/lib/outdoor-order";
import { signFields } from "@/lib/sign-order";
import { stationeryFields } from "@/lib/stationery-order";
import { stickerFields } from "@/lib/sticker-order";
import { storefrontFields } from "@/lib/storefront";
import { wrapBudgetFields } from "@/lib/wrap-budget";
import { EMAIL, EMAIL_HREF } from "@/lib/site";
import {
  OBLASTI, POPTAVKA_FIELD_LIMITS as LIMITS, TEXTILE_FIELD_LIMITS,
  TEXTILE_DESCRIPTION_LIMIT, normalizeTextileProduct, textileInquiryDescription, vehicleFields,
  type Oblast, type PoptavkaSluzba,
} from "@/lib/poptavka";
import { CircleMotion } from "./CircleMotion";
import styles from "./LeadForm.module.css";

const MULTIPLE = "Více služeb najednou";
const services = Object.values(OBLASTI).filter(value => value !== OBLASTI.poradit);

const guidance: Record<string, { label: string; hint: string }> = {
  [OBLASTI.tisk]: { label: "Tisk", hint: "Co tiskneme a kam tisk přijde? Pokud víte rozměr, počet kusů a termín, doplňte je níže." },
  [OBLASTI.polep]: { label: "Polep", hint: "U auta napište značku a model, u výlohy počet a velikost skel. Pomůže i odkaz na fotku celé plochy." },
  [OBLASTI.reklama]: { label: "Reklama", hint: "U cedule nebo loga popište místo montáže, povrch a zda potřebujete zaměření." },
  [OBLASTI.textil]: { label: "Reklamní textil", hint: "Napište druh textilu, počet kusů a kam chcete umístit logo." },
  [OBLASTI.studio]: { label: "Logo, identita nebo web", hint: "Popište, co děláte, koho chcete oslovit a kde budete nový návrh používat." },
  [MULTIPLE]: { label: MULTIPLE, hint: "Třeba polep výlohy, 200 letáků a 10 triček s logem. Pokud znáte rozměry a počty, napište je ke každé položce." },
  [OBLASTI.poradit]: { label: "Potřebuji poradit", hint: "Stačí popsat situaci. Třeba otevíráte kavárnu a chcete, aby lidé z ulice našli vchod." },
};

const EMPTY_FIELDS = {
  rozmer: "",
  pocet: "",
  termin: "",
  odkaz: "",
  jmeno: "",
  firma: "",
  email: "",
  telefon: "",
};

const FIELD_LABELS = {
  oblast: "Co řešíte",
  popis: "Popis poptávky",
  rozmer: "Rozměr",
  pocet: "Počet",
  termin: "Termín",
  odkaz: "Odkaz na data",
  jmeno: "Jméno",
  firma: "Firma",
  email: "E-mail",
  telefon: "Telefon",
};

type ServiceDraft = Pick<typeof EMPTY_FIELDS, "rozmer" | "pocet" | "termin" | "odkaz"> & {
  popis: string | null;
  termEdited: boolean;
};

type FieldName = keyof typeof FIELD_LABELS;
type FormError = { message: string; field?: FieldName; fallback?: boolean };
type Attempt = { body: string; key: string };
type SavedAttempt = { key: string; time: number; fingerprint: string };
type LeadResponse = { reference?: string; analyticsClaim?: string; field?: string };

const ATTEMPT_STORAGE_KEY = "visibly:poptavka:attempt";
const ATTEMPT_MAX_AGE = 2 * 60 * 60 * 1000;
const CONTACT_FIELDS: FieldName[] = ["jmeno", "firma", "email", "telefon"];
const UNCONFIRMED = "Přijetí poptávky se nepodařilo ověřit. Údaje zůstaly ve formuláři. Zkuste odeslání znovu.";

// Do načtení právě otevřeného rozpisu nezobrazujeme předchozí zadání.
function loadPrintBatch(query: string) {
  const params = new URLSearchParams(query);
  if (params.get("sluzba") === AGENCY_SLUG) {
    const draft = readAgencyDraft(params);
    const batch = draft && agencyBatch(draft.lines);
    return draft && batch ? { ...batch, editHref: editAgencyHref(draft.id) } : null;
  }
  const draft = readBannerDraft(params);
  const batch = draft && bannerBatch(draft.lines);
  return draft && batch ? { ...batch, areaLabel: batch.area, editHref: editBannerHref(draft.id) } : null;
}

function usePrintBatch(query: string) {
  const [loaded, setLoaded] = useState<{ query: string; batch: ReturnType<typeof loadPrintBatch> } | null>(null);
  useEffect(() => {
    if (query) setLoaded({ query, batch: loadPrintBatch(query) });
  }, [query]);
  return loaded?.query === query ? loaded.batch : undefined;
}

// Při úpravě stejného rozpisu vracíme zadané údaje jen z paměti záložky.
// Kontakt ani odkaz na data se neukládají do úložiště rozpisů.
let editingAgency: {
  href: string; note: string; date: string; term: string | null;
  fields: Pick<typeof EMPTY_FIELDS, "odkaz" | "jmeno" | "firma" | "email" | "telefon">;
} | null = null;

async function attemptKey(body: string, previous: Attempt | null) {
  if (previous?.body === body) return previous.key;

  const key = crypto.randomUUID();
  try {
    const saved = JSON.parse(sessionStorage.getItem(ATTEMPT_STORAGE_KEY) ?? "null") as Partial<SavedAttempt> | null;
    // Po obnovení záložky lze zopakovat stejnou žádost. Kontaktní údaje
    // se do prohlížečového úložiště neukládají, jen otisk a náhodný klíč.
    const fingerprint = async (salt: string) => {
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + body));
      return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    };
    if (
      typeof saved?.key === "string" &&
      typeof saved.time === "number" &&
      Date.now() - saved.time < ATTEMPT_MAX_AGE &&
      saved.fingerprint === (await fingerprint(saved.key))
    ) {
      return saved.key;
    }

    sessionStorage.setItem(ATTEMPT_STORAGE_KEY, JSON.stringify({
      key,
      time: Date.now(),
      fingerprint: await fingerprint(key),
    }));
  } catch {
    // I se zakázaným úložištěm zůstává klíč po dobu práce s formulářem v paměti.
  }
  return key;
}

/**
 * `sluzby` staví kontaktní stránka na serveru z dat služeb — do klienta se
 * tak dostane jen mapa slug → oblast, ne celý obsah pětadvaceti stránek.
 */
export function LeadForm({ sluzby = {}, textile = false, textileSelection }: {
  sluzby?: Record<string, PoptavkaSluzba>;
  textile?: boolean;
  textileSelection?: { models: string; editor: ReactNode; onAccepted: () => void };
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [sending, setSending] = useState(false);
  const [receipt, setReceipt] = useState<{ reference: string; description: string } | null>(null);
  const [error, setError] = useState<FormError | null>(null);
  const inFlight = useRef(false);
  const attempt = useRef<Attempt | null>(null);
  const started = useRef(false);
  const firstStepCompleted = useRef(false);
  const Heading = textile ? "h3" : "h2";
  const heading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useRef<HTMLParagraphElement>(null);
  const focusHeading = useRef(false);

  useEffect(() => {
    // Při příchodu ze služby zachováme polohu kotvy i výběr z katalogu nad poli.
    if (location.hash === "#poptavka" && document.activeElement === document.body) {
      heading.current?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.closest(".form-card")?.scrollIntoView({ block: "start", behavior: "instant" });
      focusHeading.current = false;
    }
  }, [step, receipt]);

  useEffect(() => {
    if (error) errorSummary.current?.focus();
  }, [error]);

  /* Oblast a popis se předvyplňují z URL, a proto nejsou v `data`: drží se
     jako „null = zatím nesaháno". Hodnota do pole se pak skládá až při
     vykreslení z toho, co víme z odkazu. */
  const drafts = useRef(new Map<string, ServiceDraft>());
  const [draftHint, setDraftHint] = useState("");
  const [oblastRucne, setOblastRucne] = useState<string | null>(null);
  const [manualServices, setManualServices] = useState<Oblast[] | null>(null);
  const [termEdited, setTermEdited] = useState(false);
  const [popisRucne, setPopisRucne] = useState<string | null>(null);
  const params = useSearchParams();
  const agencyOrder = textile || textileSelection ? null : agencyFields(params);
  const cutOrder = textile || textileSelection ? null : cutFields(params);
  const interiorOrder = textile || textileSelection ? null : interiorWrapFields(params);
  const storefront = textile || textileSelection ? null : storefrontFields(params);
  const large = textile || textileSelection ? null : largeFormatFields(params);
  const sticker = textile || textileSelection ? null : stickerFields(params);
  const poster = textile || textileSelection ? null : posterFields(params);
  const flyer = textile || textileSelection ? null : flyerFields(params);
  const stationery = textile || textileSelection ? null : stationeryFields(params);
  const pos = textile || textileSelection ? null : posFields(params);
  const rentalOrder = textile || textileSelection ? null : rentalFields(params);
  const region = textile || textileSelection ? null : regionFields(params);
  const signOrder = textile || textileSelection ? null : signFields(params);
  const exteriorOrder = textile || textileSelection ? null : exteriorFields(params);
  const letterOrder = textile || textileSelection ? null : letterFields(params);
  const giftOrder = textile || textileSelection ? null : giftFields(params);
  const printOrder = textile || textileSelection ? null : boardFields(params) ?? solventFields(params);
  const banner = textile || textileSelection || params.has("plachty") ? null : bannerFields(params);
  const rollupOrder = textile || textileSelection ? null : rollupFields(params);
  const photoOrder = textile || textileSelection ? null : photoFields(params);
  const wallpaperOrder = textile || textileSelection ? null : wallpaperFields(params);
  const outdoorOrder = textile || textileSelection ? null : outdoorFields(params);
  const budget = textile || textileSelection ? null : wrapBudgetFields(params);
  const [data, setData] = useState(() => {
    if (params.has("produkt")) return EMPTY_FIELDS;
    if (agencyOrder) return { ...EMPTY_FIELDS, rozmer: agencyOrder.rozmer, pocet: agencyOrder.pocet, termin: agencyOrder.termin };
    if (giftOrder) return { ...EMPTY_FIELDS, pocet: giftOrder.pocet, termin: giftOrder.termin };
    const initial = large ?? sticker ?? cutOrder ?? interiorOrder ?? storefront ?? poster ?? flyer ?? stationery ?? pos ?? budget ?? signOrder ?? exteriorOrder ?? letterOrder ?? printOrder ?? banner ?? rollupOrder ?? photoOrder ?? wallpaperOrder ?? outdoorOrder;
    if (initial) return { ...EMPTY_FIELDS, rozmer: initial.rozmer, pocet: initial.pocet };
    return EMPTY_FIELDS;
  });
  const [umisteni, setUmisteni] = useState("");
  const [velikosti, setVelikosti] = useState("");

  const fieldError = (field: FieldName) =>
    error?.field === field ? { "aria-invalid": true, "aria-describedby": "poptavka-chyba" } : {};
  const inputProps = (name: keyof typeof data) => ({
    name,
    maxLength: LIMITS[name],
    value: data[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = e.currentTarget;
      if (name === "termin") setTermEdited(true);
      setData((fields) => ({ ...fields, [name]: value }));
    },
    ...fieldError(name),
  });


  /* Vybraný kus z katalogu textilu: /kontakt?produkt=…#poptavka.
     Zákazník tak nemusí kód produktu nikam opisovat. */
  const produkt = textileSelection?.models ?? normalizeTextileProduct(params.get("produkt"));

  /* Stránka, ze které člověk přišel: /kontakt?sluzba=polepy-aut#poptavka.
     Kdo na podstránce klikne na „Poptat polep auta", nemá co vybírat —
     už to řekl tím klikem. Neznámý slug se prostě nenajde a nic se nestane. */
  const slug = params.get("sluzba") ?? "";
  const sluzba = Object.hasOwn(sluzby, slug) ? sluzby[slug] : undefined;

  const project = !produkt && !textileSelection ? projectForForm(params) : undefined;
  const bundle = project?.items;
  const selectedServices = manualServices ?? bundle?.map(item => OBLASTI[item.key]) ?? [];
  const serviceLabel = (value: Oblast) =>
    bundle?.find(item => OBLASTI[item.key] === value)?.label ?? guidance[value].label;
  const sourceLabel = bundle ? "Firemní sada" : sluzba?.label;

  // Z ostravského rozcestníku známe pouze zdroj. Konkrétní službu určí až volba nápisu na fasádě.
  const fromDirectory = slug === "reklama-ostrava" && region?.kind !== "oznaceni";

  /* Katalog má přednost: ví o zakázce víc než jméno stránky. */
  const predvyplneno = produkt
    ? {
        oblast: OBLASTI.textil,
        popis: "",
        zdroj: "Katalog MALFINI",
      }
    : { oblast: bundle ? MULTIPLE : fromDirectory ? "" : sluzba?.oblast ?? "", popis: "", zdroj: sourceLabel };

  const oblast = oblastRucne ?? predvyplneno.oblast;
  // Sdílíme kontakt, ale ne parametry zakázky. Při prvním výběru
  // z prázdné nabídky ponecháme vše, co zákazník už stihl napsat.
  function changeArea(next: string) {
    if (oblast) {
      const { rozmer, pocet, termin, odkaz } = data;
      drafts.current.set(oblast, { rozmer, pocet, termin, odkaz, popis: popisRucne, termEdited });
      const draft = drafts.current.get(next);
      setData(fields => ({
        ...fields, rozmer: draft?.rozmer ?? "", pocet: draft?.pocet ?? "",
        termin: draft?.termin ?? "", odkaz: draft?.odkaz ?? "",
      }));
      setPopisRucne(draft?.popis ?? null);
      setTermEdited(draft?.termEdited ?? false);
      setDraftHint(draft ? "Obnovili jsme zadání pro tuto službu."
        : batch || popis.trim() || rozmer || pocet || termin || odkaz ? "Původní zadání najdete po návratu k předchozí službě." : "");
    }
    setError(null);
    setOblastRucne(next);
  }

  const isTextile = textile || oblast === OBLASTI.textil;
  const studio = !isTextile && !produkt && oblast === OBLASTI.studio ? identityFields(params) ?? webFields(params) : null;
  const web = studio && slug === WEB_SLUG;
  const light = !isTextile && !produkt && oblast === OBLASTI.reklama ? lightFields(params) : null;
  const sign = oblast === OBLASTI.reklama ? signOrder : null;
  const letters = oblast === OBLASTI.reklama ? letterOrder : null;
  const exterior = oblast === OBLASTI.reklama ? exteriorOrder : null;
  const signage = sign ?? letters ?? light ?? exterior;
  const gifts = oblast === OBLASTI.reklama ? giftOrder : null;
  const printBrief = oblast === OBLASTI.tisk ? printOrder : null;
  const bannerBrief = oblast === OBLASTI.tisk ? banner : null;
  const rollup = oblast === OBLASTI.tisk ? rollupOrder : null;
  const photo = oblast === OBLASTI.tisk ? photoOrder : null;
  const wallpaper = oblast === OBLASTI.tisk ? wallpaperOrder : null;
  const cut = oblast === OBLASTI.polep ? cutOrder : null;
  const interior = oblast === OBLASTI.polep ? interiorOrder : null;
  const outdoor = oblast === OBLASTI.tisk ? outdoorOrder : null;
  const spaceBrief = !project && !isTextile && !produkt && oblast === OBLASTI.reklama
    ? wayfindingFields(params) ?? brandingFields(params) : null;
  const rental = oblast === OBLASTI.reklama ? rentalOrder : null;
  const isBanner = !project && slug === "bannery-a-plachty" && oblast === OBLASTI.tisk && !isTextile;
  const isAgencyBatch = !textile && !textileSelection && slug === AGENCY_SLUG && params.has("serie");
  const batchQuery = isAgencyBatch || (isBanner && predvyplneno.oblast === oblast && params.has("plachty")) ? params.toString() : "";
  const batch = usePrintBatch(batchQuery);
  const series = batch && "priceList" in batch ? batch : null;
  const agency = agencyOrder ?? series;
  const termin = !termEdited && (rental || series) ? (rental ?? series)!.termin : data.termin;
  useEffect(() => {
    const saved = editingAgency;
    if (!series || !saved || saved.href !== series.editHref) return;
    editingAgency = null;
    const keepTerm = saved.term !== null && saved.date === series.termin;
    setTermEdited(keepTerm);
    setPopisRucne(saved.note);
    setData(fields => ({ ...fields, ...saved.fields, termin: keepTerm ? saved.term! : "" }));
  }, [series]);
  const itemFields = !studio && !spaceBrief && !rental && !batch;
  const brief = agency ?? studio ?? spaceBrief ?? rental ?? signage ?? gifts ?? printBrief ?? batch ?? bannerBrief ?? rollup ?? photo ?? wallpaper ?? cut ?? interior ?? outdoor;
  const isBoardPrint = !project && slug === "uv-tisk-na-desky" && oblast === OBLASTI.tisk;
  // Zpět do konfigurátoru se vrací jen původní volby. Rozepsané údaje zůstanou v tomto formuláři.
  const noExtras = !data.termin && !data.odkaz && !data.jmeno && !data.firma && !data.email && !data.telefon;
  const editable = printBrief ?? bannerBrief ?? sign ?? (oblast === OBLASTI.polep ? storefront : null);
  const editHref = editable && oblastRucne === null && popisRucne === null &&
    data.rozmer === editable.rozmer && data.pocet === editable.pocet && noExtras ? editable.editHref : null;
  const isRollPrint = !project && slug === "solventni-tisk" && oblast === OBLASTI.tisk;
  const isObjectPrint = !project && slug === "potisk-predmetu" && oblast === OBLASTI.tisk && !isTextile;
  const isSticker = !project && slug === "samolepky-a-folie" && oblast === OBLASTI.tisk && !isTextile;
  const isPoster = poster !== null && oblast === OBLASTI.tisk;
  const isFlyer = flyer !== null && oblast === OBLASTI.tisk;
  const isStationery = stationery !== null && oblast === OBLASTI.tisk;
  const isPos = pos !== null && oblast === OBLASTI.tisk;
  const isPaperPrint = isPoster || isFlyer || isStationery;
  const printItem = isStationery ? params.get("tiskovina") : null;
  const localSign = region?.kind === "oznaceni" && oblast === OBLASTI.reklama;
  const localWrap = slug === "polepy-ostrava" && oblast === OBLASTI.polep;
  const vehicleSlug = region?.kind === "auto" ? "polepy-aut" : region?.kind === "dodavka" ? "polepy-dodavek" : slug;
  const vehicle = !project && !produkt && !isTextile && oblast === OBLASTI.polep
    ? budget ?? vehicleFields(vehicleSlug, params.has("kalkulacka") ? null : params.get("rozsah")) : null;
  const isStorefront = (storefront !== null || region?.kind === "vyloha") && oblast === OBLASTI.polep;
  const objects = isObjectPrint ? objectDescription(params.get("predmety")) : "";
  const selection = oblast === OBLASTI.tisk ? large ?? sticker ?? poster ?? flyer ?? stationery ?? pos : isStorefront ? storefront : null;
  const localBrief = region && (localWrap || localSign || region.kind === "misto") ? region.description : "";
  const finishing = isPoster || printItem === "vizitky" || (isSticker && sticker) ? finishingBrief(params) : "";
  const initialBrief = objects || vehicle?.description || selection?.description || brief?.description || predvyplneno.popis;
  const purpose = region && oblast === OBLASTI.tisk ? printPurpose(params) : null;
  const printUse = sticker && purpose === "vyloha" ? "Samolepicí fólie do výlohy.\n"
    : poster && purpose === "vylep" ? "Plakáty na výlep.\n" : "";
  const popis = popisRucne ?? (batch ? "" : localBrief + printUse + initialBrief + finishing);
  const isCombined = oblast === MULTIPLE;
  // Příjem eviduje jedinou oblast. První výběr určí zařazení, celý seznam patří do zadání.
  const serviceList = isCombined
    ? `Více služeb najednou: ${selectedServices.map(serviceLabel).join(" + ")}\n\n`
    : "";
  // Záměr zůstává čitelný i po přepsání vzorového textu vlastními údaji.
  const priceRequest = agency?.priceList ? agency.description : "";
  const batchPrefix = batch ? batch.description + "\nPoznámka\n" : "";
  const noteLimit = LIMITS.popis - serviceList.length - priceRequest.length - batchPrefix.length;
  const description = isTextile
    ? textileInquiryDescription({ produkt, umisteni, velikosti: textileSelection ? "" : velikosti, popis })
    : batch ? (popis.trim() ? batchPrefix + popis.trim() : batch.description.trimEnd())
    : serviceList + (popis.trimStart().startsWith(priceRequest.trim()) ? "" : priceRequest) + popis.trim();
  const reviewName = oblast === predvyplneno.oblast && !isCombined && sourceLabel
    ? sourceLabel : guidance[oblast]?.label;
  const size = batch?.rozmer ?? (itemFields ? data.rozmer.trim() : "");
  const quantity = batch?.pocet ?? (itemFields ? data.pocet.trim() : "");
  const reviewCount = /^\d+$/.test(quantity) ? quantity + " ks" : quantity;
  const reviewSize = batch && batch.rows.length === 1 ? `${size} · ${batch.areaLabel} m²` : size;
  const formClass = `form-card ${styles.card}`;

  const zdroj = project ? `Realizace ${project.name} · ${sourceLabel}`
    : !slug && region?.kind === "misto" ? "Moravskoslezský kraj" : budget?.source ?? predvyplneno.zdroj;

  function startForm() {
    if (started.current) return;
    started.current = true;
    trackLeadStep("lead_form_start", { step });
  }

  function validateStep(form: HTMLFormElement) {
    if (batchQuery && !batch) return false;
    if (batch && description.length > LIMITS.popis) {
      setStep(1);
      setError({ message: `Zkraťte prosím poznámku. K tomuto rozpisu můžete připojit až ${noteLimit.toLocaleString("cs-CZ")} znaků.`, field: "popis" });
      return false;
    }
    const requiredText = form.elements.namedItem(step === 1 ? "popis" : "jmeno");
    if (requiredText instanceof HTMLInputElement || requiredText instanceof HTMLTextAreaElement) {
      const value = requiredText.value.trim();
      const onlyPlace = step === 1 && region?.kind === "misto" && value === region.description.trim();
      const splitChanged = step === 1 && agencyOrder && outdatedSplit(value, data.pocet);
      requiredText.setCustomValidity(splitChanged ? "Změnili jste počet kusů. Upravte prosím také rozpis pro Ostravu a Opavu, nebo ho odstraňte."
        : onlyPlace ? "K místu připište, co pro vás máme vyrobit."
        : value || (step === 1 && batch) ? "" : "Vyplňte prosím toto pole.");
    }
    if (isCombined && step === 1) {
      const first = form.querySelector<HTMLInputElement>('input[name="sluzby"]');
      first?.setCustomValidity(selectedServices.length < 2 ? "Vyberte alespoň dvě služby." : "");
      if (description.length > LIMITS.popis) {
        setError({ message: "Zkraťte prosím zadání. Spolu s výčtem služeb může mít nejvýše 4 000 znaků.", field: "popis" });
        return false;
      }
    }
    const link = form.elements.namedItem("odkaz");
    if (link instanceof HTMLInputElement) {
      link.setCustomValidity(
        !link.value || /^https?:\/\//i.test(link.value)
          ? ""
          : "Zadejte úplný odkaz začínající https:// nebo http://.",
      );
    }
    if (isTextile && description.length > LIMITS.popis) {
      setStep(1);
      setError({ message: `Zkraťte prosím zadání. Včetně výběru, umístění a velikostí má ${description.length.toLocaleString("cs-CZ")} znaků, limit je 4 000.`, field: "popis" });
      return false;
    }
    return form.reportValidity();
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;

    const form = e.currentTarget;
    startForm();
    setError(null);
    if (!validateStep(form)) {
      trackLeadStep("lead_form_error", { step, reason: "validation" });
      return;
    }

    if (step === 1) {
      if (!firstStepCompleted.current) {
        firstStepCompleted.current = true;
        trackLeadStep("lead_form_step_complete", { step: 1 });
      }
      focusHeading.current = true;
      setStep(2);
      return;
    }

    const payload = {
      oblast: isCombined ? selectedServices[0] : oblast,
      popis: description,
      rozmer: size,
      pocet: quantity,
      termin: termin.trim(),
      odkaz: data.odkaz.trim(),
      jmeno: data.jmeno.trim(),
      firma: data.firma.trim(),
      email: data.email.trim(),
      telefon: data.telefon.trim(),
      source: zdroj?.slice(0, LIMITS.source) ?? "",
    };
    const website = String(new FormData(form).get("website") ?? "");
    const body = JSON.stringify(payload);
    inFlight.current = true;
    setSending(true);

    let response: Response;
    let result: LeadResponse | null;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);
    try {
      const key = await attemptKey(body, attempt.current);
      attempt.current = { body, key };
      trackLeadStep("lead_form_submit_attempt", { step: 2 });
      response = await fetch("/api/poptavka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ ...payload, website, idempotencyKey: key }),
      });
      result = await response.json().catch(() => null);
    } catch {
      setError({ message: UNCONFIRMED, fallback: true });
      trackLeadStep("lead_form_error", { step: 2, reason: "network" });
      return;
    } finally {
      window.clearTimeout(timeout);
      inFlight.current = false;
      setSending(false);
    }

    if (response.ok && typeof result?.reference === "string" && result.reference.trim()) {
      focusHeading.current = true;
      setReceipt({ reference: result.reference, description });
      textileSelection?.onAccepted();
      const claim = result.analyticsClaim;
      if (typeof claim === "string" && claim) {
        const product = !isCombined && !project && !produkt && !textileSelection &&
          params.getAll("sluzba").length === 1 && sluzba?.oblast === oblast ? slug : undefined;
        void Promise.resolve().then(() => trackAcceptedLead(claim, product)).catch(() => {});
      }
      return;
    }

    if ([400, 422].includes(response.status) && result?.field && Object.hasOwn(FIELD_LABELS, result.field)) {
      const field = result.field as FieldName;
      const fieldStep = CONTACT_FIELDS.includes(field) ? 2 : 1;
      setStep(fieldStep);
      setError({ message: `Zkontrolujte prosím pole „${FIELD_LABELS[field]}“ a zkuste to znovu.`, field });
      trackLeadStep("lead_form_error", { step: fieldStep, reason: "validation" });
      return;
    }

    if (response.status === 409) {
      setError({
        message: "Tento pokus nelze zopakovat se stejnými údaji. Zkontrolujte prosím zadání nebo nás kontaktujte.",
        fallback: true,
      });
      trackLeadStep("lead_form_error", { step: 2, reason: "server" });
      return;
    }

    const rateLimited = response.status === 429;
    setError({
      message: rateLimited ? "Odesílání je dočasně omezené. Zkuste to za chvíli." : UNCONFIRMED,
      fallback: true,
    });
    trackLeadStep("lead_form_error", { step: 2, reason: rateLimited ? "rate_limit" : "server" });
  }

  function newInquiry() {
    try {
      sessionStorage.removeItem(ATTEMPT_STORAGE_KEY);
    } catch {
      // Formulář lze vyplnit i se zakázaným prohlížečovým úložištěm.
    }
    attempt.current = null;
    started.current = false;
    firstStepCompleted.current = false;
    focusHeading.current = true;
    drafts.current.clear();
    setDraftHint("");
    setError(null);
    if (!textile && !textileSelection && window.location.pathname === "/kontakt") {
      // Další zakázka začíná bez parametrů už odeslané kalkulace.
      window.history.replaceState(null, "", "/kontakt#poptavka");
    }
    setOblastRucne(null);
    setManualServices(null);
    setPopisRucne(null);
    setTermEdited(false);
    setData(EMPTY_FIELDS);
    setUmisteni("");
    setVelikosti("");
    setStep(1);
    setReceipt(null);
  }

  if (receipt) {
    return (
      <section className={`${formClass} form-receipt`} aria-labelledby="poptavka-nadpis">
        <p className="form-step-note">Poptávka přijata</p>
        <Heading className={textile ? undefined : "h2"} id="poptavka-nadpis" ref={heading} tabIndex={-1}>Děkujeme za poptávku.</Heading>
        <p>{process.env.NEXT_PUBLIC_VISIBLY_PREVIEW === "1"
          ? "Testovací poptávka je uložená v oddělené databázi."
          : "Číslo poptávky vám pošleme i e-mailem. V odpovědi můžete přiložit fotky nebo grafiku. Zadání projdeme a ozveme se vám s návrhem dalšího postupu."}</p>
        <p className="form-reference">Číslo poptávky <strong>{receipt.reference}</strong></p>
        {isTextile && <dl className={styles.summary}>
          <dt>Přijaté zadání</dt><dd>{receipt.description}</dd>
          {data.pocet && <><dt>Počet kusů</dt><dd>{data.pocet}</dd></>}
          {data.rozmer && <><dt>Velikost potisku</dt><dd>{data.rozmer}</dd></>}
        </dl>}
        <div className="form-actions">
          <button type="button" className="arrow-link" onClick={newInquiry}>Poslat další poptávku</button>
        </div>
      </section>
    );
  }

  if (textileSelection && !textileSelection.models) {
    return <div className={formClass}>{textileSelection.editor}</div>;
  }

  if (batchQuery && !batch) {
    return (
      <section className={formClass} aria-labelledby="poptavka-nadpis">
        <Heading className="h2" id="poptavka-nadpis" ref={heading} tabIndex={-1}>Nezávazná poptávka</Heading>
        {batch === undefined ? <p role="status">Načítáme rozpis {isAgencyBatch ? "tisku" : "plachet"}…</p> : (
          <p role="alert" className="form-error">
            Rozpis {isAgencyBatch ? "tisku" : "plachet"} se nepodařilo načíst. Otevřete poptávku v původní záložce nebo{" "}
            <RegionalLink href={isAgencyBatch ? "/pro-agentury#zadani" : "/tisk/bannery-a-plachty#cena"} prefetch={false}>sestavte nový rozpis</RegionalLink>.
          </p>
        )}
      </section>
    );
  }

  return (
    <form className={formClass} method="post" noValidate onSubmit={handleSubmit} aria-labelledby="poptavka-nadpis">
      {error && (
        <p className="form-error" id="poptavka-chyba" role="alert" ref={errorSummary} tabIndex={-1}>
          {error.message}{" "}
          {error.fallback && (
            <a href={EMAIL_HREF} data-contact-action="email" data-contact-placement="form_fallback">
              Nebo nám napište e-mailem.
            </a>
          )}
        </p>
      )}
      <p className="sr-only" role="status">{sending ? "Odesíláme poptávku." : ""}</p>
      <fieldset
        className="form-fields"
        disabled={sending}
        aria-busy={sending}
        onChange={(e) => {
          const field = e.target;
          if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity("");
          if (field instanceof HTMLInputElement && field.name === "website") return;
          if (error) setError(null);
          startForm();
        }}
      >
        <div className="form-honeypot" aria-hidden="true">
          <label htmlFor="poptavka-website">Webová stránka</label>
          <input id="poptavka-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        {step === 1 ? (
          <CircleMotion dynamic key={step} className={styles.step} sequence="reading">
            <p data-pilot-enter className="form-step-note">Krok 1 ze 2 · {agency ? zdroj : "Zakázka a podklady"}</p>
            <Heading data-pilot-enter="heading" className={textile ? undefined : "h2"} id="poptavka-nadpis" ref={heading} tabIndex={-1}>
              {agency ? agency.priceList ? "Partnerský ceník" : "Zakázka pro klienta"
                : isTextile ? "Co potřebujete potisknout?" : "Nezávazná poptávka"}
            </Heading>

            <div data-pilot-enter>
              {agency ? (
                <p className={styles.area}>Nabídku pošleme přímo vám. S klientem jednáte vy.</p>
              ) : textileSelection ? textileSelection.editor : textile ? <p className={styles.area}>Oblast poptávky <strong>Reklamní textil</strong></p> : <label className="field">
                <span>Co řešíte? *</span>
                <select
                  name="oblast"
                  required
                  value={oblast}
                  onChange={(e) => changeArea(e.target.value)}
                  {...fieldError("oblast")}
                >
                  <option value="" disabled>Vyberte oblast…</option>
                  {[...services, MULTIPLE, OBLASTI.poradit].map((value) => <option key={value} value={value}>{guidance[value].label}</option>)}
                </select>
              </label>}

              {draftHint && <p role="status" className="form-prefill">{draftHint}</p>}
              {isCombined && (
                <fieldset className={styles.services}>
                  <legend>Vyberte alespoň dvě služby *</legend>
                  <div>
                    {services.map(value => (
                      <label key={value}>
                        <input
                          type="checkbox"
                          name="sluzby"
                          value={value}
                          checked={selectedServices.includes(value)}
                          onChange={event => {
                            const checked = event.currentTarget.checked;
                            setManualServices(checked ? [...selectedServices, value] : selectedServices.filter(item => item !== value));
                          }}
                        />
                        {serviceLabel(value)}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              {project && (
                <p className="form-prefill">Podle realizace <strong>{project.name}</strong>{oblast === predvyplneno.oblast && !textile ? ` · ${sourceLabel}` : ""}</p>
              )}
              {batch && (
                <div className={styles.batch}>
                  <details className={styles.review}>
                    <summary>
                      {series ? "Rozpis tisku" : "Rozpis plachet"}
                      <span>{reviewCount} · {batch.areaLabel} m² celkem</span>
                    </summary>
                    <p>{batch.breakdown}</p>
                  </details>
                  {series ? (
                    <RegionalLink href={series.editHref} prefetch={false} onNavigate={() => {
                      const { odkaz, jmeno, firma, email, telefon } = data;
                      editingAgency = { href: series.editHref, note: popis, fields: { odkaz, jmeno, firma, email, telefon }, date: series.termin,
                        term: termEdited ? data.termin : null };
                    }}>Upravit rozpis tisku</RegionalLink>
                  ) : noExtras && !popis ? (
                    <RegionalLink href={batch.editHref} prefetch={false}>Upravit rozpis plachet</RegionalLink>
                  ) : <span>Rozpis přiložíme k poptávce.</span>}
                </div>
              )}
              {!batch && !agency && !project && zdroj && !textile && oblast && oblast === predvyplneno.oblast && (
                <p className="form-prefill">
                  Výběr ze stránky „<strong>{zdroj}</strong>“.{" "}
                  {editHref ? <RegionalLink href={editHref} prefetch={false}>
                    <u>{bannerBrief ? "Upravit plachtu" : sign ? "Upravit ceduli" : storefront ? "Upravit polep výlohy" :
                      isBoardPrint ? "Upravit výběr desky" : "Upravit tisk z role"}</u>
                  </RegionalLink> : "Oblast můžete změnit."}
                </p>
              )}
            </div>

            <label data-pilot-enter className="field">
              <span>
                {textileSelection ? "Co máme na textil vytisknout? *" :
                  isTextile ? "Jaký textil a potisk potřebujete? *" :
                  batch ? <>{batch.question} <small>— volitelné</small></> :
                  brief ? `${brief.question} *` :
                  isBoardPrint ? "Co chcete vytisknout na desku? *" :
                  isRollPrint ? "Co potřebujete vytisknout z role? *" :
                  isBanner ? "Kam banner pověsíte? *" :
                  isPoster ? "Kde budou plakáty viset? *" :
                  isFlyer ? "Jaké letáky potřebujete a kam je dodáme? *" :
                  isStationery ? "Jaké tiskoviny potřebujete a kam je dodáme? *" :
                  isPos ? "Co chcete v prodejně zvýraznit a kde? *" :
                  isSticker ? "Na co samolepky nalepíte? *" :
                  isObjectPrint ? "Co chcete potisknout? *" :
                  isStorefront ? "Kde je výloha a co na ní chcete mít? *" :
                  vehicle ? `${vehicle.question} *` :
                  localWrap && region?.kind === "interier" ? "Co v interiéru polepíme? *" :
                  localWrap ? "Co chcete polepit? *" :
                  localSign ? "Jak chcete označit provozovnu v Ostravě? *" :
                  isCombined ? "Co všechno potřebujete? *" : "Co potřebujete vyrobit? *"}
              </span>
              <small className={styles.hint} aria-live="polite">
                {textileSelection ? "Popište logo nebo nápis. Pokud se potisk u jednotlivých modelů liší, uveďte u něj kód modelu a barvu." :
                  produkt ? "Popište motiv a kam ho na vybraný textil umístíme." :
                  isCombined && bundle && manualServices ? "Ke každé vybrané položce napište, co potřebujete a v jakém množství." :
                  project && oblast === predvyplneno.oblast ? project.hint :
                  brief ? brief.hint :
                  isBoardPrint ? "Napište, kam deska přijde. Pokud víte, z čeho má být a jak má být silná, připište to. Jinak materiál doporučíme." :
                  isRollPrint ? "Na co budeme tisknout a kde tisk použijete? Pomůže nám i informace, jestli potřebujete laminaci nebo výřez." :
                  localSign ? "Napište městskou část, výšku umístění a zda máme zajistit montáž. U světelné reklamy pomůže i informace o přívodu elektřiny." :
                  localWrap && isStorefront ? "Napište adresu v Ostravě, počet skel a jejich šířku a výšku. Máme výlohu zaměřit nebo sundat starý polep?" :
                  localWrap && region?.kind === "interier" ? "Napište adresu a přibližné rozměry plochy. Půjde o sklo, stěnu, nebo nábytek?" :
                  isStorefront ? "Napište město a co má být vidět z ulice. Připište, jestli máme skla zaměřit nebo sundat starý polep." :
                  vehicle ? vehicle.hint :
                  isBanner ? "Popište místo a způsob uchycení. Připište, jestli si plachtu vyzvednete v Opavě, nebo potřebujete dopravu či montáž." :
                  isPoster ? "Třeba ve výloze, v rámu nebo na výlepové ploše. Napište, jestli si plakáty vyzvednete v Opavě, nebo kam je máme dodat." :
                  isFlyer ? "Připište, jestli máte hotovou grafiku a kde letáky převezmete. Pro více poboček uveďte počet kusů pro každou zvlášť." :
                  printItem === "vizitky" ? "Pokud má každý dostat jiný počet vizitek, rozepište množství. Připište, jaký papír si přejete, nebo si nechte poradit." :
                  printItem === "brozury" ? "Vzor si upravte podle své brožury. Uveďte počet stran včetně obálky, papír a typ vazby." :
                  printItem === "poukazy" ? "Vzor si upravte podle svého poukazu. Napište, které údaje budete dopisovat ručně a co máme vytisknout." :
                  isStationery ? "U vizitek uveďte počet jmen a kusů na osobu, u brožury počet stran a vazbu. Papír i úpravu vám doporučíme." :
                  isPos && pos.pocet ? "Pokud se počty na pobočkách liší, rozpis upravte. Připište místo v prodejně a délku kampaně. U displeje uveďte rozměry a váhu balení i kolik se jich má vejít." :
                  isPos ? "Uveďte počet poboček, místo v prodejně a délku kampaně. Pokud má displej nést zboží, doplňte rozměry a váhu jednoho balení i počet balení v displeji." :
                  isSticker ? "Popište povrch a použití. Třeba sklenice do lednice nebo venkovní cedule na slunci. Připište, jestli se budou samolepky často otírat." :
                  objects ? "Ke každé položce připište počet kusů a co na ně vytiskneme. Seznam můžete upravit." :
                  isObjectPrint ? "Popište předmět, materiál a místo pro potisk. Má se logo lesknout nebo se na každém kusu mění jméno?" :
                  guidance[oblast]?.hint ?? "Napište, k čemu bude výrobek sloužit. Materiál i provedení vám doporučíme."}
              </small>
              <textarea
                name="popis"
                required={!batch}
                maxLength={isTextile ? TEXTILE_DESCRIPTION_LIMIT : series ? LIMITS.popis : noteLimit}
                value={popis}
                onChange={(e) => setPopisRucne(e.target.value)}
                {...fieldError("popis")}
              />
              {series && <small className={styles.hint}>{popis.length.toLocaleString("cs-CZ")} / {noteLimit.toLocaleString("cs-CZ")} znaků</small>}
            </label>

            {!agency?.priceList && <div className="form-grid-2">
              {isTextile && <label data-pilot-enter className="field">
                <span>Umístění potisku</span>
                <input name="umisteni" maxLength={TEXTILE_FIELD_LIMITS.umisteni} value={umisteni} onChange={(e) => setUmisteni(e.currentTarget.value)} placeholder="Např. levá hruď a záda" />
              </label>}
              {itemFields && <label data-pilot-enter className="field">
                <span>
                  {isTextile || gifts ? <>Velikost potisku <small>— pokud ji znáte</small></> :
                    interior ? "Šířka × výška jednoho polepu" :
                    isBoardPrint ? "Šířka × výška desky" :
                    agency || outdoor || isRollPrint ? "Šířka × výška tisku" :
                    photo ? "Šířka × výška jednoho obrazu" :
                    wallpaper ? "Šířka × výška stěny" :
                    rollup ? <>Šířka roll-upu <small>— pokud ji znáte</small></> :
                    cut ? <>Velikost motivu <small>— stačí šířka nebo výška</small></> :
                    letters ? <>Rozměr celého loga <small>— stačí i šířka</small></> :
                    signage ? <>Šířka × výška {sign ? "cedule" : "reklamy"} <small>— stačí odhadem</small></> :
                    isPoster ? "Formát nebo rozměr plakátu" :
                    isFlyer ? "Rozměr rozloženého letáku" :
                    isStationery ? "Formát po ořezu" :
                    isPos ? "Rozměry výrobku nebo místa v prodejně" :
                    isSticker ? "Tvar a rozměr samolepky" :
                    isStorefront ? <>Šířka × výška skel <small>— stačí přibližně</small></> :
                    vehicle ? <>Rozměr polepu <small>— pokud ho znáte</small></> :
                    isObjectPrint ? "Rozměry předmětu a motivu" : <>Rozměr <small>— stačí orientačně</small></>}
                </span>
                <input {...inputProps("rozmer")} placeholder={isBoardPrint || isRollPrint ? "Např. 120 × 80 cm" : agency ? "Např. 3000 × 1000 mm" : interior ? "Např. 120 × 200 cm" : outdoor ? "Podle specifikace plochy v cm" : photo ? "Např. 80 × 60 cm" : wallpaper ? "Např. 360 × 250 cm" : rollup ? "Např. 85 cm" : gifts ? "Např. logo 40 × 15 mm" : letters ? "Např. šířka 200 cm" : sign ? "Např. 200 × 100 cm" : isPos ? "Např. krabička 8 × 5 × 12 cm" : isPoster ? "Např. A2 nebo 50 × 70 cm" : isFlyer ? "Např. A5 nebo 99 × 210 mm" : isStationery ? "Např. 90 × 50 mm nebo A5" : isStorefront ? "Např. 120 × 200 cm" : vehicle || cut ? "Např. logo 40 × 20 cm" : isTextile ? "Např. logo na hrudi 8 cm" : isSticker ? "Např. kruh, Ø 40 mm" : isObjectPrint ? "Např. štítek 8 × 3 cm" : "např. 3 × 1 m"} />
              </label>}
              {!textileSelection && itemFields && <label data-pilot-enter className="field">
                <span>
                  {isBoardPrint ? "Počet desek" :
                    sign ? "Počet cedulí" :
                    gifts ? "Počet dárků" :
                    interior ? "Počet stejných ploch" :
                    outdoor || isRollPrint ? "Počet výtisků" :
                    photo ? "Počet fotoobrazů" :
                    wallpaper ? "Počet stěn" :
                    rollup ? "Počet roll-upů" :
                    letters ? "Počet celých nápisů nebo log" :
                    light ? "Počet míst montáže" :
                    isSticker ? "Počet kusů a motivů" :
                    isPoster ? "Počet plakátů" :
                    isFlyer ? "Počet letáků" :
                    agency || isStationery || isPos ? "Celkový počet kusů" :
                    isStorefront ? "Počet skel" :
                    vehicle ? "Počet vozů" :
                    isTextile || isObjectPrint || isBanner || cut ? "Počet kusů" : <>Počet <small>— kusy, plocha, rozsah</small></>}
                </span>
                <input {...inputProps("pocet")} placeholder={interior || photo || wallpaper || outdoor ? "Např. 1" : light ? "Např. 2 vchody" : isPoster ? "Např. porovnat 50 a 100 ks" : isFlyer ? "Např. porovnat 500 a 1 000 ks" : isStationery ? "Např. 300 ks" : isStorefront ? "Např. 3 skla" : vehicle ? "Např. 2 vozy" : isTextile ? "Např. 12 ks" : isSticker ? "Např. 3 motivy po 100 ks" : "např. 2 ks"} />
              </label>}
              {isTextile && !textileSelection && <label data-pilot-enter className="field">
                <span>Velikosti a počty</span>
                <input name="velikosti" maxLength={TEXTILE_FIELD_LIMITS.velikosti} value={velikosti} onChange={(e) => setVelikosti(e.currentTarget.value)} placeholder="S 2×, M 4×, L 4×, XL 2×" />
              </label>}
              <label data-pilot-enter className="field">
                <span>
                  {rental ? <>Období pronájmu <small>— stačí přibližně</small></> :
                    agency ? "Kdy má být zakázka u příjemce?" : spaceBrief ? "Kdy má být značení hotové?" : web ? "Kdy chcete web spustit?" : interior ? "Kdy potřebujete polep namontovat?" : photo ? "Kdy potřebujete mít obrazy u sebe?" : outdoor ? "Kdy má být tisk připravený k předání?" : rollup ? "Kdy už potřebujete mít roll-up u sebe?" : gifts ? "Kdy už potřebujete mít dárky u sebe?" : isPoster ? "Termín předání plakátů" : isFlyer ? "Termín předání letáků" : isStationery ? "Termín předání tiskovin" : <>Termín <small>— kdy výsledek potřebujete</small></>}
                </span>
                <input {...inputProps("termin")} value={termin} placeholder={rental ? "Např. od dubna na dva měsíce" : "např. do konce měsíce"} />
              </label>
              <label data-pilot-enter className="field">
                <span>
                  {batch ? "Odkaz na podklady k tisku" : rental ? "Odkaz na grafiku" :
                    spaceBrief ? "Odkaz na půdorys nebo fotky" : web ? "Odkaz na web nebo podklady" : interior ? "Odkaz na fotky plochy" : outdoor ? "Odkaz na specifikaci plochy nebo grafiku" : photo ? "Odkaz na originál nebo složku s fotkami" : wallpaper ? "Odkaz na fotku stěny nebo motiv" : rollup ? "Odkaz na fotku kazety nebo grafiku" : studio || gifts ? "Odkaz na logo nebo podklady" : isBoardPrint ? "Odkaz na grafiku nebo fotku desky" : agency || isPaperPrint || isRollPrint ? "Odkaz na podklady k tisku" : isStorefront ? "Odkaz na fotku výlohy" : vehicle ? "Odkaz na fotky vozu" : isTextile ? "Odkaz na logo" : isBanner || isPos || localSign || localWrap || signage || cut ? "Odkaz na fotku místa nebo grafiku" : isSticker ? "Odkaz na motiv nebo fotku" : isObjectPrint ? "Odkaz na fotku nebo logo" : "Odkaz na data"} <small>— volitelné</small>
                </span>
                <input {...inputProps("odkaz")} type="url" placeholder="https://…" />
              </label>
            </div>}

            <p data-pilot-enter className={styles.files}>
              {brief
                ? brief.files
                : isStorefront
                ? "Vyfoťte z ulice celou výlohu včetně rámů a dveří. Fotku můžete přiložit i k odpovědi na potvrzovací e-mail."
                : localSign
                ? "Vyfoťte provozovnu s odstupem, ať vidíme i přístup k místu montáže. Fotku můžete přiložit i k odpovědi na potvrzovací e-mail."
                : isPos
                ? "Vyfoťte celý pult, regál nebo plochu, kde bude stojka. Fotku můžete přiložit i k odpovědi na potvrzovací e-mail."
                : isPaperPrint
                ? "Máte hotové PDF? Vložte odkaz nebo soubor přiložte k odpovědi na potvrzovací e-mail. Pokud chcete návrh od nás, pošlete nám text, logo nebo fotku."
                : vehicle
                ? "Vyfoťte oba boky a záď vozu. Fotky můžete přiložit i k odpovědi na potvrzovací e-mail."
                : <>Vložte odkaz na fotky nebo grafiku. Přílohy můžete poslat na <a href={EMAIL_HREF}>{EMAIL}</a>.</>}
            </p>
            <div data-pilot-enter className="form-actions">
              <button type="submit" className="btn btn--solid">
                Pokračovat ke kontaktu
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </CircleMotion>
        ) : (
          <CircleMotion key={step} className={styles.step} sequence="reading">
            <p data-pilot-enter className="form-step-note">Krok 2 ze 2 · Kontakt</p>
            <Heading data-pilot-enter="heading" className={textile ? undefined : "h2"} id="poptavka-nadpis" ref={heading} tabIndex={-1}>
              {agency?.priceList ? "Komu pošleme ceník?" : agency ? "Komu pošleme nabídku?" : "Kam se vám máme ozvat?"}
            </Heading>

            <div className="form-grid-2">
              <label data-pilot-enter className="field">
                <span>Jméno *</span>
                <input {...inputProps("jmeno")} required autoComplete="name" />
              </label>
              <label data-pilot-enter className="field">
                <span>{agency ? "Agentura nebo grafické studio" : "Firma"}</span>
                <input {...inputProps("firma")} autoComplete="organization" />
              </label>
              <label data-pilot-enter className="field">
                <span>E-mail *</span>
                <input {...inputProps("email")} required type="email" autoComplete="email" />
              </label>
              <label data-pilot-enter className="field">
                <span>Telefon</span>
                <input {...inputProps("telefon")} type="tel" autoComplete="tel" />
              </label>
            </div>

            {!textileSelection && (
              <details className={styles.review} data-pilot-enter>
                <summary>
                  Zkontrolovat zadání
                  <span>{[reviewName, reviewSize, reviewCount].filter(Boolean).join(" · ")}</span>
                </summary>
                <p>{series ? [series.breakdown, popis.trim()].filter(Boolean).join("\n\n") : description}</p>
                {termin.trim() && <p>Termín – {termin.trim()}</p>}
                {data.odkaz.trim() && <p>Podklady – {data.odkaz.trim()}</p>}
              </details>
            )}
            {textileSelection && (
              <dl className={styles.summary} data-pilot-enter>
                <dt>Vaše zadání</dt><dd>{description}</dd>
                {data.rozmer && <><dt>Velikost potisku</dt><dd>{data.rozmer}</dd></>}
              </dl>
            )}
            <div data-pilot-enter className="form-actions">
              <button type="submit" className="btn btn--solid">
                {sending ? "Odesíláme…" : agency?.priceList ? "Požádat o partnerský ceník" : "Odeslat nezávaznou poptávku"}
                <span aria-hidden="true">↗</span>
              </button>
              <button
                type="button"
                className="arrow-link"
                onClick={() => {
                  setError(null);
                  focusHeading.current = true;
                  setStep(1);
                }}
              >
                ← Zpět k zadání
              </button>
            </div>
            <p data-pilot-enter className="hero__note form-privacy-note">Údaje použijeme k vyřízení poptávky.</p>
          </CircleMotion>
        )}
      </fieldset>
    </form>
  );
}
