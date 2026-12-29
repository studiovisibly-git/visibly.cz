import Image from "next/image";
import s from "./Shopfront.module.css";

// Obrys značky je společný fasádě, stojanu i nákresu ulice.
export function Branding() {
  return (
    <>
      <Image priority unoptimized src="/images/venkovni-reklama/keramika.webp" width={1254} height={1254} alt="" />
      <svg viewBox="0 0 1254 1254" aria-hidden="true" focusable="false">
        <defs>
          <path id="clay-vessel" d="M24 0H76Q76 18 50 22Q24 18 24 0M50 28Q94 29 100 59H0Q6 29 50 28M0 65H100Q96 100 50 100Q4 100 0 65" />
          <path id="clay-type" fillRule="evenodd" d="M0 0H17V36H56V0H73V90H56V51H17V90H0ZM98 0H115V75H155V90H98ZM178 0H195V90H178ZM180 -9L193 -28H212L192 -9ZM221 90V0H237L281 60V0H298V90H283L238 29V90ZM317 90L350 0H370L403 90H385L378 70H342L335 90ZM347 55H373L360 18Z" />
          <g id="clay-logo">
            <use href="#clay-vessel" />
            <use href="#clay-type" x="135" y="6" />
          </g>
          <linearGradient id="clay-board" x2=".95" y2="1">
            <stop stopColor="#b2492d"/><stop offset="1" stopColor="#852910"/>
          </linearGradient>
          <linearGradient id="clay-face" x2=".25" y2="1">
            <stop stopColor="#a24125"/><stop offset="1" stopColor="#762712"/>
          </linearGradient>
          <filter id="clay-shade" x="-35%" y="-35%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <g transform="translate(305 177) scale(1.23)">
          <g className={s.wall}>
            <use href="#clay-logo" fill="#43250f" opacity=".52" filter="url(#clay-shade)" x="11" y="15" />
            {[6, 4, 2].map(n => <use key={n} href="#clay-logo" x={n} y={n} fill="#481a0b" />)}
            <use href="#clay-logo" fill="url(#clay-face)" stroke="#d59065" strokeWidth=".55" />
          </g>
        </g>
        <g className={s.door} fill="#fff5df" textAnchor="middle" fontWeight="700">
          <use href="#clay-vessel" transform="translate(896 598) scale(.47)" />
          <text x="920" y="682" fontSize="18" letterSpacing="2">KERAMIKA</text>
          <path d="M859 701H981" stroke="#fff5df" strokeWidth="2" />
          <text x="920" y="736" fontSize="21">Po–Pá  9–18</text>
          <text x="920" y="764" fontSize="21">So  9–12</text>
        </g>
        <g className={s.board}>
          <path fill="#422719" opacity=".48" filter="url(#clay-shade)" d="M470 1156L622 1091L900 1101L1024 1148L680 1181Z" />
          <path fill="#471809" d="M509 806L703 823L771 1118L753 1117L745 1090L590 1076L596 1102L578 1100Z" />
          <path fill="#63230f" d="M704 828L716 824L681 1175L667 1179Z" />
          <path fill="url(#clay-board)" stroke="#ca714e" strokeWidth="2"
            d="M507 806L704 823L668 1179L649 1177L652 1143L484 1126L481 1159L463 1157Z" />
          <g transform="matrix(1 .091 -.113 1 505 808)" textAnchor="middle" fill="#ffefcf">
            <use href="#clay-vessel" transform="translate(74 37) scale(.57)" />
            <text x="102" y="157" fontSize="42" fontWeight="700" letterSpacing="-2">Kurzy</text>
            <text x="102" y="196" fontSize="36" fontWeight="700" letterSpacing="-1.5">keramiky</text>
            <path d="M58 254H146M114 222L146 254L114 286" fill="none" stroke="#ffefcf" strokeWidth="7" />
          </g>
        </g>
      </svg>
    </>
  );
}
