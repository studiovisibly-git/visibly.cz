import { Media } from "@/components/Media";
import { StickerCut } from "./StickerCut";
import { QrProof } from "./QrProof";
import { SignPrint } from "./SignPrint";
import { RollupProof } from "./RollupProof";
import { BannerReading } from "./BannerReading";
import { CanvaProof } from "./CanvaProof";
import { PosterResolution } from "./PosterResolution";
import { LabelMeasure } from "./LabelMeasure";
import { BleedStudy } from "./BleedStudy";
import { LaminateStudy } from "./LaminateStudy";
import { VectorStudy } from "./VectorStudy";
import { CopyBrief } from "./CopyBrief";
import s from "./Studies.module.css";

function CropStudy() {
  return (
    <figure className={s.study} data-inquiry-clearance="" data-pilot-enter>
      <fieldset className={s.choice}>
        <legend>Výřez fotografie</legend>
        <label><input type="radio" name="vyrez" value="full" defaultChecked /><span>Celý snímek</span></label>
        <label><input type="radio" name="vyrez" value="square" /><span>Čtverec</span></label>
      </fieldset>
      <div className={s.crop}>
        <Media media={{ label: "Letáky na trhy v Opavě a Ostravě", variant: "wide", src: "/images/letaky/hero.webp" }} parallax={false} sizes="(max-width: 760px) 90vw, 600px" />
      </div>
      <figcaption>Modelový snímek 4 000 × 3 000 px. Ztmavené části při tisku čtverce zmizí.</figcaption>
    </figure>
  );
}

function HemStudy() {
  return (
    <figure className={s.study} data-inquiry-clearance="" data-pilot-enter>
      <fieldset className={s.choice}>
        <legend>Stejná plocha tisku</legend>
        <label><input type="radio" name="lem" value="one" defaultChecked /><span>Jeden kus</span></label>
        <label><input type="radio" name="lem" value="two" /><span>Dva kusy</span></label>
      </fieldset>
      <div className={s.hem} aria-hidden="true">
        {["JAZZ", "OPAVA"].map((text, i) => <div key={text}>
          <svg viewBox="0 0 240 240" fill="currentColor">
            <text x="120" y="65" textAnchor="middle" fontSize={i ? 63 : 76} letterSpacing="-5">{text}</text>
            <g transform={i ? "translate(240 0) scale(-1 1)" : undefined}>
              <path d="M92 154V72h14q0 59 91 70v24q-91 11-91 70H92v-70H0v-12Z" />
              <path d="m205 149 35-25v-12l-35 29zm0 9 35 25v12l-35-29z" />
              <circle cx="47" cy="111" r="28" /><circle cx="47" cy="202" r="28" />
            </g>
          </svg>
        </div>)}
      </div>
      <figcaption>
        <span className={s.one}>Jeden kus široký 4 m a vysoký 2 m má po obvodu 12 m lemu.</span>
        <span className={s.two}>Dva čtverce o straně 2 m. Uprostřed přibudou dva lemy po 2 m, celkem tedy 16 m.</span>
      </figcaption>
    </figure>
  );
}

export const studies = {
  stickerCut: StickerCut, qrProof: QrProof,
  signPrint: SignPrint, rollupProof: RollupProof, bannerReading: BannerReading,
  canvaProof: CanvaProof, posterResolution: PosterResolution, labelMeasure: LabelMeasure,
  bleed: BleedStudy, laminate: LaminateStudy, vector: VectorStudy,
  crop: CropStudy, brief: CopyBrief, hem: HemStudy,
};
