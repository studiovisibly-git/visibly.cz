"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SectionHead } from "@/components/Sections";
import { registerProductInquiry } from "@/lib/product-inquiry";
import { webInquiryUrl, webKinds, webOptions, type WebKind, type WebOption } from "@/lib/web-order";
import hub from "@/components/ServiceHub.module.css";
import s from "./WebPlanner.module.css";

const scopes: Record<WebKind, { intro: string; tip: string; example: string }> = {
  vizitka: {
    intro: "Jedna stránka s nabídkou, ukázkou práce a kontaktem.",
    tip: "Stačí, aby zákazníci našli váš showroom a věděli, kdy máte otevřeno? Všechno podstatné se vejde na jednu stránku.",
    example: "1",
  },
  firemni: {
    intro: "Samostatná stránka pro každou službu i pro vaše zakázky.",
    tip: "Počítejte úvod, každou službu zvlášť, ukázky práce a kontakt. Při třech službách je to třeba šest stránek.",
    example: "6",
  },
  redesign: {
    intro: "Nový vzhled a snazší cesta k poptávce na stávajícím webu.",
    tip: "Pošlete nám v dalším kroku odkaz na dnešní web. Společně projdeme, které stránky zachovat, které spojit a co chybí.",
    example: "8",
  },
  udalost: {
    intro: "Pozvánka, program a cesta na místo v telefonu hosta.",
    tip: "U svatby může být vše na jedné stránce. U konference se může hodit zvláštní program, seznam řečníků i registrace.",
    example: "1",
  },
};

function Sketch({ kind }: { kind: WebKind }) {
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="80" cy="80" r="80" stroke="none" fill="var(--surface)" />
      {kind === "udalost" ?
        <g transform="rotate(-16 80 80)">
          <path d="M29 52h102v21a7 7 0 0 0 0 14v21H29V87a7 7 0 0 0 0-14Z" fill="var(--paper)" />
          <path d="M102 54v52" strokeDasharray="3 5" />
          <path d="M111 67h12m-12 5h12m-12 4h12m-12 3h12m-12 7h12m-12 6h12" />
          <path className={s.plane} d="M82 76q12 4 0 8H70L58 98h-5l7-14-12-1-5 5h-3l2-8-2-8h3l5 5 12-1-7-14h5l12 14Z" fill="currentColor" />
        </g> :
        <g transform={kind === "firemni" ? "translate(-6 7)" : undefined}>
          {kind === "firemni" && <g className={s.stack}><path d="M49 40h89v65M42 47h89v65" /></g>}
          <rect x="35" y="54" width="89" height="65" rx="4" fill="var(--paper)" />
          <path d="M35 65h89M42 59.5h.3m4.7 0h.3m4.7 0h.3" />
          <path d="M45 79h27m-27 6h21m-21 6h15" />
          <path d="M45 103h14" strokeWidth="5" />
          <g className={s.picture}>
            <circle cx="97" cy="91" r="16" />
            <path d="m83 97 12-11 13 14" />
            <circle cx="101" cy="84" r="1" />
          </g>
          {kind === "redesign" && <g className={s.redraw}>
            <circle cx="98" cy="92" r="24" fill="var(--paper)" stroke="none" />
            <path d="M83 91a15 15 0 0 1 28-6m-7 0h8v-8m1 16a15 15 0 0 1-28 6m7 0h-8v8" />
          </g>}
        </g>}
    </svg>
  );
}

export function WebPlanner() {
  const [kind, choose] = useState<WebKind | null>(null);
  const [size, setSize] = useState("");
  const [options, setOptions] = useState<WebOption[]>([]);
  const scope = kind && scopes[kind];
  const invalid = size !== "" && !/^[1-9]\d?$/.test(size);
  const pages = kind === "vizitka" ? 1 : size && !invalid ? Number(size) : null;
  const href = webInquiryUrl({ kind, pages, options });
  const active = Boolean(kind || pages || options.length);

  useEffect(() => {
    if (active) return registerProductInquiry(href);
  }, [active, href]);

  return (
    <section className={`container ${hub.handover} ${s.section}`} id="rozsah" data-pilot-sequence="reading">
      <SectionHead title="Jaký web potřebujete?" />
      <fieldset className={s.kinds} data-pilot-controls="">
        <legend className="sr-only">Vyberte typ webu</legend>
        {(Object.keys(webKinds) as WebKind[]).map(id => (
          <label key={id} data-pilot-enter="circle">
            <input className="sr-only" type="radio" name="druh" value={id} checked={id === kind}
              onChange={() => { choose(id); if (id === "vizitka") setSize(""); }} />
            <Sketch kind={id} />
            <span className={s.name}><i aria-hidden="true" />{webKinds[id]}</span>
            <span className={s.intro}>{scopes[id].intro}</span>
          </label>
        ))}
      </fieldset>
      <div className={s.plan} data-pilot-enter data-pilot-controls="" data-inquiry-clearance="">
        <div>
          <label className={s.size}>
            <span>Přibližný počet stránek</span>
            <input type="text" name="stranek" inputMode="numeric" placeholder={scope ? "např. " + scope.example : "např. 6"}
              autoComplete="off" value={kind === "vizitka" ? "1" : size} readOnly={kind === "vizitka"}
              aria-invalid={invalid} aria-describedby="napoveda" onChange={event => setSize(event.target.value.trim())} />
          </label>
          <p key={kind} className={s.advice} id="napoveda" aria-live="polite">
            {invalid ? "Zadejte celé číslo od 1 do 99. U většího webu nechte pole volné a rozsah připište do zprávy. Neplatný počet nepřeneseme." :
              scope?.tip ?? "Pokud počet ještě neznáte, nechte pole volné. Strukturu webu navrhneme podle toho, co mají zákazníci najít."}
          </p>
        </div>
        <fieldset className={s.extras}>
          <legend>S čím ještě pomůžeme?</legend>
          {(Object.keys(webOptions) as WebOption[]).map(id => (
            <label key={id}>
              <input type="checkbox" name="doplnky" value={id} checked={options.includes(id)}
                onChange={event => setOptions(event.target.checked ? [...options, id] : options.filter(o => o !== id))} />
              {webOptions[id]}
            </label>
          ))}
        </fieldset>
      </div>
      <div className={s.outcome} data-inline-inquiry="">
        <div>
          <p aria-live="polite" aria-atomic="true">{active
            ? [kind ? webKinds[kind] : "Tvorba webu", pages && `${pages} ${pages === 1 ? "stránka" : pages < 5 ? "stránky" : "stránek"}`,
                ...options.map(id => webOptions[id].toLowerCase())].filter(Boolean).join(" · ")
            : "Vybrané údaje přeneseme do poptávky."}</p>
          {(active || size) && <button type="button" className="underline-slide"
            onClick={() => { choose(null); setSize(""); setOptions([]); }}>Zrušit výběr</button>}
        </div>
        <Link className="btn btn--solid btn--lg" href={href}>Poptat web</Link>
      </div>
    </section>
  );
}
