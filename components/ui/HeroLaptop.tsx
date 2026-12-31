/**
 * Cartoon "clay" laptop at the top of the hero on phones, in the style of the shop icons.
 * The moon and the booking pop-up act out the headline: the site works while you sleep.
 */
export default function HeroLaptop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 210" role="img" aria-label="Illustration of a laptop taking a new booking overnight" className={`overflow-visible ${className}`}>
      <defs>
        <radialGradient id="hl-body" cx="30%" cy="10%" r="100%">
          <stop offset="0%" stopColor="#9eeeff" />
          <stop offset="45%" stopColor="#22c3e6" />
          <stop offset="100%" stopColor="#0a6f88" />
        </radialGradient>
        <radialGradient id="hl-moon" cx="32%" cy="26%" r="85%">
          <stop offset="0%" stopColor="#ffe7b0" />
          <stop offset="100%" stopColor="#f5b544" />
        </radialGradient>
        <filter id="hl-blur" x="-50%" y="-100%" width="200%" height="300%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <ellipse cx="156" cy="200" rx="128" ry="8" fill="#000" opacity="0.32" filter="url(#hl-blur)" />

      {/* Lid and screen with a generic website */}
      <rect x="48" y="30" width="216" height="142" rx="16" fill="url(#hl-body)" />
      <rect x="58" y="40" width="196" height="120" rx="8" fill="#10242c" />
      <circle cx="68" cy="50" r="2.5" fill="#ff7a6b" />
      <circle cx="77" cy="50" r="2.5" fill="#f5b544" />
      <circle cx="86" cy="50" r="2.5" fill="#34d399" />
      <rect x="68" y="68" width="88" height="10" rx="5" fill="#f4f3f0" />
      <rect x="68" y="84" width="66" height="10" rx="5" fill="#f4f3f0" />
      <rect x="68" y="103" width="80" height="5" rx="2.5" fill="#f4f3f0" opacity="0.35" />
      <rect x="68" y="113" width="62" height="5" rx="2.5" fill="#f4f3f0" opacity="0.35" />
      <rect x="68" y="128" width="50" height="17" rx="8.5" fill="#ff8a3d" />
      <rect x="170" y="62" width="74" height="86" rx="10" fill="#22c3e6" opacity="0.22" />
      <circle cx="207" cy="94" r="15" fill="#9eeeff" opacity="0.8" />
      <path d="M180 148c3-22 14-31 27-31s24 9 27 31z" fill="#9eeeff" opacity="0.55" />

      {/* Base and gloss */}
      <path d="M22 172h268c0 12-9 19-22 19H44c-13 0-22-7-22-19z" fill="url(#hl-body)" />
      <rect x="132" y="172" width="48" height="6" rx="3" fill="#0a6f88" />
      <ellipse cx="84" cy="35" rx="22" ry="2.6" fill="#fff" opacity="0.5" />

      {/* Moon and sleep */}
      <path d="M44 8a24 24 0 1 0 22 34A19 19 0 0 1 44 8z" fill="url(#hl-moon)" />
      <g fill="#f4f3f0" fontWeight="800">
        <text x="72" y="22" fontSize="14" opacity="0.85">z</text>
        <text x="84" y="11" fontSize="10" opacity="0.6">z</text>
      </g>

      {/* Booking pop-up: bottom right, clear of the Lelebot tip */}
      <g transform="translate(0 118)">
        <g className="shop-idle">
          <rect x="190" y="6" width="128" height="44" rx="13" fill="#f4f3f0" />
          <circle cx="212" cy="28" r="11" fill="#34d399" />
          <path d="M206.5 28.5l4 4 7-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="230" y="26" fontSize="11.5" fontWeight="800" fill="#1e2530">New booking</text>
          <text x="230" y="40" fontSize="10" fill="#667080">2:14 am</text>
        </g>
      </g>
    </svg>
  );
}
