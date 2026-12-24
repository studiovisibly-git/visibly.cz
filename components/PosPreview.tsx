import styles from "./PosPreview.module.css";

export type PosPlace = "pult" | "regal" | "plocha";

const blue = "#10277d";
const cream = "#fff1d2";
const yellow = "#ffca02";

// Všechny tři modely používají stejný potisk i velikost plechovky vůči výrobku.
function Artwork() {
  return (
    <defs>
      <path id="pos-k" d="M0 0H19V23L32 0H54L36 31L54 64H32L19 39V64H0Z" />
      <g id="pos-mark">
        <use href="#pos-k" />
        <path d="M58 0h20v45h18v19H58zm42 0h20v64h-20z" />
        <use href="#pos-k" x="125" />
      </g>
      <g id="pos-lemon">
        <path fill={yellow} d="M7 79C-4 49 26 9 61 16Q80 13 81 30C93 63 55 102 21 94Q3 98 7 79Z" />
        <path d="M53 12Q70 -11 97 2Q84 22 53 12" />
      </g>
      <linearGradient id="pos-alu">
        <stop stopColor="#5c4c48"/><stop offset=".18" stopColor="#eee7e2"/>
        <stop offset=".42" stopColor="#b6aeaa"/><stop offset=".65" stopColor="#fffefc"/>
        <stop offset=".95" stopColor="#72635c"/>
      </linearGradient>
      <linearGradient id="pos-tin">
        <stop stopColor="#bf7500"/><stop offset=".12" stopColor="#ffdc68"/>
        <stop offset=".35" stopColor="#ffe895"/><stop offset=".65" stopColor="#ffd451"/>
        <stop offset=".9" stopColor="#e9a926"/><stop offset="1" stopColor="#a66100"/>
      </linearGradient>
      <linearGradient id="pos-shade">
        <stop stopColor="#fff" stopOpacity="0"/><stop offset=".24" stopColor="#fff" stopOpacity=".17"/>
        <stop offset=".6" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#593600" stopOpacity=".28"/>
      </linearGradient>
      <linearGradient id="pos-board" x2="95%" y2="85%">
        <stop stopColor="#1c3599"/><stop offset="1" stopColor="#061653"/>
      </linearGradient>
      <linearGradient id="pos-wood" x2="0" y2="100%">
        <stop stopColor="#fee5c3"/><stop offset="1" stopColor="#bd8b5a"/>
      </linearGradient>
      <g id="pos-tin-print">
        <ellipse cy="217" rx="40" ry="9" fill="url(#pos-alu)" />
        <path fill="url(#pos-tin)" d="M-40 0Q-40 9 -45 15V202Q-45 222 -33 222Q0 230 33 222Q45 221 45 202V15Q40 9 40 0Z" />
        <use href="#pos-mark" fill={blue} transform="translate(-36 46) scale(.4 .46)" />
        <use href="#pos-lemon" fill={blue} transform="translate(-39 90) scale(.8)" />
        <path fill="url(#pos-shade)" d="M-45 15Q0 31 45 15V206Q0 226 -45 206Z" />
        <ellipse cy="3" rx="42" ry="10" fill="url(#pos-alu)" />
        <ellipse rx="41" ry="9" fill="url(#pos-alu)" stroke="#fffcf4" strokeWidth="1.6"/>
        <ellipse rx="36" ry="6.8" fill="none" stroke="#847875"/>
        <ellipse cy="2" rx="10" ry="3" fill="#534d48" />
        <ellipse cx="-5" rx="10" ry="3" fill="none" stroke="#f8f2e7" strokeWidth="2"/>
      </g>
      <filter id="pos-blur" x="-40%" y="-70%" width="180%" height="240%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
    </defs>
  );
}

function Measure({ length, label, at }: { length: number; label: string; at: string }) {
  return (
    <g transform={at}>
      <g className={styles.measure}>
        <path d={`M0 -8V8M0 0H${length}m0 -8V8`} stroke="currentColor" strokeWidth="1.6" />
        <text x={length / 2} y="-11" fill="currentColor" textAnchor="middle" fontSize="27" fontWeight="500">{label}</text>
      </g>
    </g>
  );
}

function CounterDisplay() {
  return (
    <>
      <path d="M180 435 287 373 741 391 528 464Z" fill="#4a342f" opacity=".22" filter="url(#pos-blur)" />
      <path d="M176 436 282 380 582 404 476 460Z" fill="#ae8654" />
      <g transform="matrix(1 .08 0 1 282 32)">
        <path d="M0 348V35Q0 0 35 0H265Q300 0 300 35V348Z" fill="url(#pos-board)" stroke="#c1a17f" strokeWidth="2" />
        <use href="#pos-mark" x="23" y="23" fill={cream} />
        <use href="#pos-lemon" fill={cream} transform="translate(207 16) scale(.8)" />
      </g>
      <path d="M176 436V372L282 142V380Z" fill="#0b1a58" stroke="#c8a47a" strokeWidth="2" />
      {[0, 1].map(row => [0, 1, 2].map(col => (
        <g key={row * 3 + col} transform={`translate(${304 + col * 96 - 53 * row} ${165 + col * 7.68 + row * 28})`}>
          <g className={styles.drop} style={{ animationDelay: (3 * row + col) * 112 + "ms" }}>
            <use href="#pos-tin-print" />
          </g>
        </g>
      )))}
      <path d="M476 460V396L582 166V404Z" fill="#081545" stroke="#dcc399" strokeWidth="2" />
      <g transform="matrix(1 .08 0 1 176 372)">
        <rect width="300" height="64" fill="url(#pos-board)" stroke="#d4b68f" strokeWidth="1.5" />
        {[0, 1, 2].map(i => <use key={i} href="#pos-lemon" fill={cream} transform={`translate(${23 + i * 100} 6) scale(.55)`} />)}
      </g>
      <Measure at="translate(124 380) rotate(-90)" label="210 mm" length={348} />
      <Measure at="translate(173 492) rotate(4.57)" label="180 mm" length={301} />
    </>
  );
}

