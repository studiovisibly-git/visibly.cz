"use client";

import { useState } from "react";
import s from "./Rollup.module.css";
import { ReadingStand } from "./Stand";
import stand from "./Stand.module.css";

export function ReadingTest() {
  const [distance, setDistance] = useState(3);
  const [dense, setDense] = useState(false);
  const [counter, setCounter] = useState(false);
  // Relativní zmenšení na displeji. V 1 m necháváme v záběru i nožky.
  const scale = 3 / (2 + distance);

  return (
    <section id="citelnost" className={`container ${s.study}`} data-pilot-sequence="reading" data-pilot-controls="" data-inquiry-clearance="">
      <h2 className="h2" data-pilot-enter="heading">Co přečtete z druhé strany uličky?</h2>
      <div className={s.testView} data-pilot-enter>
        <div className={stand.room} role="img"
          aria-label={`Ukázka roll-upu s ${dense ? "podrobným programem" : "velkým nápisem Filmy z hor"} ze vzdálenosti ${distance} m${counter ? " za pultem" : ""}`}>
          <div className={stand.model} style={{ transform: `translateY(${(1-scale)*29}%) scale(${scale})` }}>
            <ReadingStand dense={dense} />
            <div className={s.counter} data-show={counter} aria-hidden="true" />
          </div>
        </div>
        <div className={s.distance}>
          <label htmlFor="vzdalenost">Vzdálenost</label>
          <output htmlFor="vzdalenost">{distance} m</output>
        </div>
        <input id="vzdalenost" type="range" min="1" max="8" step="1" value={distance} className={stand.range}
          aria-valuetext={distance + " m"} onChange={event => setDistance(event.currentTarget.valueAsNumber)} />
        <div className={s.scale} aria-hidden="true"><span>1 m</span><span>8 m</span></div>
      </div>
      <div className={s.testText} data-pilot-enter>
        <p>Na co vás zveme a kam máte jít? Zkuste poodstoupit na osm metrů. Pak si na stejném stojanu porovnejte dvě pozvánky.</p>
        <fieldset>
          <legend>Co dáme na roll-up?</legend>
          <div className={s.options}>
            <label>
              <input type="radio" name="motiv" value="jednoduse" checked={!dense} onChange={() => setDense(false)} />
              <span>Krátký titulek</span>
            </label>
            <label>
              <input type="radio" name="motiv" value="podrobne" checked={dense} onChange={() => setDense(true)} />
              <span>Celý program</span>
            </label>
          </div>
        </fieldset>
        <label className={s.toggle}>
          <input type="checkbox" checked={counter} onChange={event => setCounter(event.currentTarget.checked)} />
          Postavit před roll-up pult
        </label>
        <p aria-live="polite" className={s.tip}>
          {counter ? "Pult zakryl šipku i označení sálu. V takovém místě posuneme směr nahoru, nebo stojan postavíme vedle pultu."
            : dense ? "Začátky projekcí a názvy filmů si člověk přečte až zblízka. U stánku bychom mu dali program do ruky."
            : "Velký titulek řekne, proč se zastavit. Šipka ukáže cestu. Program a další informace už počkají na návštěvníky u sálu."}
        </p>
        <p className={s.note}>Ukázka na displeji je orientační. Ve skutečném prostoru rozhoduje i světlo a úhel pohledu.</p>
      </div>
    </section>
  );
}
