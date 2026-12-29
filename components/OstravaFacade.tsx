import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import hub from "./ServiceHub.module.css";
import styles from "./OstravaFacade.module.css";

const signs = [
  {
    id: "board", inquiry: "Poptat ceduli", label: "Cedule", href: "/reklama/reklamni-cedule", detail: "Reklamní cedule",
    text: "Zavíráte odpoledne? Pro čtení za dne stačí kontrastní nápis na desce. Nad vchodem se obejdete bez přívodu elektřiny.",
  },
  {
    id: "box", inquiry: "Poptat světelný box", label: "Světelný box", href: "/reklama/svetelna-reklama", detail: "Světelná reklama",
    text: "Máte otevřeno dlouho do večera? U boxu svítí celá čelní plocha. Velikost písmen zvolíme podle toho, jak daleko je protější chodník.",
  },
  {
    id: "letters", inquiry: "Poptat 3D písmena", label: "3D písmena", href: "/reklama/3d-loga", detail: "3D loga a písmena",
    text: "Chcete nechat vyniknout fasádu? Samostatná písmena na ni ve dne vrhají stín. Večer podsvit vykreslí kolem každého z nich světelný obrys.",
  },
];

function Materials() {
  return (
    <defs>
      <linearGradient id="facade-stone" x2="10%" y2="100%">
        <stop stopColor="#bfafa1"/><stop offset=".18" stopColor="#f4e3cd"/><stop offset="1" stopColor="#b6a794"/>
      </linearGradient>
      <linearGradient id="facade-pavement" x2="0" y2="100%">
        <stop stopColor="#736b63"/><stop offset="1" stopColor="#c6b8a5"/>
      </linearGradient>
      <linearGradient id="facade-glass" x2="30%" y2="90%">
        <stop stopColor="#abc4d3"/><stop offset=".63" stopColor="#7f8e93"/><stop offset="1" stopColor="#222c36"/>
      </linearGradient>
      <linearGradient id="facade-brass">
        <stop stopColor="#583d2a"/><stop offset=".38" stopColor="#ffde9a"/><stop offset=".72" stopColor="#a37648"/><stop offset="1" stopColor="#422e24"/>
      </linearGradient>
      <linearGradient id="facade-front" x2="40%" y2="100%">
        <stop stopColor="#384044"/><stop offset="1" stopColor="#12171b"/>
      </linearGradient>
      <radialGradient id="facade-room" cy=".35" r=".72">
        <stop stopColor="#cf8846"/><stop offset=".65" stopColor="#663625"/><stop offset="1" stopColor="#171723"/>
      </radialGradient>
      <radialGradient id="facade-light">
        <stop stopColor="#fff7c0"/><stop offset=".36" stopColor="#ffb355" stopOpacity=".5"/><stop offset="1" stopColor="#ff904d" stopOpacity="0"/>
      </radialGradient>
      <pattern id="facade-oak" width="9" height="9" patternUnits="userSpaceOnUse">
        <rect width="9" height="9" fill="#723918"/><path d="M1 0V9" stroke="#351c16" strokeWidth="2"/>
        <path d="M3 0V9" stroke="#ac6f3a"/>
      </pattern>
      <filter id="facade-blur" x="-35%" width="170%" y="-130%" height="360%">
        <feGaussianBlur stdDeviation="10"/>
      </filter>
      <filter id="facade-halo" x="-25%" width="150%" y="-90%" height="280%">
        <feGaussianBlur stdDeviation="4.5"/>
      </filter>
      <g id="facade-mark">
        <text x="605" y="139" textAnchor="middle" fontSize="83" fontWeight="700" letterSpacing="11">BISTRO</text>
      </g>
      <g id="facade-lamp">
        <path d="M0 -70V-25" stroke="#191619" strokeWidth="2"/>
        <rect x="-7" y="-28" width="14" height="13" fill="url(#facade-brass)"/>
        <circle r="19" fill="#fff3cd"/>
        <circle r="55" fill="url(#facade-light)"/>
      </g>
      <g id="facade-table">
        <path d="M-50 0H50M0 0V52M-21 52H21" stroke="#281813" strokeWidth="6"/>
        <path d="M-50 -3H50" stroke="#f9b359" strokeWidth="2"/>
        {[-1, 1].map(side => (
          <path key={side} transform={`scale(${side} 1)`} fill="none" stroke="#2b1610" strokeWidth="5"
            d="M27 58L31 16H63L68 58M63 16L69 -22Q70 -30 62 -30H44M66 -13H43"/>
        ))}
      </g>
      <g id="facade-planter">
        <ellipse cy="2" rx="70" ry="7" fill="#18191f" opacity=".6" filter="url(#facade-halo)"/>
        <path d="M-4 -28L-2 -103H2L4 -28Z" fill="#40352c"/>
        {[-60, -35, -15, 0, 18, 30, 58].map((angle, i) => (
          <g key={angle} transform={`translate(0 ${-68 - (i % 3) * 7}) rotate(${angle})`}>
            <path d="M0 0V-66M0 -22L16 -42M0 -33L-14 -53" stroke="#454326" strokeWidth="2"/>
            <path d="M0 -53Q-24 -79 0 -95Q15 -76 0 -53M-8 -41Q-35 -50 -28 -68Q-3 -63 -8 -41" fill={i % 2 ? "#464d2d" : "#59623b"}/>
            <path d="M5 -28Q3 -49 22 -55Q30 -33 5 -28" fill={i % 2 ? "#708049" : "#454e2b"}/>
          </g>
        ))}
        <path d="M-39 -56H39L33 0H-33Z" fill="url(#facade-front)"/>
        <path d="M-39 -56H39" stroke="#7b7569" strokeWidth="2"/>
      </g>
    </defs>
  );
}

