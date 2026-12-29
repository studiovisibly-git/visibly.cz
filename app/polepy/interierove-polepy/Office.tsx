import Image from "next/image";
import type { InteriorWrap } from "@/lib/interior-wrap";
import s from "./Office.module.css";

const photo = "/images/interierove-polepy/kancelar.webp";

/** Ruční sazba na konkrétní stěnu. Barva nechává pod nápisem prosvítat stíny větví. */
function Lettering() {
  return (
    <svg viewBox="0 0 1774 887" className={s.ink} fill="#103be6" aria-hidden="true">
      <g className={s.wall} transform="translate(24 22) scale(.93)">
        <g fillRule="evenodd">
          <path d="M239 501 329 258H402L492 501H427L412 456H316L301 501ZM334 405H395L365 315Z" />
          <path d="M505 501V249H563V348Q581 317 623 317C666 317 687 348 687 392V501H629V406C629 380 617 369 598 369S563 384 563 410V501Z" />
          <path d="M795 316a95 95 0 1 1 0 190 95 95 0 0 1 0-190ZM795 368a38 43 0 1 0 0 86 38 43 0 1 0 0-86Z" />
          <path d="M905 322H963V494Q963 572 889 572H853V521H873Q905 521 905 493Z" />
        </g>
        <g fill="#ff461e" transform="translate(934 258)">
          {[0, 30, 60, 90, 120, 150].map(angle =>
            <rect key={angle} x="-10" y="-54" width="20" height="108" rx="10" transform={`rotate(${angle})`} />)}
        </g>
      </g>
      <g className={s.door} textAnchor="middle" fontWeight="700">
        <text x="1130" y="395" fontSize="134" letterSpacing="-6">01</text>
        <text x="1134" y="438" fontSize="30" letterSpacing="-.7">Zasedačka</text>
      </g>
    </svg>
  );
}

export function Office({ priority = false, focus, film = "motiv" }: {
  priority?: boolean;
  focus?: InteriorWrap["surface"];
  film?: InteriorWrap["film"];
}) {
  return (
    <div className={s.scene} data-surface={focus} aria-hidden="true">
      <Image src={photo} alt="" fill unoptimized priority={priority} draggable={false} />
      <div className={s.layer}>
        <Lettering />
        <div className={s.window} data-film={film}>
          <div className={s.frost} />
        </div>
      </div>
    </div>
  );
}
