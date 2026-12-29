"use client";

import { CorrectInquiry } from "@/components/CorrectInquiry";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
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

// Stejné snímky jako v galerii a ukázkách zařízení. Volbu popisuje text u rádia.
function SiteSample({ kind }: { kind: WebKind }) {
  return (
    <span className={`${s.sample} ${s[kind]}`} aria-hidden="true">
      {kind === "udalost" ? (
        <>
          <svg className={s.route} viewBox="0 0 200 200" fill="none">
            <path d="M-5 111Q35 28 79 53C112 70 54 89 68 51C80 20 130 23 156 39"
              stroke="#b04634" strokeWidth="1.7" strokeDasharray="4 5" strokeLinecap="round" />
          </svg>
          <span className={s.ticket}>
            <span className={s.paper}>
              <span className={s.pair}><Image src="/images/webdesign/letenka.webp" alt="" width={236} height={154} quality={88} /></span>
              <span className={s.pass}>M &amp; P</span>
              <span className={s.tear} />
            </span>
          </span>
          <svg className={s.plane} viewBox="0 0 70 62" fill="currentColor">
            <path d="M67 31c0-3-7-6-13-6H43L24 3h-8l11 22-16 1-6-7H1l3 12-3 12h4l6-7 16 1-11 22h8l19-22h11c6 0 13-3 13-6Z" />
          </svg>
        </>
      ) : (
        <>
          <span className={s.window}>
            <span className={s.bar}><i /><i /><i /></span>
            <span className={s.canvas}>
              {kind === "vizitka" && <Image src="/images/webdesign/linealux.webp" alt="" width={236} height={154} quality={88} />}
              {kind === "firemni" && <Image src="/images/webdesign/psgreen-desktop.webp" alt="" width={236} height={154} quality={88} />}
              {kind === "redesign" && <>
                <Image src="/images/webdesign/staveris-desktop.webp" alt="" width={236} height={154} quality={88} />
                <svg className={s.wire} viewBox="0 0 160 104">
                  <path fill="#f3f6ff" d="M0 0h160v104H0z" />
                  <path stroke="#64718a" strokeWidth="4" d="M9 10h26m60 0h55" />
                  <path stroke="#8795af" strokeWidth="7" d="M9 30h53M9 42h40M9 54h32" />
                  <path stroke="#b3bfd4" strokeWidth="2" d="M9 66h47M9 71h37" />
                  <rect x="9" y="81" width="21" height="8" rx="2" fill="#7789aa" />
                  <path d="M77 23h74v67H77zM77 23l74 67m0-67L77 90" fill="none" stroke="#90a0bc" strokeWidth="1.3" />
                </svg>
              </>}
            </span>
            {kind === "redesign" && <span className={s.handle}>
              <svg viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 11l-5 5 5 5m8-10 5 5-5 5" />
              </svg>
            </span>}
          </span>
          {kind === "vizitka" && <svg className={s.cursor} viewBox="0 0 48 52">
            <path d="M6 4l36 23-15 2 9 15-8 4-9-15-10 11Z" fill="#24221f" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
          </svg>}
          {kind === "firemni" && <span className={s.mobile}>
            <Image src="/images/webdesign/psgreen-mobil.webp" alt="" width={64} height={139} quality={88} />
          </span>}
        </>
      )}
    </span>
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
  const active = !invalid && Boolean(kind || pages || options.length);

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
            <SiteSample kind={id} />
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
            {invalid ? "Zadejte celé číslo od 1 do 99. U většího webu nechte pole volné a rozsah připište do zprávy." :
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
        {invalid ? <CorrectInquiry sectionId="rozsah" describedBy="napoveda" />
          : <Link className="btn btn--solid btn--lg" href={href}>Poptat web</Link>}
      </div>
    </section>
  );
}
