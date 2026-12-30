"use client";

import Link from "next/link";
import { RegionalLink } from "@/components/RegionalLink";
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import hub from "@/components/ServiceHub.module.css";
import sizes from "@/components/SizeStudy.module.css";
import { bannerOrder, defaultBanner, readBannerConfig, type BannerConfig } from "@/lib/banner-order";
import { bannerBatch, MAX_BANNER_LINES, MAX_BRANCH_LENGTH, type BannerLine } from "@/lib/banner-batch";
import { readBannerDraft, readBannerPreset, editBannerHref, saveBannerDraft, bannerInquiryHref } from "@/lib/banner-draft";
import { citiesByRegion, cityForOrder } from "@/lib/region-order";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { CorrectInquiry } from "@/components/CorrectInquiry";
import { bannerCount, printDimension } from "@/lib/print-size";
import { BannerPreview } from "./BannerPreview";
import s from "./Planner.module.css";

const fields = [["width", "Šířka v cm"], ["height", "Výška v cm"], ["quantity", "Počet kusů"]] as const;
const samples = [
  { title: "Plot 2 × 1 m", place: "plot", width: "200", height: "100", material: "plna" },
  { title: "Fasáda 4 × 2 m", place: "fasada", width: "400", height: "200", material: "plna" },
  { title: "Lešení 6 × 3 m", place: "leseni", width: "600", height: "300", material: "sitovina" },
] as const;

function Options<T extends string>({ name, label, options, value, onChange }: {
  name: string; label: string; options: Record<T, string>; value: T; onChange: (choice: T) => void;
}) {
  return (
    <fieldset className={s.options}>
      <legend>{label}</legend>
      {(Object.keys(options) as T[]).map(key => (
        <label key={key}>
          <input type="radio" name={name} value={key} checked={value === key} onChange={() => onChange(key)} />
          {options[key]}
        </label>
      ))}
    </fieldset>
  );
}

type Item = BannerLine & { id: number; file?: File };

// WebKit po dokončení dotyku umístí kurzor za číslo i po synchronním select().
function selectValue(input: HTMLInputElement) {
  const value = input.value;
  input.select();
  requestAnimationFrame(() => {
    if (document.activeElement === input && input.value === value) input.select();
  });
}

