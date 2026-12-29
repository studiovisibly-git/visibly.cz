import type { ReactNode } from "react";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { SignObject } from "./SignObjects";
import s from "./SignCollection.module.css";

const floors = [
  { floor: "2", label: "Zasedací sály", rooms: "201–204", left: false },
  { floor: "1", label: "Kanceláře", rooms: "101–108", left: true },
  { floor: "0", label: "Recepce", rooms: "001–003", left: false },
];
const directions = [
  { label: "Recepce", way: "doprava" },
  { label: "Schodiště", way: "rovně" },
  { label: "Kavárna", way: "doleva" },
];
const names = [
  ["Eva Slámová", "Architektka"], ["Adam Švec", "Projektant"], ["Klára Nová", "Vedoucí týmu"],
];

function Scene({ children, wall }: { children: ReactNode; wall: string }) {
  return (
    <svg viewBox="0 0 480 320" className={`${s.scene} ${wall}`} aria-hidden="true" focusable="false" fontWeight="700">
      {children}
    </svg>
  );
}

function Arrow({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <path d="M-25 0H25M2 -23L25 0L2 23" transform={`translate(${x} ${y}) rotate(${angle})`}
      stroke="currentColor" strokeWidth="6" fill="none" />
  );
}

function Directory() {
  return (
    <Scene wall={s.stone}>
      <path d="M98 49V272M382 49V272" stroke="#766f65" strokeWidth="17" />
      <path d="M94 49V272M378 49V272" stroke="#c6beb1" strokeWidth="9" />
      <g className={s.panel}>
        <path d="M84 101V44H396V101Z" fill="#203932" />
        <path d="M101 84V63L111 56L121 63V84ZM111 56V84" stroke="#f6eee1" strokeWidth="2.6" fill="none" />
        <text x="146" y="81" fontSize="27" fill="#fffdf3">Dům A</text>
      </g>
      {floors.map(({ floor, label }, i) => (
        <g key={floor} transform={`translate(84 ${104 + 58 * i})`}>
          <g className={s.strip} data-row={i}>
            <rect width="312" height="55" y="2" fill="#7e7870"/>
            <rect width="312" height="54" fill="#faf6ef" stroke="#ded9d1"/>
            <rect x="1" y="1" width="54" height="52" fill={i === 2 ? "#a64529" : "#33423c"} />
            <text x="27" y="38" fontSize="31" fill="#fffaf4" textAnchor="middle">{floor}</text>
            <text x="69" y="35" fontSize="24" fill="#212622">{label}</text>
          </g>
        </g>
      ))}
    </Scene>
  );
}

function Landing() {
  return (
    <Scene wall={s.plaster}>
      <defs>
        <linearGradient id="landing-metal">
          <stop stopColor="#74726d"/><stop offset=".48" stopColor="#ebe9e0"/><stop offset="1" stopColor="#9b9992"/>
        </linearGradient>
      </defs>
      <path d="M0 0H65V320H0Z" fill="url(#landing-metal)" />
      <path d="M46 0V320M64 0V320" stroke="#494a48" strokeWidth="4" />
      <path d="M65 0V320" stroke="#d3d0c7" strokeWidth="2" />
      <g className={s.panel}>
        <path d="M145 48H395V278H145Z" fill="#132720" />
        <path d="M144 44H394V274H144Z" fill="#204039" />
        <path d="M144 45H394" stroke="#567069" strokeWidth="2" />
        <path d="M167 200H370" stroke="#739189" strokeWidth="1.5" />
        {floors.map(({ floor, label, rooms, left }, i) => (
          <g key={floor} data-option={i} className={s.option} fill="#fcf8ee">
            <text x="164" y="148" fontSize="110" letterSpacing="-5">{floor}</text>
            <g color="#fcf8ee"><Arrow x={336} y={109} angle={left ? 180 : 0} /></g>
            <text x="168" y="183" fontSize="24">{label}</text>
            <text x="168" y="245" fontSize="36">{rooms}</text>
          </g>
        ))}
      </g>
    </Scene>
  );
}

