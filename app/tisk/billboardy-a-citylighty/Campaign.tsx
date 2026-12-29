import { memo } from "react";
import s from "./Outdoor.module.css";

/** Dvě sazby téže kampaně. Text zůstává vektorový i při změně vzdálenosti. */
type CampaignProps = { vertical?: boolean; long?: boolean; oblique?: boolean; crop?: boolean };
export const Campaign = memo(function Campaign({ vertical, long, oblique, crop }: CampaignProps) {
  return (
    <svg viewBox={vertical ? "0 0 592.5 875" : "0 0 1020 480"} className={s.campaign}
      preserveAspectRatio={crop ? "xMidYMid slice" : "none"} aria-hidden="true" focusable="false" fill="#111">
      <rect width="100%" height="100%" fill="#fedb01" />
      {vertical ? (
        <>
          <image href="/images/billboardy/ptak.webp" x="48" y="338" width="692" height="692" />
          <image href="/visibly-logo.svg" x="420" y="48" width="124" height="124" />
          <text fontSize="111" letterSpacing="-6" fontWeight="900">
            <tspan x="38" y="260">Tiskneme</tspan>
            <tspan x="38" dy="96">nahlas.</tspan>
          </text>
        </>
      ) : (
        <>
          <image href="/images/billboardy/ptak.webp" x="519" y={oblique ? 40 : -2} width="627" height="627" />
          <g transform={oblique ? "matrix(.95 -.057 0 .817 0 101)" : undefined}>
            <image href="/visibly-logo.svg" x="51" y="343" width="99" height="99" />
            {long ? (
              <text fontSize="49" letterSpacing="-1.7" fontWeight="700">
                <tspan x="47" y="110">Tiskneme billboardy,</tspan>
                <tspan x="47" dy="53">plakáty i citylighty</tspan>
                <tspan x="47" dy="53">pro vaši další kampaň.</tspan>
                <tspan x="47" dy="53">Stavte se v Opavě.</tspan>
              </text>
            ) : (
              <text fontSize="111" letterSpacing="-6" fontWeight="900">
                <tspan x="44" y="151">Tiskneme</tspan>
                <tspan x="44" dy="98">nahlas.</tspan>
              </text>
            )}
          </g>
        </>
      )}
    </svg>
  );
});
