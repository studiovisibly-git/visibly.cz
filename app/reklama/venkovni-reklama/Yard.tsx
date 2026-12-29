// Model ulice v souřadnicích fasády. Chodník je v y = 0, budovy rostou nahoru.
function Definitions() {
  return (
    <defs>
      <linearGradient id="yard-sky" x2="0" y2="1">
        <stop stopColor="#c5d5da" /><stop offset=".72" stopColor="#f5eee0" />
      </linearGradient>
      <linearGradient id="yard-glass" x2=".22" y2="1">
        <stop stopColor="#302c25" /><stop offset="1" stopColor="#715846" />
      </linearGradient>
      <pattern id="yard-slats" width="17" height="242" patternUnits="userSpaceOnUse">
        <rect width="17" height="242" fill="#6d6155" />
        <path d="M1 0V242" stroke="#978675" strokeWidth="2" />
        <path d="M15 0V242" stroke="#4a443b" strokeWidth="3" />
      </pattern>
      <pattern id="yard-town" width="920" height="1220" patternUnits="userSpaceOnUse">
        <path d="M0 640H370V480H580V755H920V1220H0Z" fill="#bcb8ac" />
        <path d="M0 640L115 540H291L370 640M580 755L710 650H840L920 755" fill="#a5a197" />
        {[0, 1, 2, 3].map(i => <path key={i} transform={`translate(0 ${i * 110})`}
          d="M30 725h45m42 0h45m42 0h45m42 0h45m70 -115h60m22 0h60m73 210h95m48 0h95" stroke="#918f88" strokeWidth="62" />)}
      </pattern>
      <g id="yard-tree">
        <path d="M-89 -363C-81 -468 66 -494 95 -393Q174 -328 118 -255Q138 -151 17 -148Q-87 -127 -118 -197Q-174 -238 -127 -308Q-135 -353 -89 -363" fill="#68705a"/>
        <path d="M-89 -363C-81 -468 66 -494 95 -393Q26 -403 19 -330Q-64 -347 -58 -285Q-104 -253 -72 -203L-115 -217Q-177 -229 -127 -308Q-135 -353 -89 -363" fill="#96a079"/>
        <path d="M-13 0L-9 -191L-68 -263L-6 -208L-2 -346L5 -236L66 -305L8 -215L13 0" fill="#473f35" />
      </g>
      <g id="yard-pot">
        <path d="M-19 0Q-63 -56 -16 -68L-25 -85H25L16 -68Q63 -56 19 0Z" />
        <path d="M-19 0Q-63 -56 -16 -68L-25 -85H-5L-9 -68Q-32 -54 -14 0Z" fill="white" opacity=".17" />
      </g>
      <g id="yard-arrow" fill="none" stroke="currentColor" strokeWidth="9">
        <path d="M0 32H74M43 1L74 32L43 63"/>
      </g>
    </defs>
  );
}

function Shop() {
  return (
    <>
      <path d="M-1510 0V-670H-625V0" fill="#c3aa91" />
      <path d="M-1450 -500H-700M-1450 -170H-700" stroke="#625849" strokeWidth="181" strokeDasharray="95 62"/>
      <path d="M-1460 -418H-700M-1460 -76H-700" stroke="#f3dcc3" strokeWidth="17" strokeDasharray="118 39"/>
      <path d="M-660 0V-480H50V0" fill="#e9d4b8"/>
      <path d="M-660 -475H50" stroke="#574833" strokeWidth="10"/>
      <path d="M-660 -470H50V-455H-658M-660 0H50V-23H-660" fill="#c9b297"/>
      <path d="M-612 -270H-274V-38H-612ZM-155 -270H-35V0H-155Z" fill="#97603d" />
      <path d="M-602 -260H-284V-48H-602ZM-146 -260H-44V-12H-146Z" fill="url(#yard-glass)" />
      <path d="M-602 -260H-488L-596 -48H-602M-441 -260H-392L-500 -48H-549M-146 -260H-55L-146 -82" fill="#d0e1e4" opacity=".12" />
      <path d="M-139 -166V-98" stroke="#d7a564" strokeWidth="5"/>
      <path d="M-465 -260V-216" stroke="#221c11" strokeWidth="2"/>
      <path d="M-507 -188Q-467 -246 -423 -188Z" fill="#cc8749"/>
      <ellipse cx="-465" cy="-188" rx="42" ry="4" fill="#ffda95"/>
      <path d="M-589 -48V-95H-496V-68H-400V-114H-314V-48" fill="#c8b296"/>
      <use href="#yard-pot" transform="translate(-548 -95) scale(.93 1.14)" fill="#b86039"/>
      <use href="#yard-pot" transform="translate(-480 -68) scale(.61)" fill="#813d20"/>
      <use href="#yard-pot" transform="translate(-365 -114) scale(.62 .84)" fill="#f3d9b8"/>
      <path d="M-365 -178L-394 -219M-365 -178L-342 -242M-365 -178L-372 -231" stroke="#b37a48" strokeWidth="2"/>
      <path d="M-660 -480V-70L-480 -450Z" fill="#7b5d43" opacity=".12"/>
      <path d="M-655 -35L-900 38L-645 19L-390 0" fill="#756452" opacity=".22"/>
      <use href="#yard-tree" transform="translate(-740 12) scale(1.18)"/>
      <use href="#yard-tree" transform="translate(-923 6) scale(.68)"/>
      <path d="M50 0L153 -97H351L455 0" fill="#a49e91"/>
      <path d="M470 0V-239H2010V0" fill="url(#yard-slats)" />
      <path d="M460 -6H2010M464 -238H2010" stroke="#433f36" strokeWidth="10"/>
      <path d="M54 0V-245H78V0M449 0V-245H474V0" fill="#47433d" />
      <path d="M76 0L156 -82V-219L76 -237ZM448 0L344 -82V-219L448 -237" fill="#625b50" />
      <path d="M89 -206V-39M103 -194V-49M117 -186V-60M131 -177V-70M433 -204V-36M414 -195V-46M395 -183V-58M376 -176V-66"
        stroke="#413e36" strokeWidth="6"/>
      <use href="#yard-tree" transform="translate(1260 15) scale(1.2)"/>
      <use href="#yard-tree" transform="translate(1480 5) scale(.88)"/>
    </>
  );
}