function Direction() {
  return (
    <Scene wall={s.hall}>
      <path d="M130 0V110M350 0V110" stroke="#343532" strokeWidth="4"/>
      <path d="M131 0V110M351 0V110" stroke="#bdbbb4" strokeWidth="1.5"/>
      <path d="M130 91V119M350 91V119" stroke="#797874" strokeWidth="10"/>
      <g className={s.panel}>
        <rect x="47" y="110" width="386" height="115" rx="4" fill="#161819"/>
        <rect x="47" y="105" width="386" height="115" rx="4" fill="#25292a"/>
        <path d="M51 106H429" stroke="#505252" strokeWidth="2"/>
        <circle cx="370" cy="162" r="42" fill="#b1482c"/>
        <g className={s.pointer} color="#fff9ee"><Arrow x={370} y={162} angle={0} /></g>
        {directions.map(({ label }, i) => (
          <g key={label} data-option={i} className={s.option}>
            <text x="74" y="179" fill="#fff9ee" fontSize="49" letterSpacing="-1.9">{label}</text>
          </g>
        ))}
      </g>
    </Scene>
  );
}

function DoorLabel() {
  return (
    <Scene wall={s.sand}>
      <defs>
        <linearGradient id="name-rail" x2="0" y2="1">
          <stop stopColor="#74716c"/><stop offset=".14" stopColor="#e9e9e8"/>
          <stop offset=".62" stopColor="#adaca9"/><stop offset="1" stopColor="#777873"/>
        </linearGradient>
      </defs>
      <path d="M451 0V320H480V0" fill="#60513c"/>
      <path d="M451 0V320M467 0V320" stroke="#382d23" strokeWidth="5"/>
      <g className={s.panel}>
        <rect x="50" y="98" width="370" height="128" rx="3" fill="#585951"/>
        <rect x="50" y="96" width="370" height="125" rx="2" fill="#928f87"/>
        <rect x="51" y="100" width="105" height="118" fill="#204039"/>
        <text x="103" y="175" fontSize="45" fill="#fffdf3" textAnchor="middle" letterSpacing="-1.7">103</text>
      </g>
      {names.map(([name, job], i) => (
        <g key={name} data-option={i} className={s.name}>
          <rect x="157" y="103" width="263" height="115" fill="#fdfbf4"/>
          <text x="176" y="156" fontSize="34" fill="#25292a" letterSpacing="-.8">{name}</text>
          <text x="177" y="187" fontSize="22" fontWeight="500" fill="#444639">{job}</text>
        </g>
      ))}
      <rect x="50" y="96" width="370" height="15" rx="2" fill="url(#name-rail)"/>
      <rect x="50" y="206" width="370" height="15" rx="2" fill="url(#name-rail)"/>
      <path d="M51 112H419" stroke="#463926" strokeOpacity=".23" strokeWidth="4"/>
    </Scene>
  );
}

function Pictogram() {
  return (
    <Scene wall={s.green}>
      <g className={s.panel}>
        <circle cx="244" cy="164" r="103" fill="#a89b84" />
        <circle cx="240" cy="160" r="103" fill="#f7eedc" stroke="#fefaf5" strokeWidth="2"/>
      </g>
      <g transform="translate(240 160)" stroke="#223b35" strokeWidth="8" fill="none">
        <g className={s.option} data-option="0">
          <path d="M-50 -17H22V12A28 28 0 0 1 -6 40H-22A28 28 0 0 1 -50 12ZM22 -11H33A16 16 0 0 1 33 21H22M-59 55H42"/>
          <path d="M-27 -34C-40 -46 -13 -50 -25 -64M-3 -34C-16 -46 11 -50 -1 -64" strokeWidth="6"/>
        </g>
        <g className={s.option} data-option="1">
          <rect x="-47" y="-25" width="94" height="81" rx="4"/>
          <path d="M-21 -37V-66M-36 -51L-21 -66L-6 -51M21 -67V-38M6 -53L21 -38L36 -53" strokeWidth="6" />
          <circle cy="-3" r="9" stroke="none" fill="#223b35" />
          <path d="M-15 33V14H15V33M0 13V46" />
        </g>
        <g className={s.option} data-option="2">
          <circle cx="-34" cy="-45" r="12" stroke="none" fill="#223b35"/>
          <circle cx="34" cy="-45" r="12" stroke="none" fill="#223b35"/>
          <path d="M0 -55V56M-44 56V15M-24 56V15M-51 17V-21H-17V17ZM26 56V22M42 56V22M10 22L24 -21H44L58 22Z" />
        </g>
      </g>
    </Scene>
  );
}

