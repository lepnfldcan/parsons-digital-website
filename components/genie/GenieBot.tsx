/** Small glowing robot drawn in SVG. Placeholder character — swap freely. */
export default function GenieBot({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="overflow-visible">
      <defs>
        <radialGradient id="genie-head" cx="35%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#5a6375" />
          <stop offset="55%" stopColor="#2b3240" />
          <stop offset="100%" stopColor="#161b23" />
        </radialGradient>
        <linearGradient id="genie-visor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1218" />
          <stop offset="100%" stopColor="#05080b" />
        </linearGradient>
        <filter id="genie-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* Antenna */}
      <line x1="32" y1="9" x2="32" y2="16" stroke="#7a8494" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="7" r="3.2" fill="#22c3e6" filter="url(#genie-glow)" />
      {/* Ears */}
      <rect x="6" y="28" width="6" height="12" rx="3" fill="#3a4252" />
      <rect x="52" y="28" width="6" height="12" rx="3" fill="#3a4252" />
      {/* Head */}
      <rect x="10" y="15" width="44" height="38" rx="15" fill="url(#genie-head)" stroke="rgba(244,243,240,0.14)" strokeWidth="1" />
      {/* Visor */}
      <rect x="16" y="24" width="32" height="18" rx="9" fill="url(#genie-visor)" />
      {/* Eyes */}
      <g fill="#22c3e6" filter="url(#genie-glow)">
        <rect x="22.5" y="29" width="5" height="8" rx="2.5" />
        <rect x="36.5" y="29" width="5" height="8" rx="2.5" />
      </g>
      {/* Smile */}
      <path d="M27 47.5q5 3 10 0" stroke="#22c3e6" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
      {/* Gloss */}
      <ellipse cx="22" cy="19.5" rx="7" ry="2.4" fill="#fff" opacity="0.18" transform="rotate(-12 22 19.5)" />
    </svg>
  );
}
