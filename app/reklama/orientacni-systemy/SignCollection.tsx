import Image from "next/image";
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

type Shot = "drzaky" | "vstup" | "patro" | "smerovka" | "jmenovka" | "piktogram" | "pokoj";

function Photo({ shot, clipPath }: { shot: Shot; clipPath?: string }) {
  return (
    <Image unoptimized loading="lazy" src={`/images/orientacni-systemy/prvky/${shot}.webp`}
      width={1200} height={800} alt="" draggable={false} style={{ clipPath }} />
  );
}

function Scene({ shot, children }: { shot: Shot; children?: ReactNode }) {
  return (
    <div className={s.scene} data-shot={shot} aria-hidden="true">
      <Photo shot={shot} />
      {children}
    </div>
  );
}

function Arrow({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <path d="M-46 0H44M3 -43L46 0L3 43" transform={`translate(${x} ${y}) rotate(${angle})`}
      stroke="currentColor" strokeWidth="10" fill="none" />
  );
}

// Rohy jednotlivých lišt v původním snímku 1536 × 1024. Při vysunutí
// cestuje s potiskem i samotná lišta a pod ní zůstanou vidět úchyty.
const rails = [
  { top: 345, rightTop: 371, bottom: 511, rightBottom: 510 },
  { top: 533, rightTop: 529, bottom: 697, rightBottom: 670 },
  { top: 717, rightTop: 688, bottom: 887, rightBottom: 832 },
];

function Directory() {
  return (
    <Scene shot="drzaky">
      <svg viewBox="0 0 1536 1024" fill="#fffff6">
        <g transform="translate(490 236) skewY(2.8)">
          <path d="M0 39V-16L31-40L62-16V39ZM31-40V39" stroke="currentColor" color="#fffff6" strokeWidth="7" fill="none" />
          <text x="146" y="33" fontSize="95">Dům A</text>
        </g>
      </svg>
      {floors.map(({ floor, label }, i) => {
        const { top, rightTop, bottom, rightBottom } = rails[i];
        const outline = [[429, top + 2], [438, top], [1368, rightTop], [1368, rightBottom], [438, bottom], [429, bottom - 2]];
        const clip = outline.map(([x, y]) => `${x / 15.36}% ${y / 10.24}%`).join(", ");
        const slope = ((rightTop + rightBottom) - (top + bottom)) / (2 * 930);
        return (
          <div className={s.strip} key={floor} data-row={i}>
            <Photo shot="vstup" clipPath={`polygon(${clip})`} />
            <svg viewBox="0 0 1536 1024" fill="#173329">
              <g transform={`matrix(1 ${slope} 0 1 438 ${(top + bottom) / 2})`}>
                <text x="84" y="36" fontSize="102" textAnchor="middle" fill={i === 2 ? "#a84220" : undefined}>{floor}</text>
                <path d="M166 -43V43" stroke="#847f73" strokeWidth="3" />
                <text x="217" y="26" fontSize="77">{label}</text>
              </g>
            </svg>
          </div>
        );
      })}
    </Scene>
  );
}

function Landing() {
  return (
    <Scene shot="patro">
      <svg viewBox="0 0 1200 800" fill="#fffaee">
        <path d="M515 482L967 496" stroke="#ecebe0" strokeOpacity=".64" strokeWidth="3" />
        {floors.map(({ floor, label, rooms, left }, i) => (
          <g key={floor} data-option={i} className={s.option}>
            <text transform="translate(507 340) skewY(-4)" fontSize="268" fontWeight="500">{floor}</text>
            <g color="#fffaee" transform="translate(892 208) skewY(-4) scale(1.37)">
              <Arrow x={0} y={0} angle={left ? 180 : 0} />
            </g>
            <text x="515" y="432" fontSize="64">{label}</text>
            <text transform="translate(513 582) skewY(4)" fontSize="92" fontWeight="500">{rooms}</text>
          </g>
        ))}
      </svg>
    </Scene>
  );
}

function Direction() {
  return (
    <Scene shot="smerovka">
      <svg viewBox="0 0 1200 800" fill="#fffdf3">
        <g transform="translate(0 -18) skewY(1.1)">
          <circle cx="982" cy="404" r="77" fill="#cd562f" />
          <g className={s.pointer} color="#fff9ee"><Arrow x={982} y={404} angle={0} /></g>
          {directions.map(({ label }, i) => (
            <g key={label} data-option={i} className={s.option}>
              <text x="161" y="450" fontSize="144" fontWeight="600">{label}</text>
            </g>
          ))}
        </g>
      </svg>
    </Scene>
  );
}

function DoorLabel() {
  return (
    <Scene shot="jmenovka">
      <svg viewBox="0 0 1536 1024">
        <defs>
          <clipPath id="way-insert">
            <path d="M403 338L1254 301L1254 692L403 641Z" />
          </clipPath>
        </defs>
        <text transform="translate(252 538) skewY(.6)" fill="#fffaf0" fontSize="146" textAnchor="middle">103</text>
        <g clipPath="url(#way-insert)" fill="#192d24">
          {names.map(([name, job], i) => (
            <g key={name} data-option={i} className={s.name}>
              <path d="M398 300V692" stroke="#766e60" strokeOpacity=".6" strokeWidth="7" />
              <text transform="translate(463 482) skewY(-.8)" fontSize="120">{name}</text>
              <text transform="translate(468 578) skewY(2)" fontSize="79" fontWeight="500">{job}</text>
            </g>
          ))}
        </g>
      </svg>
    </Scene>
  );
}

function Pictogram() {
  return (
    <Scene shot="piktogram">
      <svg viewBox="0 0 1200 800">
        <g transform="translate(586 381) scale(2.36 2.45)" stroke="#223b35" strokeWidth="8" fill="none">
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
      </svg>
    </Scene>
  );
}

export function SignCollection() {
  return (
    <section id="prvky" className={`container ${hub.handover}`} data-pilot-controls="" data-inquiry-clearance="">
      <SectionHead title="Z čeho se skládá orientační systém?" circleMotion />
      <div className={s.samples} data-pilot-sequence="">
        <SignObject title="Vstupní tabule" description="U vchodu si návštěvník najde správné patro. Když se firma přestěhuje, na tabuli vyměníte jen příslušný řádek."
          action={["Rozložit tabuli", "Sestavit tabuli"]} states={["Dům A. Druhé patro – zasedací sály, první patro – kanceláře, přízemí – recepce.", "Řádky tabule vysunuté z držáků."]}>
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
        <SignObject title="Čísla pokojů" description="Na tmavém dřevě vyniknou vystouplé číslice z kartáčované mosazi. V celé chodbě je osadíme do stejné výšky."
          action={["Přiblížit číslo", "Oddálit číslo"]} states={["Pokoj 103", "Detail prostorového čísla 103"]}>
          <Scene shot="pokoj" />
        </SignObject>
      </div>
    </section>
  );
}
