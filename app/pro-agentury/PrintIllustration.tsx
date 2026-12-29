import s from "./PrintIllustration.module.css";

// Jedno plátno 600 × 200 zastupuje třímetrovou plachtu. Obě sazby používáme
// na archu s ořezkami, při průchodu tiskárnou i na hotových kusech.
function Jazz({ blue = false }: { blue?: boolean }) {
  const bg = blue ? "#224de1" : "#ff5524";
  const ink = "#161615";
  const cream = "#fff4d8";
  return (
    <g fill={ink}>
      <path d="M0 0H600V200H0Z" fill={bg} />
      <path d="M51 23H78V108Q78 139 45 139Q14 139 14 111V92H40V110Q40 117 45 117Q51 117 51 108Z
        M81 137L102 23H139L160 137H132L129 117H110L107 137ZM113 96H126L119 48Z
        M164 23H233V45L193 114H233V137H161V114L202 46H164Z
        M241 23H310V45L270 114H310V137H238V114L279 46H241Z" fillRule="evenodd" />
      <text x="15" y="178" fontSize="36" fontWeight="900" letterSpacing="-1">{blue ? "OSTRAVA" : "OPAVA"}</text>
      <g transform={blue ? "translate(0 200) scale(1 -1)" : undefined}>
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

function Sheet({ blue = false }: { blue?: boolean }) {
  const eyes = [11,107,204,300,396,493,589];
  return (
    <g className={blue ? s.blue : s.orange}>
      <g className={s.paper}>
        <path className={s.trim} d="M-39-29H639V242H-39Z" fill="#fffefa" />
        <use href={blue ? "#agency-ostrava" : "#agency-opava"} />
        <g className={s.trim}>
          <path d="M-28 0h22M0-22v16M606 0h22M600-22v16M-28 200h22M0 206v22M606 200h22M600 206v22" stroke="#262622" fill="none" strokeWidth="1.25" />
          <text x="8" y="226" fontSize="14" fontWeight="700" fill="#262622">{blue ? "02    jazz-ostrava.pdf" : "01    jazz-opava.pdf"}</text>
          {["#00adc9","#ee2078","#fad936","#111","#777","#b5b5b5","#d4d4d4"].map((fill,i) =>
            <rect key={fill} x={484 + 16 * i} y="213" width="16" height="13" fill={fill} />)}
        </g>
        <g className={s.seam}>
          <rect x="3" y="3" width="594" height="194" fill="none" stroke="#12120f" strokeWidth="6" opacity=".14" />
          <rect x="19" y="19" width="562" height="162" fill="none" stroke="white" opacity=".47" />
          <rect x="20" y="20" width="560" height="160" fill="none" stroke="#181714" opacity=".35" />
          <path fill="url(#agency-vinyl)" d="M0 0H600V200H0Z" />
          {[11,189].flatMap(y => eyes.map(x => <use key={x+"-"+y} href="#agency-eye" x={x} y={y} />))}
          <use href="#agency-eye" x="11" y="100" />
          <use href="#agency-eye" x="589" y="100" />
        </g>
      </g>
    </g>
  );
}

function Press() {
  return (
    <g className={s.press}>
      <rect x="86" y="88" width="728" height="347" rx="8" fill="#201f1e" />
      <rect x="92" y="97" width="716" height="333" fill="#373635" />
      <path fill="#fdfcf8" d="M126 120H774V530H126Z" />
      <g className={s.output}><use href="#agency-opava" x="150" y="306" /></g>
      <path d="M126 129H774V519H126Z" fill="url(#agency-papershade)" />
      <rect x="73" y="214" width="754" height="11" fill="url(#agency-steel)" />
      <rect x="73" y="253" width="754" height="6" fill="#191919" />
      <rect x="73" y="258" width="754" height="3" fill="#777" />
      <g className={s.head}>
        <rect x="118" y="191" width="122" height="129" rx="7" fill="#131313" opacity=".26" />
        <rect x="119" y="179" width="120" height="128" rx="9" fill="#202020" />
        <rect x="124" y="176" width="110" height="124" rx="6" fill="url(#agency-metal)" />
        {["#14b8cf","#fd3269","#ffcf31","#1d1b19"].map((fill,i) =>
          <rect key={fill} x={141+20*i} y="274" width="16" height="8" fill={fill} />)}
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${146+i*8} 195v51`} stroke="#181818" strokeWidth="4" />)}
      </g>
      <rect x="49" y="74" width="802" height="101" rx="7" fill="url(#agency-metal)" />
      <path d="M57 83H843M57 166H843" stroke="white" opacity=".27" />
      <path d="M59 93H840V140H59Z" fill="#242525" />
      <rect x="49" y="87" width="66" height="350" rx="6" fill="url(#agency-column)" />
      <rect x="785" y="87" width="66" height="350" rx="6" fill="url(#agency-column)" />
      <path d="M65 138H99V362H65ZM801 138H835V362H801Z" fill="#242423" />
      <circle cx="818" cy="116" r="6" fill="#b0ef88" />
      <rect x="97" y="145" width="706" height="28" rx="5" fill="url(#agency-steel)" />
      {Array.from({ length: 13 }, (_, i) => <rect key={i} x={144+49*i} y="140" width="24" height="38" rx="4" fill="url(#agency-metal)" />)}
    </g>
  );
}

function Parcel({ blue = false }: { blue?: boolean }) {
  return (
    <g className={blue ? s.tubeTwo : s.tubeOne}>
      <rect x="-2" y="3" width="696" height="161" rx="8" fill="#614623" />
      <rect width="692" height="164" fill="url(#agency-kraft)" />
      {[0,1,2,3,4].map(i => <path key={i} d={`M${67+i*138} 0l-61 164`} stroke="#785535" strokeWidth="1.5" opacity=".45" />)}
      {[0, 673].map(x => <g key={x}>
        <rect x={x} width="19" height="164" rx="6" fill="url(#agency-lid)" />
        <path d={`M${x+4} 0v164m10-164v164`} stroke="#080706" opacity=".35" />
      </g>)}
      <rect x="231" y="21" width="232" height="125" rx="3" fill="url(#agency-label)" />
      <g fill="#191817">
        <text x="248" y="53" fontSize="16" fontWeight="700">ZÁSILKA   {blue ? "02 / 02" : "01 / 02"}</text>
        <text x="247" y="96" fontSize="39" fontWeight="900" letterSpacing="-1.7">{blue ? "OSTRAVA" : "OPAVA"}</text>
        <text x="248" y="122" fontSize="18" fontWeight="700">{blue ? "4 ks" : "2 ks"}</text>
        {Array.from({ length: 29 }, (_, i) =>
          <path key={i} d={`M${330 + i*4} 109v16`} stroke="#272522" strokeWidth={[2,1,3,1,2.7][i%5]} />)}
      </g>
    </g>
  );
}

export function PrintIllustration() {
  return (
    <svg className={s.table} viewBox="0 0 900 640" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="agency-metal" x2="0" y2="1">
          <stop stopColor="#747471" /><stop offset=".09" stopColor="#494949" /><stop offset=".6" stopColor="#343433" /><stop offset="1" stopColor="#171716" />
        </linearGradient>
        <linearGradient id="agency-column">
          <stop stopColor="#242423" /><stop offset=".26" stopColor="#565655" /><stop offset=".97" stopColor="#343433" /><stop offset="1" stopColor="#222" />
        </linearGradient>
        <linearGradient id="agency-steel" x2="0" y2="1">
          <stop stopColor="#8e8d8a" /><stop offset=".35" stopColor="#fff" /><stop offset=".55" stopColor="#c5c4bf" /><stop offset="1" stopColor="#605f5c" />
        </linearGradient>
        <linearGradient id="agency-kraft" x2="0" y2="1">
          <stop stopColor="#866242" /><stop offset=".08" stopColor="#ae8056" /><stop offset=".24" stopColor="#dbad77" />
          <stop offset=".48" stopColor="#c69a68" /><stop offset=".83" stopColor="#967046" /><stop offset="1" stopColor="#584127" />
        </linearGradient>
        <linearGradient id="agency-lid" x2="0" y2="1">
          <stop stopColor="#1c1c19" /><stop offset=".2" stopColor="#5a5955" /><stop offset=".5" stopColor="#292927" /><stop offset=".91" stopColor="#141311" /><stop offset="1" stopColor="#33322e" />
        </linearGradient>
        <linearGradient id="agency-label" x2="0" y2="1">
          <stop stopColor="#eeebe4" /><stop offset=".21" stopColor="#fffdf7" /><stop offset="1" stopColor="#bdbab1" />
        </linearGradient>
        <linearGradient id="agency-papershade" x2="0" y2="1">
          <stop stopColor="#222" stopOpacity=".4"/><stop offset=".29" stopColor="#222" stopOpacity=".12"/>
          <stop offset=".45" stopColor="#fff" stopOpacity=".03"/><stop offset=".83" stopColor="#111" stopOpacity=".03"/><stop offset="1" stopColor="#111" stopOpacity=".19"/>
        </linearGradient>
        <linearGradient id="agency-vinyl" x2="0.9" y2=".35">
          <stop stopColor="#fff" stopOpacity=".1"/><stop offset=".33" stopColor="#fff" stopOpacity="0"/><stop offset=".48" stopColor="#fff" stopOpacity=".22"/><stop offset=".78" stopColor="#fff" stopOpacity="0"/>
        </linearGradient>
        <clipPath id="agency-trim"><rect width="600" height="200" /></clipPath>
        <g id="agency-opava" clipPath="url(#agency-trim)"><Jazz /></g>
        <g id="agency-ostrava" clipPath="url(#agency-trim)"><Jazz blue /></g>
        <g id="agency-eye">
          <circle r="8" fill="#3b3631" /><circle r="7.5" fill="url(#agency-steel)" />
          <circle r="4.7" fill="#493e34"/><circle r="4" cy="1" fill="#eeeae1" />
        </g>
      </defs>
      <Sheet blue />
      <Sheet />
      <Press />
      <Parcel />
      <Parcel blue />
    </svg>
  );
}
