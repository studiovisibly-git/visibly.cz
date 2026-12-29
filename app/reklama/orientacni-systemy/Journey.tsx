"use client";

import Image from "next/image";
import { useRef, useState } from "react";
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
  const [ride, setRide] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const route = routes[type];
  const outside = type === "areal";
  const scenes = outside ? outdoors : indoors;
  const scene = scenes[index];
  const last = index === scenes.length - 1;
  const turn = scene === "turn" || scene === "yard";

  function visit(next: number, building?: ObjectType) {
    setRide(scene === "lift" && next === 2);
    setRetry(false);
    setDetail(false);
    setIndex(next);
    if (building) { setType(building); setMarked(true); }
    else heading.current?.focus({ preventScroll: true });
  }

  function decide(correct: boolean) {
    if (correct) visit(index + 1);
    else setRetry(true);
  }

  function prompt() {
    if (!marked) {
      if (last) return "Jste opravdu na správném místě? Zapněte značení a ověřte si cíl.";
      return "Jak byste se rozhodli bez tabulek? Zapněte značení nebo zkuste pokračovat po paměti.";
    }
    if (last) return outside
      ? "Jste v cíli. Od vjezdu vás vedl plán areálu, směrovka na rozcestí a nápis nad vraty."
      : "Jste v cíli. Cestu vám ukázala vstupní tabule, označení výtahu, směrovka na patře a číslo na dveřích.";
    if (retry) {
      if (turn) return outside ? "Tudy se jede k příjmu zboží. Zkuste druhý směr." : `V této chodbě jsou dveře ${route.ranges[1 - route.side]}. Zkuste druhou chodbu.`;
      return `Váš cíl je na jiném podlaží. Zkuste ${route.floor}. patro.`;
    }
    if (turn) return outside ? "Na konci příjezdové cesty se silnice dělí. Kudy pojedete k výdeji?" : `Jste ${route.floor === 2 ? "ve" : "v"} ${route.floor}. patře. Kterou chodbou se vydáte ke dveřím s číslem ${route.number}?`;
    if (scene === "lift") return "Jste u výtahu v přízemí. Které patro zvolíte?";
    if (outside) return "Přijíždíte pro zásilku. Na plánu u brány najděte halu, kde se zboží vydává.";
    return "Na tabuli u recepce najděte patro. Za rohem je výtah.";
  }

  return (
    <section className={`container ${hub.handover}`} id="trasa" data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Najdete cestu bez ptaní?"
        text="Vyberte si modelovou trasu a zkuste ji projít se značením i bez něj." />
      <div className={s.journey} data-pilot-enter>
        <div className={s.types} role="group" aria-label="Vybrat modelovou trasu">
          {types.map(id => (
            <button type="button" key={id} aria-pressed={id === type} onClick={() => visit(0, id)}>{routes[id].label}</button>
          ))}
        </div>

        <figure className={s.view}>
          <div className={s.frame} data-scene={scene} data-zoom={detail}>
            <div className={s.photo}>
              {scenes.map(id => (
                <Image key={id} src={`/images/orientacni-systemy/${id}.webp`} alt="" unoptimized
                  width="1200" height="800" aria-hidden="true" data-active={id === scene} />
              ))}
              {marked && <Signs type={type} scene={scene} />}
            </div>
            {ride && <span className={s.doors} aria-hidden="true"><i /><i /></span>}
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
                  onClick={() => { setMarked(value); setDetail(false); setRide(false); }}>
                  <span>{value ? "Se značením" : "Bez značení"}</span>
                </button>
              ))}
            </div>
            <button type="button" className={s.again} onClick={() => visit(0)} disabled={index === 0}>Od začátku</button>
          </figcaption>
        </figure>

        <div className={s.guidance}>
          <ol className={s.path} aria-label="Postup na trase">
            {scenes.map((id, i) => (
              <li key={id} aria-current={i === index ? "step" : undefined} data-done={i < index}>{stops[id]}</li>
            ))}
          </ol>
          <div aria-live="polite" aria-atomic="true">
            <h3 ref={heading} tabIndex={-1}>{route.target}</h3>
            <p>{prompt()}</p>
            <span className="sr-only">{stops[scene]}. {marked && readSign(scene, type)}</span>
            {retry && !marked && <span className={s.help}>Tudy ne. Zkuste druhou možnost.</span>}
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
            {index > 0 && <button type="button" className={s.back} onClick={() => visit(index - 1)}><span className="link-label">Zpět</span></button>}
          </div>
        </div>
      </div>
    </section>
  );
}
