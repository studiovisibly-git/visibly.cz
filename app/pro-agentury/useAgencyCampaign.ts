import { useEffect, useState } from "react";
import { agencyExample } from "@/lib/agency-order";
import { blankLine, branchDelivery } from "@/lib/agency-allocation";
import { agencyBatch, type AgencyLine, MAX_AGENCY_LINES } from "@/lib/agency-batch";
import { editAgencyHref, readAgencyDraft, saveAgencyDraft } from "@/lib/agency-draft";
import { agencyPasteExample, parseAgencyPaste } from "@/lib/agency-import";
import { regionalBanners } from "@/lib/banner-draft";
import { cityForOrder } from "@/lib/region-order";

export type Shared = Pick<AgencyLine, "artwork" | "delivery" | "date">;
export type Example = "jazz" | "kraj" | "excel";

export function sampleLines(key: Example): AgencyLine[] {
  if (key === "excel") return parseAgencyPaste(agencyPasteExample).lines.map(line => ({
    ...line, delivery: "pobocky",
  }));
  if (key === "kraj") return regionalBanners().map(({ branch, config }) => ({
    ...blankLine, product: "bannery", material: "plny", finish: "lem-oka", branch,
    quantity: config.quantity, width: String(Number(config.width) * 10), height: String(Number(config.height) * 10),
    installation: config.delivery === "montaz", delivery: "pobocky",
  }));
  return [
    { ...agencyExample, branch: "Ostrava", motifs: "1", quantity: "4" },
    { ...agencyExample, branch: "Opava", motifs: "1", quantity: "2" },
  ];
}

