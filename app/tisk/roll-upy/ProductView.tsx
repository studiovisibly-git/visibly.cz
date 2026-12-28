import Image from "next/image";
import type { CSSProperties } from "react";
import s from "./ProductView.module.css";

// V obraze 1254 × 1254 je mezi horní lištou a ústím kazety 990 px.
// Různé ořezy téže kampaně mají stejnou výšku a dvě pevné osy kót.
export function ProductView({ width, twoSided, back }: { width: number; twoSided: boolean; back: boolean }) {
  const shot = width >= 150 ? "stojan-150" : width >= 120 ? "stojan-120" : "stojan";
  const pixels = width >= 150 ? 799 : width >= 120 ? 663 : 463;
  const wide = width >= 120;
  const panel = wide ? shot : "oboustranny";
  const print = width * 990 / 200;
  const calibration = {
    "--print": (100 * print / 1254) + "%",
    "--studio": (100 * print / pixels) + "%",
    "--zoom": (100 * 1254 / pixels) + "%",
    "--arrow": width >= 150 ? "72.36%" : "68%",
  } as CSSProperties;
  const description = twoSided ? (back ? "Pohled zezadu, šipka doleva" : "Pohled zepředu, šipka doprava")
    : "Jednostranný stojan na výklopných nožkách";
  return (
    <div className={s.studio} style={calibration} role="img"
      aria-label={`Ukázka šířky ${width} cm a výšky 200 cm. ${description}.`}>
      {twoSided ? (
        <div className={s.camera} aria-hidden="true">
          <div className={s.rig} data-turned={back}>
            <div className={s.lining} />
            <div className={s.liningBack} />
            <div className={s.pole} />
            <div className={s.sheets} data-back={back}>
              <div className={s.face}>
                <Image unoptimized src={`/images/rollupy/${panel}.webp`} alt="" width={1100} height={1100} />
              </div>
              <div className={s.reverse}>
                <Image unoptimized loading="eager" src={`/images/rollupy/${wide ? shot : "rub"}.webp`} alt="" width={1100} height={1100} />
                {wide && <Image className={s.arrow} unoptimized loading="eager" src={`/images/rollupy/${shot}.webp`} alt="" width={1100} height={1100} />}
              </div>
            </div>
            <div className={s.housing}>
              <div className={s.front} />
              <div className={s.rear} />
              <div className={s.left} />
              <div className={s.right} />
              <div className={s.slot} />
              <div className={s.shadow} />
            </div>
          </div>
        </div>
      ) : (
        <Image className={s.single} unoptimized src={`/images/rollupy/${shot}.webp`} width={1100} height={1100} alt="" />
      )}
      <span className={s.horizontal}>{width} cm</span>
      <span className={s.vertical}>200 cm</span>
    </div>
  );
}
