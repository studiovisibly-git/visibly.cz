import { useId, type ReactNode } from "react";

export const routes = {
  firma: {
    label: "Firma", target: "Zasedací místnost 204", number: "204", plaque: "Zasedací místnost",
    floors: ["Recepce", "Kanceláře", "Zasedačky"], floor: 2, ranges: ["201–203", "204–208"], side: 1, color: "#19483e",
  },
  hotel: {
    label: "Hotel", target: "Pokoj 103", number: "103", plaque: "Pokoj",
    floors: ["Recepce", "Pokoje 101–120", "Pokoje 201–220"], floor: 1, ranges: ["101–108", "109–120"], side: 0, color: "#583b30",
  },
  ordinace: {
    label: "Ordinace", target: "Ordinace 112", number: "112", plaque: "Oční ordinace",
    floors: ["Recepce", "Oční ordinace", "Rehabilitace"], floor: 1, ranges: ["101–108", "109–116"], side: 1, color: "#244a62",
  },
  areal: {
    label: "Areál", target: "Výdej zboží v hale B", number: "B", plaque: "Výdej zboží",
    floors: [], floor: 0, ranges: ["Hala B", "Hala A"], side: 0, color: "#163743",
  },
} as const;

export type ObjectType = keyof typeof routes;
export type Scene = "lobby" | "lift" | "turn" | "door" | "gate" | "yard" | "hall";

function Plate({ x, y, w, h, color, children }: {
  x: number; y: number; w: number; h: number; color: string; children: ReactNode;
}) {
  const id = useId();
  return (
    <g transform={`translate(${x} ${y})`} fill="#fffaf0" fontWeight="600" letterSpacing="-.025em">
      <defs>
        <linearGradient id={id + "-sheen"} x2="1" y2=".6">
          <stop stopColor="#fff" stopOpacity=".14" />
          <stop offset=".58" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopOpacity=".13" />
        </linearGradient>
        <linearGradient id={id + "-steel"} x2=".5" y2="1">
          <stop stopColor="#b0afa9" /><stop offset=".4" stopColor="#fcf7ed" /><stop offset="1" stopColor="#676762" />
        </linearGradient>
      </defs>
      <rect x="1" y="4" width={w} height={h} rx="6" fill="#19201c" />
      <rect width={w} height={h} rx="6" fill={color} />
      <rect width={w} height={h} rx="6" fill={`url(#${id}-sheen)`} />
      {children}
      {[14, w - 14].flatMap(cx => [14, h - 14].map(cy =>
        <circle key={cx + "-" + cy} cx={cx} cy={cy} r="4" stroke="#181911" strokeWidth="1.25" fill={`url(#${id}-steel)`} />
      ))}
    </g>
  );
}

function Arrow({ x, y, angle }: { x: number; y: number; angle: number }) {
  return <path transform={`translate(${x} ${y}) rotate(${angle})`} d="M-25 0h48M1-23 24 0 1 23"
    fill="none" stroke="#ffc28e" strokeWidth="8" />;
}

export function Signs({ type, scene }: { type: ObjectType; scene: Scene }) {
  const { color, floors, ranges, number, plaque } = routes[type];
  const yard = scene === "yard";
  return (
    <svg viewBox="0 0 1200 800" aria-hidden="true">
      {scene === "lobby" && (
        <Plate x={64} y={128} w={374} h={418} color={color}>
          <text x="30" y="69" fontSize="39">Podlaží</text>
          <path d="M30 98H344M30 200H344M30 302H344" stroke="currentColor" color="#f0e5d6" strokeOpacity=".6" strokeWidth="2" />
          {floors.map((name, i) => (
            <g key={i} transform={`translate(30 ${354 - i * 102})`}>
              <text y="20" fontSize="62" fill="#ffc28e">{i}</text>
              <text x="63" y="11" fontSize="33">{name}</text>
            </g>
          ))}
        </Plate>
      )}
      {scene === "lift" && <>
        <Plate x={113} y={222} w={260} h={195} color={color}>
          <text x="28" y="103" fontSize="104">0</text>
          <text x="30" y="157" fontSize="39">Přízemí</text>
          <Arrow x={196} y={69} angle={0} />
        </Plate>
        <Plate x={503} y={87} w={194} h={83} color={color}>
          <text x="33" y="55" fontSize="33">Výtah</text>
          <path d="M148 58V24m-12 12 12-12 12 12" fill="none" stroke="#ffc28e" strokeWidth="5" />
        </Plate>
        <Plate x={813} y={218} w={316} h={206} color={color}>
          {floors.map((name, i) => <g key={i} transform={`translate(27 ${170 - i * 60})`}>
            <text fontSize="40" fill="#ffc28e">{i}</text>
            <text x="46" y="-2" fontSize="29">{name}</text>
          </g>)}
        </Plate>
      </>}
      {(scene === "turn" || yard) && (
        <g transform={yard ? "translate(119 40) scale(.8)" : undefined}>
          <Plate x={367} y={268} w={466} h={yard ? 188 : 232} color={color}>
            <path d={yard ? "M30 94H436" : "M30 116H436"} stroke="#fff9ee" strokeOpacity=".45" strokeWidth="2" />
            <Arrow x={69} y={yard ? 49 : 61} angle={180} />
            <text x={129} y={yard ? 70 : 83} fontSize="65">{ranges[0]}</text>
            <text x={335} textAnchor="end" y={yard ? 164 : 193} fontSize="65">{ranges[1]}</text>
            <Arrow x={394} y={yard ? 142 : 171} angle={0} />
          </Plate>
        </g>
      )}
      {scene === "door" && <>
        <text fill={color} x={397} y={307} textAnchor="middle" fontSize="114" fontWeight="700">{number}</text>
        <Plate x={678} y={230} w={350} h={174} color={color}>
          <text x="29" y="84" fontSize="82">{number}</text>
          <text x="30" y="137" fontSize="32">{plaque}</text>
        </Plate>
      </>}
      {scene === "gate" && (
        <Plate x={47} y={280} w={412} h={255} color={color}>
          <text x="26" y="66" fontSize="41">Plán areálu</text>
          <path stroke="#eee5cd" strokeWidth="9" fill="none" d="M114 222v-49H49v-28M114 173h65v-28" />
          <circle cx="114" cy="222" r="10" fill="#fea767"/>
          <path fill="#ffe2c4" d="M24 89h51v59H24zM153 89h51v59h-51z"/>
          <g fontSize="39" textAnchor="middle" fill={color}><text x="50" y="132">B</text><text x="178" y="132">A</text></g>
          <text x="234" y="116" fontSize="31">A  Příjem</text>
          <text x="234" y="180" fontSize="31">B  Výdej</text>
        </Plate>
      )}
      {scene === "hall" && (
        <Plate x={403} y={109} w={646} h={140} color={color}>
          <text x="36" y="107" fill="#ffc28e" fontSize="102">B</text>
          <path d="M138 22v96" stroke="#fbf8eb" strokeWidth="2" />
          <text x="172" y="96" fontSize="78">Výdej zboží</text>
        </Plate>
      )}
    </svg>
  );
}
