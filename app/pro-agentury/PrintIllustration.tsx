import Image from "next/image";
import s from "./PrintIllustration.module.css";

// Šířka role odpovídá kratší straně banneru (200 jednotek = 1 m).
function Jazz() {
  const ink = "#161615";
  const cream = "#fff4d8";
  return (
    <g fill={ink}>
      <path d="M0 0H600V200H0Z" fill="#ff491d" />
      <path d="M51 23H78V108Q78 139 45 139Q14 139 14 111V92H40V110Q40 117 45 117Q51 117 51 108Z
        M81 137L102 23H139L160 137H132L129 117H110L107 137ZM113 96H126L119 48Z
        M164 23H233V45L193 114H233V137H161V114L202 46H164Z
        M241 23H310V45L270 114H310V137H238V114L279 46H241Z" fillRule="evenodd" />
      <text x="15" y="178" fontSize="36" fontWeight="900" letterSpacing="-1">OPAVA</text>
      <g>
        <circle cx="486" cy="96" r="141" />
        {Array.from({ length: 16 }, (_, i) => <circle key={i} cx="486" cy="96" r={60 + i * 5} fill="none"
          stroke={cream} strokeWidth={i % 5 === 0 ? 1.4 : .6} opacity={i % 5 === 0 ? ".32" : ".17"} />)}
        <circle cx="486" cy="96" r="52" fill={cream} />
        <circle cx="486" cy="96" r="7" />
        {[0, 1, 2, 3].map(i => <path key={i} d={`M${223 + 18 * i} 206 Q${321 + 18 * i} ${126 + 10 * i} 368 ${145 + 10 * i} T620 ${57 + 15 * i}`}
          fill="none" stroke={cream} strokeWidth="6.8" />)}
      </g>
    </g>
  );
}

// Souřadnice v podkladu Epsonu. V místě návinu připadá na stejnou výšku
// v obraze delší úsek plachty. Délku počítáme po obvodu válce.
const roll = [303, 306, 313, 326, 740, 759, 775, 787, 794, 797];
function lengthAt(y: number) {
  if (y < 326) return 23 * Math.asin((y - 326) / 23);
  if (y > 740) return 414 + 57 * Math.asin((y - 740) / 57);
  return y - 326;
}

function Press() {
  return (
    <svg className={s.press} viewBox="0 0 1484 1060" focusable="false">
      <defs>
        <g id="agency-jazz" transform="rotate(-90)"><Jazz /></g>
        <linearGradient id="agency-glass">
          <stop stopColor="#0d111b" stopOpacity="0" />
          <stop offset=".18" stopColor="#0d111b" />
          <stop offset=".8" stopColor="#0d111b" />
          <stop offset="1" stopColor="#0d111b" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="agency-satin" x2="0" y2="1">
          <stop stopOpacity=".38" />
          <stop offset=".04" stopOpacity="0" />
          <stop offset=".08" stopColor="white" stopOpacity=".085" />
          <stop offset=".16" stopColor="white" stopOpacity=".025" />
          <stop offset=".80" stopColor="white" stopOpacity="0" />
          <stop offset=".86" stopColor="white" stopOpacity=".09" />
          <stop offset=".91" stopOpacity="0" />
          <stop offset="1" stopOpacity=".24" />
        </linearGradient>
        <clipPath id="agency-print">
          <path d="M418 303H1026Q1032 308 1033 326L1045 740Q1045 782 1039 797H405Q399 782 399 740L411 326Q412 308 418 303Z" />
        </clipPath>
      </defs>
      <rect x="302" y="231" width="172" height="62" fill="url(#agency-glass)" className={s.carriage} />
      <g clipPath="url(#agency-print)">
        {roll.slice(1).map((bottom, i) => {
          const top = roll[i];
          const from = lengthAt(top) / 3.2;
          const span = (lengthAt(bottom) - lengthAt(top)) / 3.2;
          // Přesah 6 jednotek udrží spoj i při šířce obrázku 280 px.
          const height = bottom - top + 6;
          return (
            <svg key={top} x="399" y={top} width="646" height={height} overflow="hidden"
              viewBox={`0 ${from} 200 ${span * height / (bottom - top)}`} preserveAspectRatio="none">
              <use href="#agency-jazz" className={s.feed} />
            </svg>
          );
        })}
      </g>
      <rect clipPath="url(#agency-print)" x="399" y="303" width="646" height="494" fill="url(#agency-satin)" />
    </svg>
  );
}

function Shot({ name }: { name: "natisky" | "epson" | "lem" | "zasilky" }) {
  return (
    <Image src={`/images/agentury/${name}.webp`} alt="" width={1484} height={1060}
      sizes="(max-width: 720px) 94vw, (max-width: 880px) 680px, (max-width: 1500px) 55vw, 880px" quality={87} />
  );
}

export function PrintIllustration() {
  return (
    <div className={s.sequence} aria-hidden="true">
      <div className={s.proof}><Shot name="natisky" /></div>
      <div className={s.print}><Shot name="epson" /><Press /></div>
      <div className={s.hem}><Shot name="lem" /></div>
      <div className={s.parcels}><Shot name="zasilky" /></div>
    </div>
  );
}