function Signs() {
  return (
    <g fill="#8d2c19" fontWeight="700">
      <g data-art="fasada0">
        <rect x="-263" y="-190" width="96" height="64" fill="#ad8866" />
        <rect x="-266" y="-194" width="96" height="64" />
        <use href="#clay-vessel" transform="translate(-231 -186) scale(.26)" fill="#ffebce"/>
        <use href="#clay-type" transform="translate(-254 -153) scale(.18)" fill="#ffebce"/>
      </g>
      <g data-art="fasada1">
        <use href="#clay-logo" transform="translate(-504 -392) scale(.78)" fill="#bf9f80" />
        <use href="#clay-logo" transform="translate(-510 -398) scale(.78)" />
      </g>
      <g data-art="fasada2">
        <use href="#clay-logo" transform="translate(-598 -397) scale(1.1)" fill="#b89678" />
        <use href="#clay-logo" transform="translate(-604 -405) scale(1.1)" fill="#502515" />
        <use href="#clay-logo" transform="translate(-610 -410) scale(1.1)" />
      </g>
      <g data-art="vchod0" fill="#fff5df" textAnchor="middle">
        <use href="#clay-vessel" transform="translate(-109 -209) scale(.29)"/>
        <text x="-94" y="-159" fontSize="13">Po–Pá 9–18</text><text x="-94" y="-140" fontSize="13">So 9–12</text>
      </g>
      <g data-art="vchod1" transform="translate(-108 -353)">
        <defs>
          <linearGradient id="yard-rim" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#d1976c"/><stop offset=".14" stopColor="#704132"/>
            <stop offset=".6" stopColor="#572517"/><stop offset="1" stopColor="#33170f"/>
          </linearGradient>
          <linearGradient id="yard-face" x1="0" y1="0" x2=".8" y2="1">
            <stop stopColor="#b04424"/><stop offset="1" stopColor="#852713"/>
          </linearGradient>
        </defs>
        <g fill="#785539" opacity=".23">
          <ellipse cx="22" cy="18" rx="43" ry="55"/>
          <path d="M56 -14H94V-7H56ZM56 28H94V35H56ZM90 -24H99V42H90Z"/>
        </g>
        <rect x="83" y="-36" width="12" height="72" rx="2" fill="#47362b"/>
        <path d="M84 34V-35H94" fill="none" stroke="#847366" strokeWidth="2"/>
        <g fill="#c0ac90">
          <circle cx="89" cy="-29" r="1.7"/><circle cx="89" cy="29" r="1.7"/>
        </g>
        <path d="M43 -21H88M43 21H88" stroke="#332c26" strokeWidth="8"/>
        <path d="M43 -24H88M43 18H88" stroke="#766150" strokeWidth="2"/>
        <path d="M0 -58H10A48 58 0 0 1 10 58H0Z" fill="url(#yard-rim)"/>
        <g transform="scale(.828 1)">
          <circle r="58" fill="url(#yard-face)" stroke="#652416" strokeWidth="1.2"/>
          <path d="M-57 0A57 57 0 0 1 32 -47" stroke="#cd7856" strokeWidth="1.5" fill="none"/>
          <use href="#clay-vessel" transform="translate(-31 -31) scale(.62)" fill="#ffebce"/>
        </g>
      </g>
      <g data-art="vchod2">
        <path d="M-289 -387H38V-286H-289Z"/>
        <use href="#clay-type" transform="translate(-261 -361) scale(.67)" fill="#ffebce"/>
      </g>
      <g data-art="vjezd0">
        <path d="M374 -189H504V-134H374Z"/>
        <use href="#yard-arrow" transform="translate(466 -178) scale(-.54 .54)" color="#ffebce"/>
      </g>
      <g data-art="vjezd1">
        <path d="M461 0V-245H582V0" stroke="#383328" strokeWidth="10" fill="none"/>
        <path d="M396 -244H653V-159H396Z"/>
        <use href="#yard-arrow" transform="translate(470 -223) scale(-.75 .75)" color="#ffebce"/>
        <text x="493" y="-185" fill="#ffebce" fontSize="45">VJEZD</text>
      </g>
      <g data-art="vjezd2">
        <path d="M430 0V-440H628V0Z"/>
        <use href="#clay-vessel" transform="translate(469 -396) scale(1.2)" fill="#ffebce"/>
        <use href="#clay-type" transform="translate(453 -244) scale(.38)" fill="#ffebce"/>
        <use href="#yard-arrow" transform="translate(592 -154) scale(-1.65 1.65)" color="#ffebce"/>
      </g>
      <g data-art="plot0" textAnchor="middle">
        <rect x="749" y="-196" width="85" height="120" fill="#fff3d4"/>
        <use href="#clay-vessel" transform="translate(775 -181) scale(.33)"/>
        <text x="791" y="-126" fontSize="18">Kurzy</text><text x="791" y="-109" fontSize="16">keramiky</text>
        <text x="791" y="-88" fontSize="12">v sobotu</text>
      </g>
      <g data-art="plot1">
        <rect x="603" y="-205" width="377" height="153"/>
        <use href="#clay-vessel" transform="translate(630 -177) scale(.96)" fill="#ffebce"/>
        <text x="760" y="-131" fontSize="55" fill="#ffebce">Kurzy</text>
        <text x="760" y="-82" fontSize="46" fill="#ffebce">keramiky</text>
      </g>
      <g data-art="plot2">
        <rect x="492" y="-226" width="604" height="207"/>
        <text x="533" y="-79" fontSize="110" letterSpacing="-5" fill="#ffebce">KURZY</text>
        <use href="#yard-arrow" transform="translate(1051 -177) scale(-1.68 1.68)" color="#ffebce"/>
      </g>
    </g>
  );
}

