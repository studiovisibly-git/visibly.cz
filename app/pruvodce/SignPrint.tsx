"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { LinkLabel } from "@/components/LinkLabel";
import shared from "./Studies.module.css";
import s from "./SignPrint.module.css";

function SignSample({ foil, later }: { foil: boolean; later: boolean }) {
  const id = useId();
  const url = (key: string) => `url(#${id}-${key})`;
  const film = foil || later;
  return (
    <svg className={s.scene} viewBox="0 0 760 376" role="img"
      aria-label={`Cedule kvítí na Dibondu, pondělí až pátek od 9 do ${later ? 19 : 17} hodin. ${film
        ? "Ve zvětšení je vidět odklopený konec fólie s otevírací dobou."
        : "Zvětšená hrana ukazuje barvu přímo na povrchu desky."}`}>
      <defs>
        <linearGradient id={id + "-metal"} x1="0" x2="1" y1=".1" y2=".6">
          <stop stopColor="#74767a" /><stop offset=".22" stopColor="#e4e6e9" />
          <stop offset=".4" stopColor="#fff" /><stop offset=".63" stopColor="#b5b8bc" />
          <stop offset=".8" stopColor="#e7e9ed" /><stop offset="1" stopColor="#818685" />
        </linearGradient>
        <linearGradient id={id + "-core"} x2=".95" y2=".15">
          <stop stopColor="#16161c" /><stop offset=".55" stopColor="#3e3d40" /><stop offset="1" stopColor="#212029" />
        </linearGradient>
        <linearGradient id={id + "-lift"} x2=".95" y2="0">
          <stop stopColor="#ffe99e" /><stop offset=".42" stopColor="#ffe697" />
          <stop offset=".55" stopColor="#dbc276" /><stop offset=".75" stopColor="#fff4cc" /><stop offset="1" stopColor="#ffd86e" />
        </linearGradient>
        <linearGradient id={id + "-sun"} x2="1" y2=".4">
          <stop stopColor="white" stopOpacity=".09" /><stop offset=".44" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="#23152b" stopOpacity=".12" />
        </linearGradient>
        <clipPath id={id + "-face"}><rect width="480" height="184" /></clipPath>
        <clipPath id={id + "-detail"}><circle r="116" /></clipPath>
        <g id={id + "-flower"}>
          {Array.from({ length: 12 }, (_, i) =>
            <ellipse key={i} cy="-64" rx="20" ry="45" transform={`rotate(${i * 30 + 8})`} />)}
          <circle r="30" fill="#ffda3a" /><circle r="13" fill="#271c3c" />
        </g>
        <g id={id + "-mount"}>
          <circle cy="2" r="8" fill="#1e1527" opacity=".6" />
          <circle r="7" fill={url("metal")} stroke="#fdfcf9" strokeWidth=".8" />
        </g>
      </defs>

      <g transform="translate(48 64) skewY(-2)">
        <rect width="480" height="267" y="6" fill="#2f2c2d" className={s.shadow} />
        <path d="M480 0l5 4v269H5l-5-5Z" fill={url("metal")} />
        <path d="M482 2l2 2v268H4l-3-3H482Z" fill="#383639" />
        <g clipPath={url("face")}>
          <rect width="480" height="184" fill="#271c3c" />
          <use href={`#${id}-flower`} transform="translate(407 62) scale(1.34)" fill="#ff5436" />
          <use href={`#${id}-flower`} transform="translate(296 174) scale(.78)" fill="#ffa9c8" />
          <text x="35" y="133" fontSize="113" letterSpacing="-5" fill="#fff2ca">kvítí</text>
        </g>
        <rect y="184" width="480" height="84" fill="#ffe89b" />
        <g className={s.hours} key={String(later)}>
          <rect y="184" width="480" height="84" fill="#ffe89b" />
          <text x="40" y="244" fontSize="49" letterSpacing="-1.5" fill="#271c3c">PO–PÁ</text>
          <text x="236" y="244" fontSize="49" fill="#271c3c">9–{later ? "19" : "17"}</text>
        </g>
        {film && <path d="M0 184.5H480" stroke="#ad8f53" strokeWidth="2" />}
        <rect width="480" height="268" fill={url("sun")} />
        {[16, 464].map(x => [16, 252].map(y => <use key={x + "-" + y} href={`#${id}-mount`} x={x} y={y} />))}
        <circle cx="414" cy="226" r="14" fill="none" stroke="#271c3c" strokeWidth="2" />
        <path d="M428 226L508 189" fill="none" stroke="#271c3c" strokeWidth="2" />
      </g>

      <g transform="translate(602 222)">
        <circle r="116" fill="#52463c" className={s.shadow} />
        <g clipPath={url("detail")}>
          <circle r="116" fill="#efebe4" />
          <g transform="rotate(13)">
            <rect x="-130" y="8" width="260" height="64" fill={url("metal")} />
            <rect x="-130" y="15" width="260" height="50" fill={url("core")} />
            <path d="M-145 8H145L193 -60H-97Z" fill={url("metal")} />
            {!foil && <>
              <path d="M-145 8H145L193 -60H-97Z" fill="#ffe89b" />
              <path d="M-145 5H145" stroke="#c89d50" strokeWidth="5" />
            </>}
            {film && <g className={s.lift} key={foil ? "film" : "patch"}>
              <path d="M-65 6Q60 5 140 -22L171 -64H-22Z" opacity=".24" fill="#251809" style={{ filter: "blur(5px)" }} />
              <path d="M-145 3H-48C8 3 39 -44 133 -44" stroke="#faf9ef" strokeWidth="10" fill="none" />
              <path d="M-145 1H-48C8 1 39 -46 133 -46L181 -114C87 -114 56 -67 0 -67H-97Z" fill={url("lift")} />
            </g>}
          </g>
        </g>
        <circle r="116" stroke="#fff" strokeWidth="6" fill="none" />
      </g>
    </svg>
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
      <div className={s.note}>Detail hrany Dibondu. Tloušťky vrstev jsou pro názornost zvětšené.</div>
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
            Název květinářství je na jednom dílu, hodiny na druhém. V detailu vidíte, jak spodní pruh přiléhá k desce.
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