function Shelf() {
  return (
    <>
      <path d="M0 225H800V540H0Z" fill="#c7b9a2" />
      <path d="M0 148H800V218H0Z" fill="#ddba8f" />
      <g transform="translate(-58 -178) scale(1.7)">
        {[0, 1, 2, 3, 4, 5].map(i => <use key={i} x={i * 108} href="#pos-tin-print" />)}
      </g>
      <path d="M0 217H800V288H0Z" fill="#685337" opacity=".4" filter="url(#pos-blur)" />
      <rect y="216" width="800" height="51" fill="url(#pos-wood)" />
      <path d="M0 217H800M0 266H800" stroke="#f6dbb6" strokeWidth="3" />
      <path d="M381 204H419L432 217H368Z" fill="#fff9" stroke="#866849" />
      <g className={styles.swing}>
        <ellipse cx="434" cy="408" rx="116" ry="115" fill="#241905" opacity=".22" filter="url(#pos-blur)" />
        <circle cx="400" cy="391" r="115" fill="#a96c0e" />
        <circle cx="400" cy="388" r="115" fill={yellow} stroke="#fff499" strokeWidth="1.5" />
        <use href="#pos-mark" x="311" y="356" fill={blue} />
        <path d="M383 216Q374 237 386 293H414Q426 237 417 216Z" fill="#fff8" stroke="#fffdf5" strokeWidth="2" />
        <path d="M388 220Q381 244 391 291" stroke="#fff9" strokeWidth="4" fill="none" />
      </g>
      <Measure at="translate(562 503) rotate(-90)" label="Ø 80 mm" length={230} />
    </>
  );
}

function FloorSign() {
  return (
    <>
      <path d="M0 403H800V540H0Z" fill="#ddd4c5" />
      <path d="M0 402H800" stroke="#c2b9ae" strokeWidth="3" />
      <path d="M145 464L263 413 482 406 689 467Z" filter="url(#pos-blur)" fill="#806946" opacity=".23" />
      <g transform="translate(148 40) scale(2.4)" fill="#988d7f">
        <path d="M37 18C32 9 37 0 45 0q9 0 10 10l2 4-2 1-1 6-5 1-1 6-12-2Z"/>
        <path d="M40 1c-10 3-6 10-13 13C20 17 17 12 12 19c9-4 12 6 22 0l6-6Z"/>
        <path d="M33 25l2-4 16 4 1 4c11 12 5 20 4 32l11 29-8 7-5-3-26 6-12-5c8-16 13-27 12-36-3-18 0-28 5-34Z"/>
        <path d="M31 84l22 4-9 37-30 36-8-6 23-39Zm12 5 13-4 9 38 14 42-10 3-20-42-9-24Z" />
        <path d="M8 152l7 6-3 6c-1 4 4 8 2 11H9l-9-15Zm61 12 9-2 4 5c4 3 11 2 12 6l-1 2H69Z"/>
        <path d="m47 33 12 26 15 11 3 6-3 1-5-4-18-9-10-24Z"/>
      </g>
      <g className={styles.stand}>
        <path d="M404 240 352 442 410 454Z" fill="#b79868" />
        <path d="M404 240 371 438 410 447Z" fill="#927345" />
        <g transform="translate(385 135) skewY(-4)">
          <path d="M0 336V25Q0 0 24 0H96Q120 0 120 25V336Z" fill="url(#pos-board)" stroke="#cfb390" strokeWidth="2" />
          <use href="#pos-mark" fill={cream} transform="translate(11 39) scale(.55)" />
          <use href="#pos-lemon" fill={cream} transform="translate(10 101) scale(1.03)" />
          <path className={styles.arrow} fill={cream} d="M18 248H76L61 230H80L106 257L80 284H61L76 266H18Z" />
        </g>
      </g>
      <Measure at="translate(115 460) rotate(-90)" label="175 cm" length={420} />
      <Measure at="translate(581 463) rotate(-90)" label="140 cm" length={336} />
      <Measure at="translate(386 521) rotate(-4)" label="50 cm" length={120} />
    </>
  );
}

export function PosPreview({ place }: { place: PosPlace }) {
  return (
    <svg className={styles.model} viewBox="0 0 800 540" aria-hidden="true" focusable="false">
      <Artwork />
      {place === "pult" ? <CounterDisplay /> : place === "regal" ? <Shelf /> : <FloorSign />}
    </svg>
  );
}
