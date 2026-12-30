import { useId } from 'react';

/** Taça ladeada por ramos de louro. Cada cópia na folha articulada tem seus próprios degradês. */
export default function GoldenCup() {
  const id = useId();
  const gold = `url(#${id}-gold)`;
  const shade = `url(#${id}-shade)`;
  return (
    <svg aria-hidden="true" viewBox="0 0 300 210" className="podium-cup mx-auto max-w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}-gold`}>
          <stop stopColor="#8e4b09" /><stop offset=".14" stopColor="#e6a636" />
          <stop offset=".32" stopColor="#fff4ad" /><stop offset=".48" stopColor="#ffe17c" />
          <stop offset=".69" stopColor="#dfa132" /><stop offset=".85" stopColor="#b46c13" />
          <stop offset="1" stopColor="#ffdf7c" />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x2="0" y2="1">
          <stop stopColor="#ffea9b" /><stop offset=".55" stopColor="#dc971f" /><stop offset="1" stopColor="#894306" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".45">
        {Array.from({ length: 36 }, (_, i) => (
          <path key={i} transform={`rotate(${10 * i} 150 104)`} d={`M150 28V${i % 2 ? 17 : 6}`} />
        ))}
      </g>
      {[false, true].map(reverse => (
        <g key={String(reverse)} transform={reverse ? 'translate(300 0) scale(-1 1)' : undefined}>
          <g fill="currentColor">
            <path d="M114 194Q11 155 43 40Q15 155 114 191Z" />
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} transform={`rotate(${-10 * i} 150 87)`} d="M34 88Q16 81 19 60Q34 68 34 88M36 92Q34 72 51 65Q50 84 36 92" />
            ))}
          </g>
          <path d="M103 54H79C70 54 80 107 121 110" fill="none" stroke="#935314" strokeWidth="11" />
          <path d="M103 53H79C70 53 80 106 121 109" fill="none" stroke={shade} strokeWidth="8" />
        </g>
      ))}
      <g fill={gold} stroke="#905013" strokeWidth="1.25">
        <path d="M140 121Q150 145 123 157H177Q150 145 160 121Z" />
        <rect x="136" y="127" width="28" height="8" rx="4" />
        <path d="M96 42H204Q201 117 150 129Q99 117 96 42Z" />
        <rect x="92" y="36" width="116" height="10" rx="5" />
        <path d="M97 52H203M108 92Q149 153 192 92" fill="none" opacity=".4" />
        <circle cx="150" cy="79" r="24" fill={shade} />
        <circle cx="150" cy="79" r="20" fill={gold} />
        <path d="M150 63L154 74L166 74L156 82L160 94L150 87L140 94L144 82L134 74L146 74Z" fill="#97530d" stroke="none" />
        <rect x="119" y="155" width="62" height="8" rx="4" />
        <path d="M117 163H183L189 184H111Z" fill="#512e1a" />
        <rect x="127" y="167" width="46" height="13" rx="2" />
        <rect x="106" y="183" width="88" height="8" rx="3" />
      </g>
      <path fill="#fff8ce" d="M111 22L114 35L127 38L114 41L111 54L108 41L95 38L108 35Z" />
    </svg>
  );
}
