/** Small cartoon laptop that finishes the hero headline on phones; the z's act out "while you sleep". */
export default function HeroLaptop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true" className={`overflow-visible ${className}`}>
      <defs>
        <radialGradient id="hl-body" cx="30%" cy="10%" r="100%">
          <stop offset="0%" stopColor="#9eeeff" />
          <stop offset="45%" stopColor="#22c3e6" />
          <stop offset="100%" stopColor="#0a6f88" />
        </radialGradient>
      </defs>
      <rect x="6" y="9" width="36" height="25" rx="4" fill="url(#hl-body)" />
      <rect x="9" y="12" width="30" height="19" rx="2" fill="#10242c" />
      <rect x="12" y="16" width="15" height="3" rx="1.5" fill="#f4f3f0" />
      <rect x="12" y="21" width="11" height="3" rx="1.5" fill="#f4f3f0" opacity="0.5" />
      <rect x="12" y="26" width="9" height="3" rx="1.5" fill="#ff8a3d" />
      <path d="M1 34h46c0 3-2 5-5 5H6c-3 0-5-2-5-5z" fill="url(#hl-body)" />
      <g fill="#f5b544" fontWeight="800">
        <text x="36" y="7" fontSize="10">z</text>
        <text x="43" y="1" fontSize="7">z</text>
      </g>
    </svg>
  );
}