function jump(id: string) {
  requestAnimationFrame(() => {
    const target = document.getElementById(id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start", behavior: "instant" });
  });
}

export function BannerPrice({ label }: { label: string }) {
  const [lines, setLines] = useState<Item[]>([{ id: 0, config: defaultBanner, branch: "" }]);
  const nextId = useRef(1);
  const [index, setIndex] = useState(0);
  const [addition, setAddition] = useState<"new" | "copy">();
  const [removed, setRemoved] = useState<{ line: Item; index: number }>();
  const [edited, setEdited] = useState(false);
  const [expired, setExpired] = useState(false);
  const [draftId, setDraftId] = useState("");
  const item = lines[index];
  const { config } = item;
  const order = bannerOrder(config);
  const batch = bannerBatch(lines);
  const multi = lines.length > 1;
  const full = lines.length >= MAX_BANNER_LINES;
  const href = batch && (draftId ? bannerInquiryHref(draftId) : order?.href);
  const selected = edited && (href || "#cena");
  const errors = {
    width: !printDimension(config.width), height: !printDimension(config.height),
    quantity: !bannerCount(config.quantity),
  };
  const invalid = fields.find(([name]) => errors[name])?.[0];
  const firstError = batch ? -1 : lines.findIndex(line => !bannerBatch([line]));

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.has("plachty")) {
      const draft = readBannerDraft(params, true);
      if (!draft) { setExpired(true); return; }
      const restored = draft.lines.map(({ branch, config }, id) => ({ branch, config, id }));
      nextId.current = restored.length;
      setLines(restored);
      setIndex(Math.max(0, restored.findIndex(line => !bannerOrder(line.config))));
      setDraftId(draft.id);
      setEdited(true);
      return;
    }
    const preset = readBannerPreset(params);
    if (preset) {
      nextId.current = preset.length;
      update(preset.map((line, id) => ({ ...line, id })), true);
      return;
    }
    const incoming = readBannerConfig(params);
    const branch = incoming?.ostrava ? "Ostrava" : cityForOrder(params) ?? "";
    if (incoming || branch) {
      setLines([{ id: 0, config: incoming ?? defaultBanner, branch }]);
      setEdited(!!incoming);
    }
  }, []);
  useEffect(() => {
    if (selected) return registerProductInquiry(selected);
  }, [selected]);

  function update(next: Item[], useDraft = false) {
    setLines(next);
    setEdited(true);
    if (!draftId && !useDraft) return;
    const id = draftId || crypto.randomUUID();
    saveBannerDraft(id, next);
    if (!draftId) {
      setDraftId(id);
      // Zpět z kontaktu i obnovení záložky vrátí stejný rozpis.
      window.history.replaceState(null, "", editBannerHref(id));
    }
  }

  function patch(changes: Partial<Item>) {
    update(lines.map(line => line.id === item.id ? { ...line, ...changes } : line), "branch" in changes);
  }
  const change = (values: Partial<BannerConfig>) => patch({ config: { ...config, ...values } });

  function select(position: number, mode?: "new" | "copy") {
    setIndex(position);
    setAddition(mode);
    jump("plachta-editor");
  }

  function add(source?: Item) {
    if (full || !batch) return;
    const line = source ?? { config: { ...defaultBanner, width: "", height: "" }, branch: "" };
    update([...lines, { ...line, id: nextId.current++ }], true);
    setRemoved(undefined);
    select(lines.length, source ? "copy" : "new");
  }

  const recap = useRef<HTMLDivElement>(null);
  const scrollAnchor = useRef<{ bounds: DOMRect; focus: string } | null>(null);

  useLayoutEffect(() => {
    const anchor = scrollAnchor.current;
    scrollAnchor.current = null;
    if (!anchor || !recap.current) return;
    const target = document.getElementById(anchor.focus);
    if (!target) return;
    target.focus({ preventScroll: true });

    // Držíme začátek rozpisu na místě. Když se seznam zkrátí až nad
    // spodní okraj okna, podržíme místo něj součet, aby nevyskočila další sekce.
    const before = anchor.bounds;
    const after = recap.current.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(recap.current).scrollMarginTop) || 0;
    const delta = Math.min(0, after.top - before.top,
      after.bottom - Math.min(before.bottom, window.innerHeight),
      target.getBoundingClientRect().top - top);
    const shift = removed ? delta : Math.max(delta, target.getBoundingClientRect().bottom - window.innerHeight + top);
    if (Math.abs(shift) > 0.5) window.scrollBy({ top: shift, behavior: "instant" });
  }, [removed]);

  function remove(position: number) {
    if (!multi) return;
    if (recap.current) scrollAnchor.current = { bounds: recap.current.getBoundingClientRect(), focus: "plachta-vratit" };
    setAddition(undefined);
    setRemoved({ line: lines[position], index: position });
    update(lines.filter((_, i) => i !== position));
    setIndex(position < index ? index - 1 : Math.min(index, lines.length - 2));
  }

  function undo() {
    if (!removed || full) return;
    const next = lines.slice();
    next.splice(removed.index, 0, removed.line);
    update(next);
    setRemoved(undefined);
    setIndex(removed.index);
    if (recap.current) scrollAnchor.current = { bounds: recap.current.getBoundingClientRect(), focus: "plachta-upravit-" + removed.line.id };
  }

  const undoNotice = removed && <div className={s.undo} role="status">
    <span>Odebráno · {removed.line.branch.trim() || "položka " + (removed.index + 1)}</span>
    <button id="plachta-vratit" type="button" onClick={undo}>Vrátit</button>
  </div>;

  const advice = order && <>
    {order.eyelets
      ? `Na jednu plachtu vychází přibližně ${order.eyelets.toLocaleString("cs-CZ")} ${order.eyelets === 4 ? "oka" : "ok"}.`
      : config.finish === "tunel" ? "Připište do poptávky průměr tyče a stranu, na které má být tunel."
      : config.finish === "oka" ? "Rozestup ok navrhneme podle místa a způsobu uchycení."
      : "Pošlete fotku místa. Navrhneme, jak plachtu upevnit."}{" "}
    {order.short > 320 ? "Před tiskem vám ukážeme, kudy povedou spoje." :
      order.short === 320 ? "U šířky 3,2 m ověříme rezervu na zakončení." : ""}
  </>;

  const branchField = <label className={s.branch}>
    <span>Město nebo pobočka <small>volitelné</small></span>
    <input type="text" maxLength={MAX_BRANCH_LENGTH} autoComplete="off" placeholder="Např. Ostrava-Poruba"
      value={item.branch} list="plachta-mesta" onFocus={e => selectValue(e.currentTarget)}
      onChange={e => patch({ branch: e.target.value.replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, ""), config: { ...config, ostrava: false } })} />
  </label>;

  return (
    <section className={`container ${hub.handover}`} id="cena" aria-labelledby="cena-title" data-pilot-sequence="reading">
      <h2 className="h2" id="cena-title" data-pilot-enter="heading">Jak bude vypadat váš banner?</h2>
      <p className={s.intro} data-pilot-enter>Pro každou pobočku můžete zvolit jiný rozměr, materiál i způsob předání. Vše naceníme v jedné nabídce.</p>
      <noscript><p>Pro náhled a sčítání plachet zapněte JavaScript nebo nám <Link className="arrow-link" href="/kontakt?sluzba=bannery-a-plachty#poptavka">pošlete rozpis</Link>.</p></noscript>
      {expired ? <p role="alert">Tento rozpis tu nemáme. Otevřete původní záložku nebo{" "}
        <a className="arrow-link" href="/tisk/bannery-a-plachty#cena">začněte nový rozpis</a>.</p> :
      <div className={s.configurator} data-pilot-controls="" data-inquiry-clearance="">
        <datalist id="plachta-mesta">
          {citiesByRegion.flatMap(region => region.cities.map(city => <option key={city} value={city} />))}
        </datalist>
        <div className={s.planner}>
          <div className={s.tools} id="plachta-editor" tabIndex={-1} role="group" aria-labelledby={multi ? "plachta-pozice" : "cena-title"} data-pilot-enter>
            {multi && <div className={s.position} data-addition={addition}>
              <span id="plachta-pozice">
                {addition ? <>
                  Přidáváte {index + 1}. položku
                  <small>{addition === "copy" ? "Zkopírovali jsme nastavení." :
                    index === 1 ? "První už je v rozpisu." : "Předchozí už jsou v rozpisu."}</small>
                </> : <>Položka {index + 1} / {lines.length}</>}
              </span>
              <button type="button" onClick={() => jump("plachta-rozpis")}>K rozpisu ↓</button>
            </div>}
            <div className={s.samples}>
              <span>Příklady</span>
              {samples.map(({ title, ...sample }) => <button key={title} type="button" onClick={() => change(sample)}>{title}</button>)}
            </div>
          </div>
          <div className={s.display} data-pilot-enter>
            {multi && <div className={s.caption}>
              <span className={s.number}>{index + 1}</span>
              <strong>{item.branch.trim() || "Položka " + (index + 1)}</strong>
              {order && <span>{order.count} ks · {order.area} m²</span>}
            </div>}
            <BannerPreview key={item.id} config={config} order={order} file={item.file} setFile={file => patch({ file })} />
            {multi && order && <p className={s.sheetNote}>{advice}</p>}
          </div>
          <div className={s.fields} data-pilot-enter>
            {multi && branchField}
            <div className={s.dimensions}>
              {fields.map(([name, title]) =>
                <label key={name}>{title}
                  <input inputMode={name === "quantity" ? "numeric" : "decimal"} value={config[name]} autoComplete="off" placeholder={addition === "new" ? "—" : name === "width" ? "200" : "100"}
                    aria-invalid={errors[name]} aria-describedby={invalid === name ? "chyba-plachty" : undefined}
                    onFocus={e => selectValue(e.currentTarget)}
                    onChange={e => change({ [name]: e.target.value })} />
                </label>)}
            </div>
            {invalid && <p className={s.error} id="chyba-plachty" role={!config.width && !config.height ? undefined : "alert"}>
              {!config.width && !config.height ? "Vyberte příklad nebo zadejte vlastní rozměry." : invalid === "quantity" ? "Počet kusů zadejte celým číslem od 1 do 9 999."
                : (invalid === "width" ? "Šířku" : "Výšku") + " zadejte od 0,1 do 99 999,9 cm s nejvýš jedním desetinným místem."}
            </p>}
            {config.distance && <div className={s.distance}>
              Čitelnost ze vzdálenosti {config.distance} m
              <button type="button" onClick={() => change({ distance: undefined })}>Odebrat vzdálenost</button>
            </div>}
            <Options name="umisteni" label="Kam plachtu pověsíte?" value={config.place}
              options={{ plot: "Plot", fasada: "Fasáda", leseni: "Lešení" }} onChange={place => change({ place })} />
            <Options name="material" label="Materiál" value={config.material}
              options={{ plna: "Plná plachta", sitovina: "Síťovina", poradit: "Poradit" }} onChange={material => change({ material })} />
            <Options name="uchyceni" label="Uchycení" value={config.finish}
              options={{ oka: "Lem s oky", tunel: "Tunel na tyč", poradit: "Poradit" }} onChange={finish => change({ finish })} />
            {config.finish === "oka" &&
              <Options name="roztec" label="Rozestup ok po obvodu" value={config.spacing}
                options={{ "25": "Do 25 cm", "50": "Do 50 cm", poradit: "Poradit" }} onChange={spacing => change({ spacing })} />}
            <Options name="predani" label="Předání" value={config.delivery}
              options={{ odber: "Odběr v Opavě", doprava: "Doprava", montaz: "S montáží" }} onChange={delivery => change({ delivery })} />
            {!multi && branchField}
          </div>
        </div>

        <div ref={recap} className={s.recap} id="plachta-rozpis" tabIndex={-1} role="group" aria-label="Rozpis plachet">
          {full ? <p className={s.note}>Máte víc než {MAX_BANNER_LINES} položek? Do poptávky přidejte odkaz na celý rozpis.</p> :
            <div className={s.additions}>
              <button className={s.add} disabled={!batch} type="button" onClick={() => add()}>
                <span aria-hidden="true">+</span> Přidat rozměr nebo pobočku
              </button>
              <button type="button" aria-label={"Kopírovat aktuální položku " + (index + 1)} disabled={!batch} onClick={() => add(item)}>Kopírovat</button>
            </div>}
          {multi && <div className={s.heading}>
            <h3>Rozpis plachet</h3>
            <button type="button" onClick={() => jump("plachta-celkem")}>K součtu ↓</button>
          </div>}
          {!multi && undoNotice}
          {multi && <ol className={s.rows}>
            {lines.map((line, i) => {
              const row = batch?.rows[i] ?? bannerBatch([line])?.rows[0];
              const title = line.branch.trim() || "Položka " + (i + 1);
              return <Fragment key={line.id}>
                {removed?.index === i && <li role="none" className={s.undoRow}>{undoNotice}</li>}
                <li aria-current={index === i ? "true" : undefined}>
                  <span className={s.number} aria-hidden="true">{i + 1}</span>
                  <div className={s.entry}>
                    <strong>{title}</strong>
                    {row ? <>
                      <span>{row.count} ks · {row.size} · {row.area} m²</span>
                      <small>{row.details}</small>
                    </> : <strong>Doplňte rozměry a počet kusů.</strong>}
                    <div className={s.actions}>
                      <button id={"plachta-upravit-" + line.id} type="button" aria-label={"Upravit položku " + (i + 1) + ", " + title} onClick={() => select(i)}>Upravit</button>
                      {!full && row && <button type="button" disabled={!batch} aria-label={"Kopírovat položku " + (i + 1) + ", " + title} onClick={() => add(line)}>Kopírovat</button>}
                      <button className={s.delete} type="button" aria-label={"Odebrat položku " + (i + 1) + ", " + title} onClick={() => remove(i)}>
                        <svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" strokeWidth="1.7" fill="none" aria-hidden="true">
                          <path d="M3 6h18M9 6V3h6v3M5.5 6l1 15h11l1-15M10 10v7m4-7v7"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </li>
              </Fragment>;
            })}
            {removed?.index === lines.length && <li role="none" className={s.undoRow}>{undoNotice}</li>}
          </ol>}
          <div className={s.total} tabIndex={-1} id="plachta-celkem">
            <h3 className="sr-only">Souhrn zakázky</h3>
            <div aria-live="polite" aria-atomic="true">
              {batch && order ? <>
                <dl className={s.figures}>
                  <div><dt>Počet</dt><dd>{batch.count.toLocaleString("cs-CZ")} ks</dd></div>
                  <div><dt>Tisk celkem</dt><dd>{batch.area} m²</dd></div>
                  {batch.hasHem && <div><dt>{multi ? "Lem s oky" : "Lem celkem"}</dt><dd>{batch.hem} m</dd></div>}
                </dl>
                {multi ? <p>Rozpis přeneseme do poptávky. Tam můžete doplnit přesné adresy a odkaz na tisková data.</p> :
                <p>{advice}</p>}
              </> : <p>{multi ? "U položky " + (firstError + 1) + " zkontrolujte" : "Zkontrolujte"} rozměry a počet kusů.</p>}
            </div>
            {href ? <RegionalLink className="btn btn--solid btn--lg" prefetch={false} href={href}>{multi ? "Nacenit všechny plachty" : label}</RegionalLink>
              : firstError === index ? <CorrectInquiry sectionId="cena" describedBy="chyba-plachty" />
              : <button className="btn btn--solid btn--lg" type="button" onClick={() => select(firstError)}>Opravit položku {firstError + 1}</button>}
          </div>
        </div>
      </div>}
      <div className={sizes.methods} data-pilot-sequence="reading">
        <div data-pilot-enter>
          <Link className="arrow-link" href="/tiskarna-ostrava"><LinkLabel>Z Opavy do Ostravy i po kraji</LinkLabel></Link>
          <p>Hotovou plachtu si můžete vyzvednout u nás na Komárovské 2662/2 v Opavě. Do Ostravy i po celém Moravskoslezském kraji domluvíme dopravu a montáž. Obojí v nabídce uvidíte zvlášť.</p>
        </div>
        <div data-pilot-enter>
          <Link className="arrow-link" href="/pro-agentury"><LinkLabel>Tisk pro agentury a grafická studia</LinkLabel></Link>
          <p>Chystáte stejnou kampaň pro víc poboček? Zkopírujte první položku a upravte město a počet kusů. Plachty můžeme doručit přímo vašim klientům v neutrálním balení s vaším dodacím listem.</p>
        </div>
      </div>
    </section>
  );
}
