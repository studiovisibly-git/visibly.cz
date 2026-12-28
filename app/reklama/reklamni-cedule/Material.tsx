import s from "./Sign.module.css";

const shape = "M14 54L139 15L232 47L107 88Z";
const mounts = [[37,54],[107,80],[139,23],[210,47]];
const edge = "M14 54L107 88L232 47V53L107 94L14 60Z";

/** Řezy ve stejném úhlu. Tloušťky jsou zvětšené, aby byly vidět vrstvy a průhled. */
export function Material({ kind }: { kind: "dibond" | "pvc" | "plexi" }) {
  const metal = kind === "dibond";
  const glass = kind === "plexi";
  const id = "board-" + kind;
  return (
    <svg className={s.section} viewBox="0 -8 250 145" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2=".95" y2=".3">
          <stop stopColor={metal ? "#a5a29b" : glass ? "#bdd2d2" : "#ebeae5"} />
          <stop offset=".45" stopColor="#fff" />
          <stop offset=".72" stopColor={metal ? "#c4c3bf" : glass ? "#dbeeed" : "#fff"} />
          <stop offset="1" stopColor={metal ? "#a29e97" : "#eeeee9"} />
        </linearGradient>
        <linearGradient id={id + "-edge"}>
          <stop stopColor="#858681" /><stop offset=".425" stopColor="#adaba7"/>
          <stop offset=".428" stopColor="#555652"/><stop offset="1" stopColor="#a8a8a1" />
        </linearGradient>
      </defs>
      <path d={shape} transform="translate(-8 33)" fill="currentColor" opacity=".09" />
      {metal && <>
        <g transform="translate(0 29)">
          <path d={edge} fill={`url(#${id}-edge)`} />
          <path d={shape} fill={`url(#${id})`} stroke="#9e9e9e" strokeWidth=".7" />
        </g>
        <g transform="translate(0 15)">
          <path d={edge} fill="#111" />
          <path d={shape} fill="#36393a" stroke="#525252" />
        </g>
      </>}
      {glass && <>
        <g fill="#898c88">
          {mounts.map(([x,y]) =>
            <path key={x} transform={`translate(${x} ${y})`} d="M-5 0H5V30a5 2 0 0 1 -10 0Z" fill={`url(#${id}-edge)`} />)}
        </g>
        <path d="M38 99L49 94L164 57L193 66L73 108Z" fill="#db7248" />
      </>}
      <g className={metal ? s.lid : undefined} transform={kind === "pvc" ? "translate(0 17)" : undefined}>
        <path d={kind === "pvc" ? "M14 54L107 88L232 47V61L107 102L14 68Z" : edge}
          fill={glass ? "#799697" : `url(#${id}-edge)`} opacity={glass ? .67 : 1} />
        <path d={shape} fill={`url(#${id})`} fillOpacity={glass ? .48 : 1} stroke={glass ? "#89a7a9" : "#acaea9"} strokeWidth=".8" />
        {glass && <>
          <path d="M90 31L134 79L154 72L110 25ZM117 22L162 70L168 68L123 20Z" fill="#fff" opacity=".6"/>
          {mounts.map(([cx,cy]) => <ellipse key={cx} cx={cx} cy={cy} rx="6" ry="3" fill={`url(#${id})`} stroke="#657172"/>)}
        </>}
      </g>
    </svg>
  );
}
