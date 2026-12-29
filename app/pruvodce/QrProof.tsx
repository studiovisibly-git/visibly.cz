"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import { qrSizes } from "@/lib/finishing-order";
import { qrDimensions, qrPath } from "@/lib/qr-proof";
import shared from "./Studies.module.css";
import s from "./QrProof.module.css";

const examples = {
  vizitka: {
    title: "Vizitka", size: 25, alt: "Vizitka s fialovou květinou a QR kódem vpravo",
    tip: "Zkuste kód načíst z ruky. Zůstane kolem něj volno, i když přidáte kontakt?",
    action: "Zadat tisk vizitek", service: "tiskoviny", anchor: "vizitky",
  },
  etiketa: {
    title: "Etiketa", size: 30, alt: "QR kód na bílé etiketě kolem lahve o průměru 70 mm",
    tip: "Přiložte výtisk na lahev. Čím širší kód, tím víc se jeho kraje stáčejí do stran.",
    action: "Zadat etikety na lahev", service: "samolepky-a-folie", anchor: "serie",
  },
  plakat: {
    title: "Plakát", size: 50, alt: "Detail plakátu s QR kódem a svislým přehybem",
    tip: "Zkuste výtisk z místa, kde se lidé mohou zastavit. U výlohy počítejte i s odrazem skla.",
    action: "Vybrat formát plakátu", service: "plakaty", anchor: "formaty",
  },
};
type Product = keyof typeof examples;
function mm(value: number) { return value.toFixed(2).replace(".", ",") + " mm"; }

export function QrProof() {
  const id = useId();
  const [product, setProduct] = useState<Product>("vizitka");
  const [side, setSide] = useState(examples.vizitka.size);
  const [obstacle, setObstacle] = useState(false);
  const { title, alt, tip, action, service, anchor } = examples[product];
  const { unit, margin } = qrDimensions(side);
  const fold = product === "plakat";

  return (
    <figure className={s.study} data-pilot-enter data-inquiry-clearance="">
      <fieldset className={shared.choice}>
        <legend>Kam kód přijde?</legend>
        {(Object.keys(examples) as Product[]).map(key =>
          <label key={key}>
            <input type="radio" name={id + "-product"} value={key} checked={product === key}
              onChange={() => { setProduct(key); setSide(examples[key].size); setObstacle(false); }} />
            <span>{examples[key].title}</span>
          </label>)}
      </fieldset>
      <fieldset className={shared.choice}>
        <legend>Strana včetně okraje</legend>
        {qrSizes[product].map(value =>
          <label key={value}>
            <input type="radio" name={id + "-size"} value={value} checked={side === value} onChange={() => setSide(value)} />
            <span>{value} mm</span>
          </label>)}
      </fieldset>
      <div className={s.image}>
        <Image src={`/pruvodce/qr-${product}.webp`} width={980} height={980} sizes="(max-width: 760px) 94vw, 490px"
          alt={`${alt}, strana ${side} mm`} />
        <svg viewBox="0 0 1000 1000" shapeRendering="crispEdges" aria-hidden="true">
          <path fill="#221d28" d={qrPath(product, side, obstacle)} />
        </svg>
        {obstacle && <span className={fold ? s.fold : product === "etiketa" ? s.shine : s.glare} />}
      </div>
      <figcaption className={s.caption}>
        <label className={s.switch}>
          <input type="checkbox" checked={obstacle} onChange={event => setObstacle(event.target.checked)} />
          {fold ? "Posunout přes přehyb" : "Ukázat odlesk"}
        </label>
        <div role="status" aria-atomic="true">
          <strong>{title} · {side} mm</strong>
          <div>Jeden modul má {mm(unit)}. Volný okraj na každé straně měří {mm(margin)}.</div>
          <p>{!obstacle ? tip : fold
            ? "Přehyb prochází středem kódu. Posuňte celý čtverec i s ochranným okrajem na jednu stranu přehybu."
            : "Odlesk překrývá část kódu. Otočte vzorek proti světlu a zkuste, jestli pomůže matný povrch."}</p>
        </div>
        <Link prefetch={false} className="arrow-link" href={`/tisk/${service}?qr=${side}#${anchor}`}><LinkLabel>{action}</LinkLabel></Link>
      </figcaption>
      <div className={s.print}>
        <p>Skutečnou velikost ověřte na výtisku. Všechny ukázky vedou na www.visibly.cz.</p>
        <a download className="arrow-link" href="/pruvodce/zkouska-qr-kodu.pdf"><LinkLabel arrow="↓">Stáhnout zkušební arch 1 ∶ 1 (PDF)</LinkLabel></a>
      </div>
    </figure>
  );
}