export function goTo(id: string) {
  requestAnimationFrame(() => {
    const target = document.getElementById(id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start", behavior: "instant" });
  });
}

function syncUrl(id: string) {
  const url = id ? editAgencyHref(id) : "/pro-agentury#zadani";
  window.history.replaceState(null, "", url);
}

function shared({ date, delivery, artwork }: AgencyLine): Shared {
  return { date, delivery, artwork };
}

type Undo = { lines: AgencyLine[]; id: string; label: string; removed?: number };

function initialPosition(lines: AgencyLine[]) {
  const unfinished = lines.findIndex(row => !agencyBatch([row]));
  return unfinished !== -1 ? unfinished : lines.length === 1 ? 0 : null;
}

export function useAgencyCampaign() {
  const [lines, setLines] = useState<AgencyLine[]>([blankLine]);
  const [position, setPosition] = useState<number | null>(0);
  const [draft, setDraft] = useState("");
  const [undo, setUndo] = useState<Undo>();
  const [message, setMessage] = useState("");
  const [map, setMap] = useState(false);
  const [paste, setPaste] = useState(false);
  const line = lines[position ?? 0];
  const multi = lines.length > 1;
  const full = lines.length >= MAX_AGENCY_LINES;
  const active = multi || Object.values(line).some(Boolean);
  const hasItem = multi || Boolean(line.product || line.width || line.height || line.quantity || line.motifs || line.installation);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.has("serie")) {
      const current = readAgencyDraft(params, true);
      if (current) {
        setDraft(current.id);
        setLines(current.lines);
        setPosition(initialPosition(current.lines));
        setMap(current.lines.some(row => !!row.branch));
      } else setMessage("Tento rozpis už není v záložce dostupný. Zadejte prosím položky znovu.");
    } else if (params.has("vzor")) {
      if (params.getAll("vzor").length === 1 && !params.has("lokalita")) {
        if (params.get("vzor") === "kraj") loadSample("kraj");
        if (params.get("vzor") === "kampan") loadSample("excel");
      }
    } else {
      const branch = cityForOrder(params);
      if (branch) {
        setLines([{ ...blankLine, branch }]);
        setMap(true);
      }
    }
  }, []);

  function update(next: AgencyLine[], forceDraft = false) {
    setLines(next);
    setUndo(undefined);
    setMessage("");
    if (next.length === 1 && !Object.values(next[0]).some(Boolean)) {
      if (draft || line.branch) syncUrl("");
      setDraft("");
      setMap(false);
    } else if (draft || forceDraft || next.length > 1 || next[0].branch.trim() || next[0].installation) {
      const id = draft || crypto.randomUUID();
      saveAgencyDraft(id, next);
      if (!draft) {
        syncUrl(id);
        setDraft(id);
      }
    }
  }

  function patch(changes: Partial<AgencyLine>) {
    const next = lines.map((item, i) => i === position ? { ...item, ...changes } : item);
    update(changes.branch === undefined ? next : branchDelivery(next, lines));
  }

  function common(changes: Partial<Shared>) {
    update(lines.map(item => ({ ...item, ...changes })));
  }

  function open(index: number | null, label = "") {
    setPosition(index);
    setUndo(undefined);
    setMessage(label);
    setMap(index !== null && Boolean(lines[index]?.branch));
    setPaste(false);
    goTo("polozky-tisku");
  }

  function loadSample(key: Example) {
    const next = sampleLines(key);
    update(next, true);
    open(null, key === "kraj" ? "Vzor pro Krnov a Havířov. Rozměry i města můžete změnit." :
      key === "jazz" ? "Vzor z výroby · 6 plachet pro dvě pobočky." : "Vzor kampaně · plachty a fólie pro dvě pobočky.");
  }

  function insert(rows: AgencyLine[]) {
    const settings = shared(lines[0]);
    const incoming = rows.map(row => ({ ...row, ...settings, branch: row.branch || (!hasItem ? line.branch : "") }));
    const next = hasItem ? [...lines, ...incoming] : incoming;
    if (next.length > MAX_AGENCY_LINES || !incoming.length) return;
    update(branchDelivery(next, lines, true), true);
    open(null, "Položky z Excelu · " + incoming.length);
    setUndo({ lines, id: draft, label: "Vrátit vložení" });
  }

  function add(copy: boolean, branch = "") {
    if (full) return;
    const item = copy ? { ...line } : { ...blankLine, ...shared(line), branch };
    update([...lines, item], true);
    open(lines.length, copy ? "Kopie položky " + ((position ?? 0) + 1) + ". Upravte množství nebo pobočku." : "Přidáváte další výrobek.");
    setMap(!!item.branch);
    setUndo({ lines, id: draft, label: "Zrušit přidání" });
  }

  function split(parts: AgencyLine[]) {
    if (position === null || full) return;
    const next = [...lines];
    next.splice(position, 1, ...parts);
    update(branchDelivery(next, lines, true));
    open(null, "Kusy jsou rozdělené mezi pobočky. Celkový počet zůstal stejný.");
    setUndo({ lines, id: draft, label: "Vrátit rozdělení" });
  }

  function remove(index: number) {
    if (!multi) return clear();
    const next = lines.filter((_, i) => i !== index);
    update(branchDelivery(next, lines));
    setPosition(null);
    setMessage("Položka " + (index + 1) + " odebrána" + (lines[index].branch ? " · " + lines[index].branch : ""));
    setUndo({ lines, id: draft, label: "Vrátit položku", removed: position === null ? index : undefined });
  }

  function clear() {
    setDraft("");
    setLines([blankLine]);
    syncUrl("");
    open(0, "Zadání je prázdné.");
    setUndo({ lines, id: draft, label: "Vrátit zadání" });
  }

  function restore() {
    if (!undo) return;
    setLines(undo.lines);
    setDraft(undo.id);
    if (undo.id) saveAgencyDraft(undo.id, undo.lines);
    syncUrl(undo.id);
    if (undo.removed !== undefined) {
      setMessage("");
      requestAnimationFrame(() => document.getElementById("polozka-" + undo.removed)?.focus({ preventScroll: true }));
    } else open(initialPosition(undo.lines), "Předchozí zadání je zpět.");
    setUndo(undefined);
  }

  return { lines, line, draft, multi, full, active, hasItem, position, paste, setPaste, map, setMap, message, undo,
    patch, common, open, loadSample, insert, add, split, remove, clear, restore };
}