export function Yard() {
  return (
    <svg viewBox="-400 -265 800 530" aria-hidden="true" focusable="false">
      <Definitions />
      <rect x="-400" y="-265" width="800" height="530" fill="url(#yard-sky)"/>
      <g style={{ transform: "var(--town)" }}>
        <rect x="-4100" y="-1220" width="8200" height="1220" fill="url(#yard-town)" opacity=".55"/>
        <rect x="-4100" y="-1" width="8200" height="1400" fill="#aaa997"/>
        {[-1800,-1520,-800,60,215,520,613,948,1400,1740,2080,2740].map((x,i) =>
          <use key={x} href="#yard-tree" transform={`translate(${x} 20) scale(${1 + (i % 3) * .28})`} />)}
      </g>
      <g style={{ transform: "var(--street)" }}>
        <path d="M-3100 -85H3100V1300H-3100Z" fill="#bcb5a6"/>
        <path d="M-3100 0H3100V104H-3100Z" fill="#d9d2c2"/>
        <path d="M-3100 115H3100V1300H-3100Z" fill="#8d8a82"/>
        <path d="M-3100 266H3100" stroke="#ded8ca" strokeWidth="9" strokeDasharray="172 144"/>
        <path d="M-3100 419H3100V1300H-3100Z" fill="#c6bfb1"/>
        <Shop />
        <Signs />
      </g>
      <g style={{ transform: "var(--walk)" }}>
        <path d="M-560 0L-347 1L-305 -12L-498 -9Z" fill="#594b39" opacity=".22" />
        <g transform="translate(-505)">
          <path d="M-12 -80L-23 -7H-12L4 -65L25 -7H36L17 -83" fill="#333735"/>
          <path d="M-22 -8H-11L-2 0H-24M24 -8H37L45 0H26" fill="#232221"/>
          <path d="M-8 -135V-151C-25 -174 7 -182 11 -166L15 -152L6 -150V-137" fill="#bc7f5a"/>
          <path d="M12 -167Q-9 -162 -4 -138L-21 -135L-18 -162Q-12 -185 12 -167" fill="#3b2b20"/>
          <path d="M-25 -70L-16 -128Q-4 -151 12 -133L24 -74Z" fill="#cd894a"/>
          <path d="M-5 -130L-14 -99L-33 -83" fill="none" stroke="#ac672c" strokeWidth="11"/>
          <path d="M-43 -72Q-42 -104 -23 -72M-47 -72H-20L-18 -39H-52Z" stroke="#f4e3bf" strokeWidth="3" fill="#eddabb"/>
        </g>
        <use href="#yard-tree" x="-1120" />
        <use href="#yard-tree" x="1590" />
      </g>
    </svg>
  );
}
