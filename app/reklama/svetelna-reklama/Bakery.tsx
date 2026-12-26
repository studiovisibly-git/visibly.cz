import s from "./LightShow.module.css";

/** Jediný pevný záběr pro všechna provedení. Rozměry jsou v souřadnicích podkladu. */
function Materials() {
  return (
    <defs>
      <linearGradient id="luna-metal" x2=".22" y2="1">
        <stop stopColor="#51433b"/><stop offset=".18" stopColor="#171311"/>
        <stop offset=".57" stopColor="#372e28"/><stop offset="1" stopColor="#0d0a08"/>
      </linearGradient>
      <linearGradient id="luna-opal" x2=".2" y2="1">
        <stop stopColor="#fffaf0"/><stop offset="1" stopColor="#e9dcc8"/>
      </linearGradient>
      <linearGradient id="luna-street" x2="0" y2="1">
        <stop stopColor="#060d21" stopOpacity=".93"/><stop offset=".325" stopColor="#0e1221" stopOpacity=".82"/>
        <stop offset=".335" stopColor="#010418" stopOpacity=".66"/><stop offset=".55" stopColor="#0b0611" stopOpacity=".07"/>
        <stop offset=".8" stopColor="#100910" stopOpacity=".22"/><stop offset="1" stopColor="#090c1d" stopOpacity=".8"/>
      </linearGradient>
      <linearGradient id="luna-sides">
        <stop stopColor="#060c1e" stopOpacity=".76"/><stop offset=".27" stopColor="#06091b" stopOpacity="0"/>
        <stop offset=".73" stopColor="#06091b" stopOpacity="0"/><stop offset="1" stopColor="#060c1e" stopOpacity=".78"/>
      </linearGradient>
      <radialGradient id="luna-bulb">
        <stop stopColor="#ffffed"/><stop offset=".18" stopColor="#ffde88" stopOpacity=".68"/>
        <stop offset=".46" stopColor="#ffba52" stopOpacity=".24"/><stop offset="1" stopColor="#ff8035" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id="luna-spill">
        <stop stopColor="#ffcf83" stopOpacity=".35"/><stop offset="1" stopColor="#ef942b" stopOpacity="0"/>
      </radialGradient>
      {[4, 13, 35].map(size =>
        <filter id={`luna-soft-${size}`} key={size} x="-40%" width="180%" y="-180%" height="460%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={size} />
        </filter>
      )}
      <g id="luna-moon">
        <path d="M92 1A68 68 0 1 0 135 89A58 58 0 0 1 92 1Z" />
        <path d="M113 12Q115 37 139 39Q115 41 113 66Q111 41 87 39Q111 37 113 12Z" />
      </g>
      <g id="luna-name" fillRule="evenodd">
        <path d="M190 10H212V104H275V125H190Z" />
        <path d="M314 10H336V78C336 116 393 116 393 78V10H415V78C415 145 314 145 314 78Z" />
        <path d="M470 125V10H490L553 88V10H575V125H555L492 47V125Z" />
        <path d="M617 125L665 10H690L738 125H714L704 99H651L641 125ZM659 79H696L677.5 34Z" />
      </g>
      <g id="luna-word"><use href="#luna-moon"/><use href="#luna-name"/></g>
      <rect id="luna-panel" x="-60" y="-35" width="858" height="205" rx="4" />
    </defs>
  );
}

function Evening() {
  return (
    <g className={s.evening}>
      <rect width="1774" height="887" fill="url(#luna-street)" />
      <rect width="1774" height="887" fill="url(#luna-sides)" />
      <path d="M0 276H1774V308H0ZM0 810H1774V819H0Z" fill="#060710" opacity=".8" />
      <g style={{ mixBlendMode: "screen" }}>
        {[721, 868, 1052].map(x => <circle key={x} cx={x} cy="447" r="127" fill="url(#luna-bulb)" />)}
        {[461, 637, 817, 1019].map(x => <ellipse key={x} cx={x} cy="448" rx="107" ry="80" fill="url(#luna-spill)" />)}
        <ellipse cx="903" cy="851" rx="639" ry="158" fill="url(#luna-spill)" />
        <ellipse cx="908" cy="695" rx="589" ry="171" fill="url(#luna-spill)" />
      </g>
    </g>
  );
}

function Letters({ halo }: { halo: boolean }) {
  return (
    <g className={halo ? s.back : s.front}>
      <use href="#luna-word" x="16" y="23" fill="#1e130a" opacity=".67" filter="url(#luna-soft-4)" />
      <use href="#luna-word" y="8" fill="#170e0a" opacity=".82" filter="url(#luna-soft-13)" />
      <g className={s.power}>
        <use href="#luna-word" fill="#ffb355" filter="url(#luna-soft-35)" stroke="#ffb355" strokeWidth={halo ? 31 : 9} />
        <use href="#luna-word" fill="#ffd38d" filter="url(#luna-soft-13)" stroke="#ffcd84" strokeWidth={halo ? 20 : 6} />
        {halo && <use href="#luna-word" fill="#fff2cd" filter="url(#luna-soft-4)" stroke="#ffefc0" strokeWidth="9" />}
      </g>
      <use href="#luna-word" y="6" x="2" fill="#17120f" stroke="#18110d" strokeWidth="3" />
      <use href="#luna-word" fill={halo ? "url(#luna-metal)" : "url(#luna-opal)"} stroke="#78573a" strokeWidth="1.7" />
      {!halo && <g className={s.power}>
        <use href="#luna-word" fill="#fff" strokeWidth="5" stroke="#ffe2aa" filter="url(#luna-soft-4)" />
        <use href="#luna-word" fill="#fffcec" />
      </g>}
    </g>
  );
}

function Panel() {
  return (
    <g className={s.panel}>
      <use href="#luna-panel" x="16" y="25" fill="#1a1008" opacity=".65" filter="url(#luna-soft-4)" />
      <use href="#luna-panel" y="15" fill="#1a1008" opacity=".6" filter="url(#luna-soft-13)" />
      <use className={s.power} href="#luna-panel" fill="#ffe2ad" filter="url(#luna-soft-35)" />
      <use href="#luna-panel" y="9" fill="#120f0c" stroke="#161411" strokeWidth="14" />
      <use href="#luna-panel" fill="url(#luna-opal)" stroke="url(#luna-metal)" strokeWidth="12" />
      <use className={s.power} href="#luna-panel" fill="#fffbe4" stroke="#ffe5ab" strokeWidth="3" />
      <use href="#luna-moon" fill="#bd5e16" /><use href="#luna-name" fill="#171719" />
    </g>
  );
}

export function Bakery() {
  return (
    <div className={s.stage} aria-hidden="true">
      <img src="/images/svetlo/kavarna.webp" alt="" width="1774" height="887" loading="lazy" />
      <svg viewBox="0 0 1774 887">
        <Materials />
        <Evening />
        <g transform="translate(518 75)">
          <Letters halo={false} />
          <Letters halo />
          <Panel />
        </g>
      </svg>
    </div>
  );
}
