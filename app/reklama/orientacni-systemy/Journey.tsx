"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { routes, Signs, type ObjectType, type Scene } from "./Signs";
import s from "./Journey.module.css";

const stops = {
  lobby: "Recepce", lift: "Výtah", turn: "Chodba", door: "Dveře",
  gate: "Vjezd", yard: "Rozcestí", hall: "Hala",
};
const indoors: Scene[] = ["lobby", "lift", "turn", "door"];
const outdoors: Scene[] = ["gate", "yard", "hall"];
const photos = [...indoors, ...outdoors];
const directions = ["Doleva", "Doprava"];
const types = Object.keys(routes) as ObjectType[];

function readSign(scene: Scene, type: ObjectType) {
  const { number, plaque, ranges, floors } = routes[type];
  switch (scene) {
    case "lobby":
    case "lift": return floors.map((name, i) => `${i || "Přízemí"}${i ? ". patro" : ""} – ${name}.`).join(" ");
    case "door": return `${plaque} ${number}.`;
    case "gate": return "Plán areálu. Vlevo hala B, výdej. Vpravo hala A, příjem.";
    case "hall": return "Hala B, výdej zboží.";
    default: return `Doleva ${ranges[0]}, doprava ${ranges[1]}.`;
  }
}

export function Journey() {
  const [type, setType] = useState<ObjectType>("firma");
  const [index, setIndex] = useState(0);
  const [marked, setMarked] = useState(true);
  const [detail, setDetail] = useState(false);
  const [retry, setRetry] = useState(false);
  // Při prolínání zůstává pod novým pohledem původní snímek i s jeho cedulemi.
  const [previous, setPrevious] = useState<{ scene: Scene; type: ObjectType } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const route = routes[type];
  const outside = type === "areal";
  const scenes = outside ? outdoors : indoors;
  const scene = scenes[index];
  const last = index === scenes.length - 1;
  const turn = scene === "turn" || scene === "yard";

  function visit(next: number, building = type, keepFocus = false) {
    const destination = (building === "areal" ? outdoors : indoors)[next];
    setPrevious(scene === destination ? null : { scene, type });
    setRetry(false);
    setDetail(false);
    setIndex(next);
    if (building !== type) {
      setType(building);
      setMarked(true);
    }
    if (!keepFocus) heading.current?.focus({ preventScroll: true });
  }

  function decide(correct: boolean) {
    if (correct) visit(index + 1);
    else setRetry(true);
  }

  function prompt() {
    if (!marked) {
      if (last) return "Jste na správném místě? Zapněte značení a ověřte si cíl.";
      return retry ? "Tudy ne. Zkuste druhou možnost nebo zapněte značení." : "Kudy dál? Zkuste to po paměti nebo zapněte značení.";
    }
    if (last) return outside
      ? "Jste v cíli. Pomohl plán areálu, směrovka a nápis nad vraty."
      : "K cíli vedla tabule, označení výtahu, směrovka a číslo dveří.";
    if (retry) {
      if (turn) return outside ? "Tudy se jede k příjmu zboží. Zkuste druhý směr." : `Tady jsou dveře ${route.ranges[1 - route.side]}. Zkuste druhou chodbu.`;
      return `Váš cíl je na jiném podlaží. Zkuste ${route.floor}. patro.`;
    }
    if (turn) return outside ? "Jste na rozcestí. Kudy pojedete k výdeji?" : `Jste ${route.floor === 2 ? "ve" : "v"} ${route.floor}. patře. Kudy se dáte ke dveřím číslo ${route.number}?`;
    if (scene === "lift") return "Jste u výtahu v přízemí. Které patro zvolíte?";
    if (outside) return "Jedete pro zásilku. Na plánu u brány najděte výdej zboží.";
    return "Na tabuli u recepce najděte patro. Za rohem je výtah.";
  }

  const message = prompt();
  return (
    <section className={`container ${hub.handover}`} id="trasa" data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Najdete cestu bez ptaní?"
        text="Jděte podle cedulí nebo si vyberte zastávku přímo na trase." />
      <div className={s.journey} data-pilot-enter>
        <div className={s.types} role="group" aria-label="Vybrat modelovou trasu">
          {types.map(id => (
            <button type="button" key={id} aria-pressed={id === type} onClick={() => visit(0, id, true)}>{routes[id].label}</button>
          ))}
        </div>

        <figure className={s.view}>
          <div className={s.frame} data-scene={scene} data-zoom={detail}>
            <div className={s.photo}>
              {photos.map(id => {
                const active = id === scene;
                const subject = active ? type : previous?.scene === id ? previous.type : null;
                return (
                  <div key={id} className={s.shot} data-active={active} data-previous={id === previous?.scene}>
                    <Image src={`/images/orientacni-systemy/${id}.webp`} alt="" unoptimized
                      width="1200" height="800" aria-hidden="true" />
                    {subject && <span className={s.signs} data-visible={marked}>
                      <Signs key={subject} type={subject} scene={id} />
                    </span>}
                  </div>
                );
              })}
            </div>
            {previous?.scene === "lift" && scene === "turn" && <span className={s.doors} aria-hidden="true"><i /><i /></span>}
            {marked && <button type="button" className={s.zoom} aria-label="Detail značení" aria-pressed={detail}
              onClick={() => setDetail(!detail)} onKeyDown={e => { if (e.key === "Escape") setDetail(false); }}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6M6 10h8" />{!detail && <path d="M10 6v8"/>}
              </svg>
            </button>}
          </div>
          <figcaption className={s.caption}>
            <div role="group" aria-label="Porovnat pohledy">
              {[true, false].map(value => (
                <button key={String(value)} type="button" aria-pressed={marked === value}
                  onClick={() => { setMarked(value); setDetail(false); }}>
                  <span>{value ? "Se značením" : "Bez značení"}</span>
                </button>
              ))}
            </div>
            <button type="button" className={s.again} onClick={() => visit(0)} disabled={index === 0}>Od začátku</button>
          </figcaption>
        </figure>

        <div className={s.guidance}>
          <div className={s.stops} style={{
            "--inset": `${50 / scenes.length}%`,
            "--progress": index / (scenes.length - 1),
          } as CSSProperties}>
            <span className={s.track} aria-hidden="true" />
            <ol className={s.path} aria-label="Přejít na zastávku">
              {scenes.map((id, i) => (
                <li key={id} data-done={i < index}>
                  <button type="button" aria-current={i === index ? "step" : undefined}
                    onClick={() => visit(i, type, true)}>
                    <span className="link-label">{stops[id]}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <h3 ref={heading} tabIndex={-1}><span key={type}>{route.target}</span></h3>
            <p><span key={message}>{message}</span></p>
            <span className="sr-only">{stops[scene]}. {marked && readSign(scene, type)}</span>
          </div>
          <div className={s.actions}>
            {last ? (
              <a className="btn btn--solid btn--lg" href="#zadani"
                onClick={() => window.dispatchEvent(new CustomEvent("visibly:wayfinding-example", { detail: type }))}>
                Použít typ objektu v zadání
              </a>
            ) : turn || scene === "lift" ? (
              (turn ? directions : ["1. patro", "2. patro"]).map((label, i) => (
                <button type="button" key={label} className="btn btn--lg"
                  onClick={() => decide(turn ? i === route.side : i + 1 === route.floor)}>
                  {turn && !i && <span aria-hidden="true">←</span>}{label}{turn && i === 1 && <span aria-hidden="true">→</span>}
                </button>
              ))
            ) : (
              <button type="button" className="btn btn--solid btn--lg" onClick={() => visit(1)}>
                {outside ? "Projet bránou" : "Jít k výtahu"}<span aria-hidden="true">→</span>
              </button>
            )}
            <button type="button" className={s.back} disabled={index === 0} onClick={() => visit(index - 1)}><span className="link-label">Zpět</span></button>
          </div>
        </div>
      </div>
    </section>
  );
}
