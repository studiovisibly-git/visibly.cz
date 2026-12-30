import { AGENCY_SLUG, emptyAgencyOrder } from "./agency-order";
import { agencyBatch, isAgencyDraft, type AgencyLine } from "./agency-batch";

const prefix = "visibly:agentury:";
const memory = new Map<string, string>();
type Params = Pick<URLSearchParams, "getAll" | "keys">;
const token = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;

export const editAgencyHref = (id: string) => `/pro-agentury?serie=${id}#zadani`;
export const agencyInquiryHref = (id: string) => `/kontakt?sluzba=${AGENCY_SLUG}&serie=${id}#poptavka`;

// Jen pole výroby, nikdy celý obsah schránky, kontakty nebo dočasné údaje editoru.
const keys = Object.keys(emptyAgencyOrder).concat("branch", "installation");
export function saveAgencyDraft(id: string, lines: readonly AgencyLine[]) {
  if (!token.test(id)) return;
  const raw = JSON.stringify(lines, keys);
  memory.set(id, raw);
  try { sessionStorage.setItem(prefix + id, raw); } catch { /* Přechod uvnitř webu funguje i bez úložiště. */ }
}

export function readAgencyDraft(params: Params, editing = false) {
  const ids = params.getAll("serie");
  const services = params.getAll("sluzba");
  if (ids.length !== 1 || !token.test(ids[0]) ||
      (editing ? services.length !== 0 : services.length !== 1 || services[0] !== AGENCY_SLUG)) return null;
  for (const key of params.keys()) {
    if (!/^(serie$|sluzba$|utm_|gclid$|fbclid$)/.test(key)) return null;
  }
  const id = ids[0];
  try {
    const raw = memory.get(id) ?? sessionStorage.getItem(prefix + id);
    if (!raw) return null;
    const lines: AgencyLine[] = JSON.parse(raw);
    if (editing ? !isAgencyDraft(lines) : !agencyBatch(lines)) return null;
    return { id, lines };
  } catch { return null; }
}
