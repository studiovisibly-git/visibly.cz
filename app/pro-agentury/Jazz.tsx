export function Jazz({ label = "Opava", blue = false }: { label?: string; blue?: boolean }) {
  const ink = "#161615";
  const cream = "#fff4d8";
  return (
    <g fill={ink}>
      <path d="M0 0H600V200H0Z" fill={blue ? "#41b5f1" : "#ff491d"} />
      <path d="M51 23H78V108Q78 139 45 139Q14 139 14 111V92H40V110Q40 117 45 117Q51 117 51 108Z
        M81 137L102 23H139L160 137H132L129 117H110L107 137ZM113 96H126L119 48Z
        M164 23H233V45L193 114H233V137H161V114L202 46H164Z
        M241 23H310V45L270 114H310V137H238V114L279 46H241Z" fillRule="evenodd" />
      <text x="15" y="178" fontSize={Math.min(36, 335 / label.length)} fontWeight="900" letterSpacing="-1">{label.toLocaleUpperCase("cs")}</text>
      <g>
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