function RoomNumber() {
  return (
    <Scene wall={s.dark}>
      <defs>
        <linearGradient id="room-metal" x2=".92" y2=".46">
          <stop stopColor="#adaa9d"/><stop offset=".34" stopColor="#fbf8eb"/>
          <stop offset=".58" stopColor="#bbb9ad"/><stop offset=".9" stopColor="#edece5"/>
          <stop offset="1" stopColor="#b5b6b1"/>
        </linearGradient>
        <text id="room-digits" x="226" y="201" textAnchor="middle" fontSize="136" letterSpacing="-5">103</text>
      </defs>
      <g className={s.detail}>
        <path d="M385 0H480V320H385Z" fill="#a07c59"/>
        <path d="M387 0V320" stroke="#231f1a" strokeWidth="12"/>
        <path d="M394 0V320M454 0V320" stroke="#c7a687" strokeWidth="4"/>
        <path d="M406 0V320M446 0V320" stroke="#896546" strokeWidth="2"/>
        <path d="M459 0H480V320H459Z" fill="#e1dacd"/>
        <use href="#room-digits" className={s.panel} x="6" y="5" fill="#595952" stroke="#595952" strokeWidth="2"/>
        <use href="#room-digits" x="3" y="2.5" fill="#797974" stroke="#797974" strokeWidth="2"/>
        <use href="#room-digits" fill="url(#room-metal)" stroke="#eee9dc" strokeWidth=".8"/>
      </g>
    </Scene>
  );
}

export function SignCollection() {
  return (
    <section id="prvky" className={`container ${hub.handover}`} data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Z čeho se skládá orientační systém?" circleMotion />
      <div className={s.samples} data-pilot-sequence="">
        <SignObject title="Vstupní tabule" description="U vchodu si návštěvník najde správné patro. Když se firma přestěhuje, na tabuli vyměníte jen příslušný řádek."
          action={["Rozložit tabuli", "Sestavit tabuli"]} states={["Sestavená tabule se třemi patry.", "Řádky tabule vysunuté z držáků."]}>
          <Directory />
        </SignObject>
        <SignObject title="Patrové tabule" description="Před výtahem pomůže velké číslo podlaží. Pod ním je název oddělení a rozsah čísel dveří."
          action="Změnit patro" states={floors.map(f => `${f.label}, podlaží ${f.floor}, dveře ${f.rooms}.`)}>
          <Landing />
        </SignObject>
        <SignObject title="Směrovky na chodbě" description="Směrovou ceduli zavěsíme před odbočku, aby ji lidé viděli i přes hlavy ostatních."
          action="Změnit směr" states={directions.map(d => `${d.label} ${d.way}.`)}>
          <Direction />
        </SignObject>
        <SignObject title="Výměnné jmenovky" description="Číslo kanceláře zůstane na místě. Ze strany vysunete vložku se jménem a zasunete novou."
          action="Vyměnit jméno" states={names.map(([name, job]) => `Kancelář 103. ${name}, ${job.toLowerCase()}.`)}>
          <DoorLabel />
        </SignObject>
        <SignObject title="Piktogramy" description="Výtah, toalety nebo kavárnu pozná host i bez znalosti češtiny. Stejný symbol ho provází od rozcestí až ke dveřím."
          action="Další piktogram" states={["Kavárna", "Výtah", "Toalety"]}>
          <Pictogram />
        </SignObject>
        <SignObject title="Čísla pokojů" description="Na tmavých dveřích vyniknou světlé prostorové číslice. V celé chodbě je osadíme do stejné výšky."
          action={["Přiblížit číslo", "Oddálit číslo"]} states={["Pokoj 103", "Detail prostorového čísla 103"]}>
          <RoomNumber />
        </SignObject>
      </div>
    </section>
  );
}