function Bistro() {
  return (
    <g>
      <rect x="229" y="194" width="742" height="270" fill="url(#facade-room)"/>
      <path d="M230 194H970L883 252H314Z" fill="#37231f"/>
      <path d="M231 194L320 253V398L231 465ZM969 194L880 253V398L969 465Z" fill="url(#facade-oak)"/>
      <path d="M290 331H606M290 295H606" stroke="#472519" strokeWidth="6"/>
      <path d="M290 335H606M290 299H606" stroke="#ffd277" strokeWidth="2"/>
      {[0, 1, 2, 3].map(i => (
        <path key={i} transform={`translate(${348 + i * 58} ${i % 2 ? 328 : 292})`}
          fill="#432119" d="M0 0V-15L4 -19V-25H8V-19L12 -15V0ZM18 0V-17H30V0ZM36 0V-10H48V0Z"/>
      ))}
      <rect x="603" y="251" width="81" height="161" fill="#321d18"/>
      <rect x="759" y="263" width="89" height="68" fill="#e1ae6e" stroke="#37201c" strokeWidth="5"/>
      <circle cx="804" cy="295" r="22" fill="#b44922"/>
      <path d="M610 372H252V437H610Z" fill="url(#facade-oak)"/>
      <path d="M250 371H610" stroke="#ffd685" strokeWidth="7"/>
      <path d="M397 367V341H454V367M488 367V352H512V367" fill="#362723"/>
      <use href="#facade-table" x="378" y="400"/>
      <use href="#facade-table" x="525" y="400"/>
      <use href="#facade-table" x="829" y="398"/>
      <use href="#facade-lamp" x="358" y="270"/>
      <use href="#facade-lamp" x="504" y="270"/>
      <use href="#facade-lamp" x="813" y="270"/>
      {/* Odlesk protějších domů na skle se s večerem vytratí. */}
      <g className={styles.sun}>
        <rect x="230" y="194" width="740" height="268" fill="url(#facade-glass)" opacity=".56"/>
        <path d="M230 349L384 324V296L655 329V308L849 291V322L969 294V462H230Z" fill="#142234" opacity=".28"/>
        <path d="M380 196H534L347 460H230V406ZM563 196H586L399 460H376ZM854 196H931L744 460H667Z" fill="#fff" opacity=".13"/>
      </g>
      <path d="M234 459V199H966V459ZM425 199V459M585 199V459M720 199V459M585 247H720" stroke="#14181d" strokeWidth="12" fill="none"/>
      <path d="M242 454V208H958M433 205V456M593 205V456M728 205V456" fill="none" stroke="#b09b7d" opacity=".36"/>
      <rect x="603" y="317" width="7" height="85" rx="3" fill="url(#facade-brass)"/>
    </g>
  );
}

function Signage() {
  return (
    <>
      <g className={styles.board}>
        <rect x="389" y="59" width="436" height="112" fill="#151424" opacity=".38"/>
        <rect x="382" y="53" width="436" height="112" fill="url(#facade-front)" stroke="#55545a" strokeWidth="2"/>
        {[395, 805].map(x => [66, 152].map(y => <circle key={x + y} cx={x} cy={y} r="3" fill="#bbb5a9"/>))}
        <use href="#facade-mark" fill="#fff6e8"/>
        <rect className={styles.evening} x="381" y="52" width="438" height="114" fill="#0b1630" opacity=".53"/>
      </g>
      <g className={styles.box}>
        <rect x="407" y="73" width="442" height="115" fill="#161322" opacity=".36" filter="url(#facade-halo)"/>
        <rect className={styles.evening} x="364" y="40" width="472" height="143" fill="#ffc985" opacity=".54" filter="url(#facade-blur)"/>
        <rect x="378" y="48" width="444" height="128" fill="#212225"/>
        <rect x="381" y="51" width="438" height="115" fill="#f3eace"/>
        <rect className={styles.evening} x="381" y="51" width="438" height="115" fill="#fffef0"/>
        <use href="#facade-mark" fill="#191e24"/>
      </g>
      <g className={styles.letters}>
        <g className={styles.sun}>
          <use href="#facade-mark" x="14" y="16" fill="#4a362c" opacity=".36" filter="url(#facade-halo)"/>
        </g>
        <g className={styles.evening} fill="#ffdb93" stroke="#ffdb93">
          <ellipse cx="600" cy="110" rx="289" ry="156" fill="url(#facade-light)" stroke="none" opacity=".62"/>
          <use href="#facade-mark" strokeWidth="21" filter="url(#facade-blur)" opacity=".8"/>
          <use href="#facade-mark" stroke="#fffeda" strokeWidth="10" filter="url(#facade-halo)"/>
          <use href="#facade-mark" stroke="#fffde1" strokeWidth="3"/>
        </g>
        <use href="#facade-mark" x="3" y="5" fill="#704a31" stroke="#65483a" strokeWidth="2"/>
        <use href="#facade-mark" x="1.5" y="2.5" fill="#453737" stroke="#493938"/>
        <use href="#facade-mark" fill="url(#facade-front)"/>
      </g>
    </>
  );
}

