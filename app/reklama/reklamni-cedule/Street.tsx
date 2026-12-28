/** Modelová ulice. Vlastní vektorová kresba, aby písmo zůstalo ostré při všech přiblíženích. */
export function Street() {
  return (
    <svg viewBox="0 -200 1600 1220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="plaster" x2=".83" y2=".64">
          <stop stopColor="#d7baa0" /><stop offset=".6" stopColor="#f2dec1" /><stop offset="1" stopColor="#e9c9a5" />
        </linearGradient>
        <linearGradient id="shopPane" x2=".4" y2="1">
          <stop stopColor="#152c2c"/><stop offset=".53" stopColor="#314843"/><stop offset="1" stopColor="#5e6250"/>
        </linearGradient>
        <linearGradient id="greenSign" x2=".95" y2=".8">
          <stop stopColor="#084237"/><stop offset="1" stopColor="#002d28"/>
        </linearGradient>
        <linearGradient id="glint" x1="0" x2="1" y1=".5" y2=".75">
          <stop stopColor="#d4e5e3" stopOpacity=".4"/><stop offset="1" stopColor="white" stopOpacity=".03"/>
        </linearGradient>
        <linearGradient id="asphalt" x2="0" y2="1">
          <stop stopColor="#8b8178"/><stop offset=".6" stopColor="#afa498"/><stop offset="1" stopColor="#81766b"/>
        </linearGradient>
        <g id="upperWindow">
          <path fill="#8a6a55" opacity=".32" d="M-8 -8h108v149H-8z" />
          <path fill="#f3e5cc" d="M-5 -7H95v142H-5z"/>
          <path fill="#466062" d="M0 0h90v130H0z"/>
          <path fill="#799294" d="M0 0h90v21L0 90z"/>
          <path fill="#cbdbd5" opacity=".46" d="M0 68L90 3v28L0 97zm0 38l90-69v5l-90 73z"/>
          <path fill="#fff5df" d="M42 0h6v130h-6zM0 32h90v6H0zM-14 -14h118v8H-14zM-15 134h120v9H-15z"/>
          <path fill="#322617" opacity=".33" d="M-5 -6H95v15H6v121H0V0h-5zM-15 143h120l-9 10H-6z"/>
        </g>
        <g id="building">
          <path d="M0 -240h540v810H0z" fill="currentColor"/>
          <path d="M0 -60H540M0 272H540M0 294H540" stroke="#6b4d391f" strokeWidth="10"/>
          <path d="M0 -65H540M0 265H540M0 289H540" stroke="#fff4dd" strokeWidth="7"/>
          {[-180, 51].map(y => [58,224,390].map(x => <use key={x+y} href="#upperWindow" x={x} y={y}/>))}
          <path d="M0 314H540V570H0z" fill="#503c2f" opacity=".16"/>
          {[32, 205, 378].map(x =>
            <g key={x} transform={`translate(${x} 342)`}>
              <path d="M0 218V65a65 65 0 0 1 130 0v153Z" fill="#354a48" stroke="#fcf1d9" strokeWidth="9" />
              <path d="M5 153V64A60 60 0 0 1 125 64V22z" fill="#809393"/>
              <path d="M65 0v218M0 67h130" stroke="#f3ddbd" strokeWidth="5"/>
              <path d="M2 194h126v22H2z" fill="#172f30"/>
            </g>
          )}
        </g>
        <g id="flower">
          {Array.from({ length: 8 }, (_, i) =>
            <ellipse key={i} cy="-12" rx="6.8" ry="12" transform={`rotate(${i * 45})`} />)}
          <circle r="5.6" fill="#ffda84"/>
        </g>
        <g id="bouquet">
          <path d="M-1 0Q-28 -27 -23 -33Q-9 -29 -1 0Q-3 -38 3 -46Q10 -38 -1 0Q14 -30 24 -32Q27 -17 -1 0" fill="#507457"/>
          <path d="M0 0l-18 -38M0 0l11 -43M0 0l17 -29M0 0l-2 -31" stroke="#a3a962" strokeWidth="1.5" />
          <use href="#flower" transform="translate(-18 -38) scale(.34)" fill="#f58751"/>
          <use href="#flower" transform="translate(11 -43) scale(.4)" fill="#ffbc91"/>
          <use href="#flower" transform="translate(17 -29) scale(.3)" fill="#db643b"/>
          <use href="#flower" transform="translate(-3 -30) scale(.44)" fill="#fff4ce"/>
          <path fill="currentColor" d="M-12 -14H12L9 10H-9z"/><path d="M-12 -14h8l1 24h-6z" opacity=".17"/>
        </g>
        <g id="plant">
          <path d="M0 0Q-47 -27 -39 -57Q-14 -54 0 0Q-23 -65 -3 -88Q17 -64 0 0Q12 -63 36 -70Q45 -33 0 0" fill="#1e493b"/>
          <path d="M-2 0Q-32 -62 -22 -74Q-7 -74 -2 0Q3 -41 22 -47Q29 -26 -2 0Q-46 -7 -41 -37Q-24 -39 -2 0" fill="#7e8d4a"/>
          <path fill="#c56b42" d="M-23 -7H23L18 33H-18z"/><path d="M-23 -7H0L-1 33H-18z" fill="#913e2b"/>
          <path d="M-25 -9H25V-1H-25z" fill="#ee9562"/>
        </g>
        <g id="glass">
          <rect width="134" height="144" fill="url(#shopPane)"/>
          {[29,85].map((x,i) => <g key={x} transform={`translate(${x} ${i ? 42 : 27})`}>
            <path d="M0 -42V0" stroke="#182927" strokeWidth="2"/>
            <circle r="10" fill="#f8a848" opacity=".18"/><circle r="5" fill="#ffe4a0"/>
            <path d="M-12 0l7 -8H5L12 0z" fill="#ba824c"/>
          </g>)}
          <use href="#plant" transform="translate(90 104) scale(.83)"/>
          <path d="M2 114H132v30H2z" fill="#9c6644"/>
          <path d="M2 116H132" stroke="#e1af77" strokeWidth="3" />
          <use href="#bouquet" transform="translate(27 104)" color="#f4d396" />
          <use href="#bouquet" transform="translate(66 107) scale(.7)" color="#cd7558" />
          <use href="#bouquet" transform="translate(108 109) scale(.55)" color="#edc891" />
          <path fill="url(#glint)" d="M0 0H82L0 130zM99 0H133L42 144H9zM134 27v45L88 144H59Z"/>
          <path d="M0 0H134V144H0Z" fill="none" stroke="#123b32" strokeWidth="7"/>
          <path d="M5 143V5H132" stroke="#062923" strokeWidth="3" fill="none" />
        </g>
        <g id="crown">
          <path d="M-138 7Q-185 -59 -123 -83Q-101 -166 -35 -129Q26 -192 80 -105Q152 -127 153 -58Q214 -30 153 23Q153 76 74 68Q30 114 -7 66Q-61 97 -74 40Q-156 70 -138 7Z" fill="currentColor"/>
          <path d="M-121 -75Q-92 -136 -41 -109Q14 -185 80 -101Q153 -107 145 -51Q101 -73 81 -42Q32 -80 2 -45Q-68 -71 -77 -25Q-109 -60 -121 -75" fill="#d2c75b" opacity=".3"/>
          <path d="M-123 29Q-86 -18 -47 5Q-10 -25 32 22Q84 11 91 47L4 58Z" fill="#083936" opacity=".22"/>
        </g>
        <g id="tree">
          <ellipse cx="22" cy="5" rx="115" ry="13" fill="#453e32" opacity=".26" />
          <use href="#crown" y="-302" color="#596e42"/>
          <use href="#crown" transform="translate(-63 -248) scale(.65)" color="#809147"/>
          <use href="#crown" transform="translate(51 -252) scale(.7)" color="#435a37"/>
          <path d="M-13 0L-7 -162L-88 -277L-17 -208L-37 -335L-4 -232L16 -375L12 -224L100 -312L14 -202L8 -137L15 0Z" fill="#453e32"/>
          <path d="M4 -180L-23 -259L2 -220L7 -335L10 -211L66 -263L13 -193L8 -137L15 0H4Z" fill="#8c7050"/>
        </g>
        <g id="lamp">
          <path fill="#263d39" d="M-9 0l6 -324h6L9 0zM-16 0v-12h32V0z"/>
          <path d="M-30 -373H30L18 -317H-18Z" fill="#fae8c1" stroke="#263d39" strokeWidth="6"/>
          <path d="M-42 -373L0 -395L42 -373Z" fill="#263d39"/>
          <path stroke="#263d39" strokeWidth="4" d="M0 -402v85" />
        </g>
      </defs>

      <rect x="-20" y="-220" width="1650" height="1260" fill="#dbcab4" />
      <g data-wall="" transform="translate(800 395) scale(4.182) translate(-800 -348)">
        <use href="#building" x="-10" color="#d59979"/>
        <use href="#building" x="1070" color="#c6bc96"/>
        <path d="M0 565H1600V1020H0Z" fill="url(#asphalt)"/>
        <path fill="#ded3bd" d="M0 565H1600V632H0Z"/>
        <path d="M0 599H1600M0 632H1600" stroke="#b09b85" strokeWidth="3"/>
        <path d="M0 636H1600" stroke="#736355" strokeWidth="6"/>
        <path d="M0 763H1600" strokeDasharray="154 100" stroke="#f0ddba" strokeWidth="9"/>
        <path d="M0 903H1600V1020H0Z" fill="#d4c2aa"/>
        <path d="M530 -230H1070V566H530Z" fill="url(#plaster)"/>
        <path d="M530 270H1070M530 284H1070M530 301H1070M530 545H1070" stroke="#9e8467" strokeWidth="2"/>
        {[-180, 53].map(y => [590,755,920].map(x => <use key={x+y} href="#upperWindow" x={x} y={y}/>))}
        <path d="M524 264H1076V278H524Z" fill="#f9edda" />
        <path d="M524 278H1076L1040 299H530Z" fill="#68472d" opacity=".28" />
        <path d="M530 544H1070V566H530Z" fill="#ad9377" />
        <path d="M534 299H1066V543H534Z" fill="#efdbbf" />
        <path d="M587 376H1013V566H587Z" fill="#0c382f" />
        <path d="M581 373H1019V383H581Z" fill="#416556"/>
        <path d="M582 383H1018V392H582Z" fill="#022d28"/>
        <use href="#glass" x="603" y="398"/>
        <use href="#glass" x="863" y="398"/>
        <rect x="749" y="396" width="102" height="170" fill="#295648"/>
        <rect x="758" y="404" width="84" height="137" fill="url(#shopPane)" />
        <path d="M758 404H842V418L758 512Z" fill="url(#glint)" />
        <path d="M760 538L842 432V483L791 538Z" fill="url(#glint)" />
        <path d="M833 472v29" stroke="#dfae61" strokeWidth="3"/>
        <path fill="#f9e9c6" d="M784 458H816V479H784z"/>
        <path stroke="#314436" strokeWidth="1.5" d="M790 464h20m-18 4h16m-16 4h16"/>
        <path d="M738 564H862l7 6H731z" fill="#e2c6a9"/>
        <path d="M731 570h138v5H731z" fill="#88715d"/>
        <use href="#plant" transform="translate(583 540)"/><use href="#plant" transform="translate(1015 548) scale(.8)"/>
        <use href="#bouquet" transform="translate(627 561) scale(1.45)" color="#c0794e" />
        <use href="#bouquet" transform="translate(670 565)" color="#edaf86" />
        <use href="#bouquet" transform="translate(962 565) scale(1.1)" color="#f0ad6d" />
        <path d="M905 578l10 -67h36l9 67" stroke="#ae7448" strokeWidth="5" fill="none"/>
        <path d="M910 514H949L942 566H904Z" fill="#1c322e" stroke="#e3ac72" strokeWidth="3"/>
        <use href="#flower" transform="translate(927 537) scale(.47)" fill="#ffd7a3"/>
        <use href="#tree" x="365" y="597" /><use href="#tree" x="1284" y="583" />
        <use href="#lamp" x="489" y="603" />
        <path d="M0 0H650L339 596H0Z" opacity=".12" fill="#273439"/>
        <path d="M1600 15L1035 565H1600Z" opacity=".17" fill="#273439"/>

        <g transform="translate(800 348)">
          <path d="M-136 39H136L122 52H-155L-139 -35Z" fill="#30241e" opacity=".32"/>
          <rect x="-140" y="-39" width="280" height="81" fill="#06241f"/>
          <rect x="-140" y="-39" width="280" height="78" fill="url(#greenSign)"/>
          <path fill="#ffeaae" opacity=".53" d="M-140 -39H140v1H-140Z"/>
          <use href="#flower" x="-101" fill="#ff8160" />
          <g fill="#fff4d8" textAnchor="middle" fontWeight="700">
            <g data-name="">
              <text fontSize="44" x="26" y="16" textLength="180" lengthAdjust="spacingAndGlyphs">KVĚTINY</text>
            </g>
            <g data-details="">
              <text fontSize="12" y="7" x="26" textLength="180" lengthAdjust="spacingAndGlyphs">Kytice · Svatební vazby · Rozvoz</text>
              <text fontSize="10" y="25" x="26" letterSpacing=".4">Po–Pá 8–17 hodin</text>
            </g>
          </g>
          {[-133,133].map(x => [-32,32].map(y => <circle key={x+y} cx={x} cy={y} r="1.35" fill="#b8af97" />))}
        </g>
      </g>
      <g data-foreground="" transform="translate(800 395) scale(4.5) translate(-800 -348)">
        <use href="#tree" transform="translate(116 958) scale(1.96)" />
        <use href="#tree" transform="translate(1498 968) scale(-1.85 1.85)"/>
        <use href="#lamp" transform="translate(1305 930) scale(1.8)"/>
      </g>
    </svg>
  );
}
