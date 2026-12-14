import type { ReactNode } from 'react';
import type { ShopIconKey } from '@/lib/shop';

/**
 * Soft 3D "clay toy" product icons, drawn in SVG.
 * Placeholder art — swap for Gemini renders later (same square slot).
 */

type Palette = { light: string; base: string; dark: string };

const PALETTES: Record<ShopIconKey, Palette> = {
  tapgo: { light: '#9eeeff', base: '#22c3e6', dark: '#0a6f88' },
  getfound: { light: '#ff8f84', base: '#ea4335', dark: '#a52714' }, // Google Maps red
  glowup: { light: '#ffb0cf', base: '#d62976', dark: '#962fbf' }, // Instagram pink → purple
  shield: { light: '#a9f5d6', base: '#34d399', dark: '#0d7a55' },
  landing: { light: '#c3dcff', base: '#60a5fa', dark: '#2253b8' },
  quickfix: { light: '#ffc99a', base: '#ff8a3d', dark: '#b4440f' },
};

function Clay({ id, scope, children }: { id: ShopIconKey; scope: string; children: (fill: string, g: string) => ReactNode }) {
  const p = PALETTES[id];
  const g = `clay-${scope}-${id}`;
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id={`${g}-body`} cx="32%" cy="26%" r="80%">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="55%" stopColor={p.base} />
          <stop offset="100%" stopColor={p.dark} />
        </radialGradient>
        <filter id={`${g}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        <filter id={`${g}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>
      {/* Ground shadow */}
      <ellipse cx="60" cy="110" rx="34" ry="6" fill="#000" opacity="0.28" filter={`url(#${g}-blur)`} />
      {children(`url(#${g}-body)`, g)}
    </svg>
  );
}

/** Glossy specular highlight, reused by every icon. */
function Gloss({ g, cx, cy, rx, ry }: { g: string; cx: number; cy: number; rx: number; ry: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" opacity="0.32" filter={`url(#${g}-soft)`} transform={`rotate(-25 ${cx} ${cy})`} />;
}

function TapGo({ scope }: { scope: string }) {
  return (
    <Clay id="tapgo" scope={scope}>
      {(fill, g) => (
        <>
          <rect x="30" y="12" width="54" height="90" rx="15" fill={fill} />
          {/* Blank glass screen — no fake UI on the front */}
          <rect x="37" y="22" width="40" height="66" rx="8" fill="#0d3442" />
          <path d="M37 52 L77 30 L77 40 L37 62 Z" fill="#ffffff" opacity="0.06" />
          <g fill="none" stroke="#eafcff" strokeWidth="4.5" strokeLinecap="round">
            <path d="M92 30a14 14 0 0 1 0 22" opacity="0.95" />
            <path d="M100 22a26 26 0 0 1 0 38" opacity="0.6" />
          </g>
          <Gloss g={g} cx={42} cy={22} rx={9} ry={4} />
        </>
      )}
    </Clay>
  );
}

function GetFound({ scope }: { scope: string }) {
  return (
    <Clay id="getfound" scope={scope}>
      {(fill, g) => (
        <>
          <path d="M60 10c-21 0-36 15.5-36 34.5C24 70 60 104 60 104s36-34 36-59.5C96 25.5 81 10 60 10z" fill={fill} />
          {/* Maps-style pin: our own drawing in Google's colours, not Google's logo */}
          <circle cx="60" cy="44" r="13" fill="#8c1d12" />
          <Gloss g={g} cx={40} cy={26} rx={10} ry={4.5} />
        </>
      )}
    </Clay>
  );
}

function GlowUp({ scope }: { scope: string }) {
  return (
    <Clay id="glowup" scope={scope}>
      {(fill, g) => (
        <>
          <rect x="38" y="26" width="30" height="16" rx="7" fill={fill} />
          <rect x="14" y="36" width="88" height="64" rx="20" fill={fill} />
          <circle cx="58" cy="68" r="22" fill="#4a1550" />
          <circle cx="58" cy="68" r="15" fill="#23324a" />
          <circle cx="53" cy="62" r="5" fill="#fff" opacity="0.75" />
          <circle cx="88" cy="50" r="4" fill="#fff3c4" />
          <g fill="#fff3c4">
            <path d="M100 14l2.6 6.4 6.4 2.6-6.4 2.6-2.6 6.4-2.6-6.4-6.4-2.6 6.4-2.6z" />
            <path d="M112 34l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" opacity="0.8" />
          </g>
          <Gloss g={g} cx={30} cy={45} rx={10} ry={4} />
        </>
      )}
    </Clay>
  );
}

function Shield({ scope }: { scope: string }) {
  return (
    <Clay id="shield" scope={scope}>
      {(fill, g) => (
        <>
          <path d="M60 10l38 13v31c0 27-18 45-38 52-20-7-38-25-38-52V23z" fill={fill} />
          <path d="M42 56l12 12 24-26" fill="none" stroke="#f0fff9" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <Gloss g={g} cx={38} cy={26} rx={10} ry={4.5} />
        </>
      )}
    </Clay>
  );
}

function Landing({ scope }: { scope: string }) {
  return (
    <Clay id="landing" scope={scope}>
      {(fill, g) => (
        <>
          <rect x="12" y="18" width="94" height="78" rx="17" fill={fill} />
          <rect x="20" y="36" width="78" height="52" rx="8" fill="#eef5ff" />
          <g fill="#eef5ff">
            <circle cx="25" cy="27" r="3" />
            <circle cx="34" cy="27" r="3" />
            <circle cx="43" cy="27" r="3" />
          </g>
          <rect x="27" y="44" width="40" height="7" rx="3.5" fill="#2253b8" />
          <rect x="27" y="56" width="56" height="5" rx="2.5" fill="#a9c6f5" />
          <rect x="27" y="70" width="28" height="10" rx="5" fill="#ff7a6b" />
          <path d="M82 66l22 9-9.5 3.5L99 88l-5 3-4.5-9.5L83 88z" fill="#fff" stroke="#1e2530" strokeWidth="2.5" strokeLinejoin="round" />
          <Gloss g={g} cx={28} cy={22} rx={10} ry={3.5} />
        </>
      )}
    </Clay>
  );
}

function QuickFix({ scope }: { scope: string }) {
  return (
    <Clay id="quickfix" scope={scope}>
      {(fill, g) => (
        <>
          <circle cx="60" cy="58" r="44" fill={fill} />
          {/* Lightning bolt: fast fix */}
          <path d="M66 22L38 64h20l-6 34 30-46H62z" fill="#fff6ee" stroke="#b4440f" strokeWidth="2.5" strokeLinejoin="round" />
          <Gloss g={g} cx={42} cy={30} rx={12} ry={4.5} />
        </>
      )}
    </Clay>
  );
}

const ICONS: Record<ShopIconKey, (p: { scope: string }) => ReactNode> = {
  tapgo: TapGo,
  getfound: GetFound,
  glowup: GlowUp,
  shield: Shield,
  landing: Landing,
  quickfix: QuickFix,
};

/** `scope` keeps SVG gradient/filter ids unique when the same icon renders more than once. */
export default function ShopIcon({ icon, scope }: { icon: ShopIconKey; scope: string }) {
  const Icon = ICONS[icon];
  return <Icon scope={scope} />;
}