function Scene() {
  return (
    <svg className={styles.scene} viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <Materials />
      <rect width="1200" height="465" fill="url(#facade-stone)"/>
      <path d="M0 25H1200M0 180H1200M0 316H1200M0 424H1200M188 0V465M1012 0V465" stroke="#877a69" strokeWidth="2" opacity=".56"/>
      <path d="M0 26H1200M0 181H1200M0 317H1200M0 425H1200" stroke="#fcf6ef" opacity=".64"/>
      <path d="M0 0H1200V6H0ZM0 423H1200V466H0Z" fill="#796f64"/>
      <path d="M0 52H95V465H0M1200 52H1105V465H1200" fill="url(#facade-glass)" stroke="#35363a" strokeWidth="14"/>
      <path d="M0 6H1200V25H0M0 0H143L457 465H0M985 0H1063L1200 211V318Z" fill="#242539" opacity=".24" className={styles.sun}/>
      <rect y="465" width="1200" height="95" fill="url(#facade-pavement)"/>
      <path d="M0 482H1200M0 519H1200M100 465L0 553M350 465L287 560M600 465V560M850 465L913 560M1100 465L1200 553" stroke="#584f4c" strokeWidth="2" opacity=".52"/>
      <path d="M135 465H976L1041 508H194Z" fill="#231e29" opacity=".23"/>
      <rect width="1200" height="560" fill="#09152d" opacity=".79" className={styles.evening}/>
      <ellipse cx="600" cy="478" rx="472" ry="102" fill="url(#facade-light)" opacity=".4" className={styles.evening}/>
      <Bistro />
      <use href="#facade-planter" x="257" y="478"/>
      <use href="#facade-planter" x="944" y="478"/>
      <Signage />
    </svg>
  );
}

/** Volbu v modelu drží nativní přepínače. Náhled funguje i před načtením JavaScriptu. */
export function OstravaFacade() {
  return (
    <figure className={styles.preview} data-pilot-enter data-pilot-controls="" data-inquiry-clearance="">
      <Scene />
      <figcaption>
        <div className={styles.controls}>
          <fieldset>
            <legend className="sr-only">Označení modelového bistra</legend>
            {signs.map(({ id, label }) => (
              <div key={id} className={hub.view}>
                <input type="radio" name="oznaceni" id={`facade-${id}`} value={id} className="sr-only" defaultChecked={id === "letters"}/>
                <label htmlFor={`facade-${id}`}><span>{label}</span></label>
              </div>
            ))}
          </fieldset>
          <fieldset>
            <legend className="sr-only">Denní doba</legend>
            {["Den", "Večer"].map((label, index) => (
              <div key={label} className={hub.view}>
                <input type="radio" name="osvetleni" id={`facade-light-${index}`} value={index} className="sr-only" defaultChecked={index === 1}/>
                <label htmlFor={`facade-light-${index}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    {index ? <path d="M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z"/> :
                      <><circle cx="12" cy="12" r="4.3"/><path d="M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6.2 6.2M17.8 17.8L20 20M4 20L6.2 17.8M17.8 6.2L20 4"/></>}
                  </svg>
                  <span>{label}</span>
                </label>
              </div>
            ))}
          </fieldset>
        </div>
        <div className={styles.details} aria-live="polite">
          {signs.map(({ id, text, href, detail, inquiry }) => (
            <div className={styles[id]} key={id}>
              <p>{text}</p>
              <div className={styles.actions}>
                <Link className="btn btn--solid" href={`/kontakt?sluzba=reklama-ostrava&oznaceni=${id}#poptavka`}>{inquiry}</Link>
                <Link className="arrow-link" href={href}><LinkLabel>{detail}</LinkLabel></Link>
              </div>
            </div>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
