import { useId } from "react";
import s from "./VectorStudy.module.css";

// Stejný znak jako v ukázce návrhu identity. První tah dělíme v polovině,
// aby byl v detailu vidět uzel se skutečnými řídicími body obou křivek.
const stroke = "M0 -7Q-17 -32.5 -14 -47.25Q-11 -62 12 -66Q-10 -52 0 -7Z";

export function VectorStudy() {
  const name = useId();
  return (
    <figure className={s.study} data-inquiry-clearance="" data-pilot-enter>
      <div className={s.pair}>
        <div>
          <div className={s.frame} aria-hidden="true"><div className={s.raster} /></div>
          Rastr · 48 × 48 px
        </div>
        <div>
          <svg className={s.frame} viewBox="-90 -90 180 180" aria-hidden="true">
            <g className={s.mark} fill="currentColor">
              {Array.from({ length: 8 }, (_, i) => <path key={i} d={stroke} transform={`rotate(${i * 45})`} />)}
              <g className={s.selection} fill="none">
                <path d={stroke} strokeWidth="2" />
                <path d="M-17 -32.5L-11 -62" />
                <path d="M-17 -32.5h0M-11 -62h0" strokeLinecap="round" strokeWidth="6" />
                <path d="M0 -7h0M-14 -47.25h0M12 -66h0" strokeLinecap="square" strokeWidth="8" />
                <path d="M0 -7h0M-14 -47.25h0M12 -66h0" strokeLinecap="square" strokeWidth="4" stroke="white" />
              </g>
            </g>
          </svg>
          Vektor · křivky
        </div>
      </div>
      <div className={s.zoom} role="radiogroup" aria-label="Přiblížení obou ukázek">
        <span>Přiblížení</span>
        {[1, 3, 5].map(zoom => (
          <label key={zoom}>
            <input className="sr-only" type="radio" name={name} value={zoom} defaultChecked={zoom === 1} />
            <span>{zoom}×</span>
          </label>
        ))}
      </div>
      <figcaption>
        Vlevo zvětšíte i jednotlivé pixely. Vpravo ukazuje modrá křivka dráhu nože plotru.
      </figcaption>
    </figure>
  );
}
