"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import gallery from "@/app/realizace/[slug]/project.module.css";
import article from "./Article.module.css";
import shared from "./Studies.module.css";
import s from "./SignPrint.module.css";

function SignSample({ foil, later }: { foil: boolean; later: boolean }) {
  const box = useRef<HTMLDialogElement>(null);
  const [detail, setDetail] = useState<boolean | null>(null);
  const film = foil || later;
  const hours = later ? "9–19" : "9–17";
  const alt = "Cedule kvítí na omítce s otevírací dobou od pondělí do pátku " + hours + " h";
  const macro = film ? "Odchlípený roh tenké žluté fólie na vzorku bílé desky" : "Žlutý potisk až k hraně Dibondu s tmavým jádrem";

  function picture(macroView: boolean, large = false) {
    if (macroView) return <Image src={film ? "/pruvodce/cedule-folie.webp" : "/pruvodce/cedule-uv.webp"}
      alt={macro} unoptimized={large} className={large ? s.enlarged : undefined} width={1100} height={1100} sizes="(max-width: 760px) 90vw, 540px" />;
    return (
      <span className={s.panel}>
        <Image src="/pruvodce/cedule-kviti.webp" width={1536} height={1024} alt={alt} unoptimized={large}
          sizes="(max-width: 760px) 96vw, 800px" />
        <span className={s.hours} aria-hidden="true">PO–PÁ  {hours}</span>
      </span>
    );
  }

  return (
    <>
      <div className={s.photos}>
        {[false, true].map(macroView =>
          <button key={String(macroView)} type="button" aria-haspopup="dialog"
            aria-label={macroView ? "Zvětšit detail hrany" : "Zvětšit ceduli"}
            onClick={() => { setDetail(macroView); box.current?.showModal(); }}>
            {picture(macroView)}
            <span className={article.zoom} aria-hidden="true" />
          </button>)}
      </div>
      <dialog ref={box} className={gallery.lightbox} aria-label={detail ? macro : alt} onClose={() => setDetail(null)}
        onClick={event => { if (event.target === event.currentTarget) box.current?.close(); }}>
        <button type="button" className={gallery.close} aria-label="Zavřít náhled" onClick={() => box.current?.close()}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M4 20 20 4M4 4l16 16" />
          </svg>
        </button>
        {detail !== null && picture(detail, true)}
      </dialog>
      <div className={s.note}>Ilustrační pohled na ceduli a detail vzorku. {film
        ? "Na rohu je vidět, jak se fólie odděluje od desky."
        : "Barva leží přímo na povrchu desky."}</div>
    </>
  );
}

export function SignPrint() {
  const id = useId();
  const [foil, setFoil] = useState(false);
  const [later, setLater] = useState(false);

  return (
    <figure className={s.study} data-pilot-enter data-inquiry-clearance="">
      <fieldset className={shared.choice}>
        <legend>Provedení cedule</legend>
        {([[false, "Přímý UV tisk"], [true, "Polep fólií"]] as const).map(([isFoil, label]) =>
          <label key={label}>
            <input type="radio" name={id + "-print"} checked={foil === isFoil} onChange={() => setFoil(isFoil)} />
            <span>{label}</span>
          </label>)}
      </fieldset>
      <SignSample foil={foil} later={later} />
      <fieldset className={shared.choice}>
        <legend>Otevírací doba</legend>
        {([[false, "9–17 h"], [true, "9–19 h"]] as const).map(([isLater, label]) =>
          <label key={label}>
            <input type="radio" name={id + "-time"} checked={later === isLater} onChange={() => setLater(isLater)} />
            <span>{label}</span>
          </label>)}
      </fieldset>
      <figcaption>
        <div role="status" aria-atomic="true">
          {foil ? later ? <>
            <strong>Vyměnit jen spodní pruh</strong>
            Horní díl s názvem může zůstat na místě. Nejdřív vyzkoušíme, jak se stará fólie sundává a zda na očištěné desce nová drží.
          </> : <>
            <strong>Dva samostatné díly fólie</strong>
            Název květinářství je na jednom dílu, hodiny na druhém. Při další změně hodin zůstane název na svém místě.
          </> : later ? <>
            <strong>Překrýt původní hodiny</strong>
            Číslice vytištěné přímo na desce nejdou sloupnout. Před přelepením ověříme, jestli krycí fólie na potisku drží a starý čas neprosvítá.
          </> : <>
            <strong>Barva přímo na desce</strong>
            Název i hodiny jsou vytištěné na Dibondu. Pokud se otevírací doba často mění, můžete už při výrobě nechat dole volné místo na fólii.
          </>}
        </div>
        <Link className="arrow-link" prefetch={false} href={`/reklama/reklamni-cedule?grafika=${foil ? "folie" : "uv"}#zadani`}>
          <LinkLabel>{foil ? "Zadat ceduli s polepem" : "Zadat ceduli s UV tiskem"}</LinkLabel>
        </Link>
      </figcaption>
    </figure>
  );
}
