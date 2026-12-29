// Stejný motiv ve výloze i v náhledu rozměrů fólie.
export function CoffeePrint() {
  return (
    <svg viewBox="0 0 300 400" fill="#162997" focusable="false">
      <rect width="300" height="400" fill="#ffeb87" />
      <g fontSize="83" fontWeight="700" letterSpacing="-5">
        <text x="22" y="90">Káva</text>
        <text x="22" y="158" fontSize="71">s sebou.</text>
      </g>
      <circle cx="245" cy="61" r="26" fill="#ff5626" />
      <path d="M38 228h184a92 92 0 0 1-184 0ZM30 330h200q0 26-40 26H70q-40 0-40-26Z"/>
      <ellipse cx="130" cy="228" rx="92" ry="24"/>
      <ellipse cx="130" cy="229" rx="80" ry="16" fill="#ffeb87"/>
      <path d="M210 238C290 193 274 295 194 290" stroke="#162997" strokeWidth="17" fill="none"/>
    </svg>
  );
}
