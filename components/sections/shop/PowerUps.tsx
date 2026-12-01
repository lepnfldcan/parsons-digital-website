import type { PowerUp, PowerUpGlyph } from '@/lib/shop';

const GLYPHS: Record<PowerUpGlyph, string> = {
  voice: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v3',
  chat: 'M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-8l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z',
  pin: 'M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  calendar: 'M5 6h14v13H5zM5 10h14M9 3v4M15 3v4',
  chart: 'M4 19h16M7 16v-4M12 16V8M17 16v-7',
  signal: 'M4 15a11 11 0 0 1 16 0M7 18a7 7 0 0 1 10 0M12 21h.01M1 12a15 15 0 0 1 22 0',
  wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',
  bubbles: 'M8 15a5 5 0 1 1 3.6-8.5M10 10h9a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2l-3-2h-5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z',
};

/** Small glossy clay coin with a line glyph — matches the shop's toy icons. */
export function ClayCoin({ glyph, accent, size = 44 }: { glyph: PowerUpGlyph; accent: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="shop-icon relative inline-flex items-center justify-center shrink-0"
      style={{
        width: size, height: size, borderRadius: '28%',
        background: `radial-gradient(circle at 32% 26%, #ffffff66 0%, ${accent} 45%, ${accent} 70%, #00000040 140%)`,
        boxShadow: `0 6px 14px rgba(0,0,0,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)`,
      }}
    >
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d={GLYPHS[glyph]} />
      </svg>
    </span>
  );
}

export function PowerUpCard({ item, compact = false }: { item: PowerUp; compact?: boolean }) {
  return (
    <div
      className="shop-card group relative h-full flex flex-col gap-3 transition-[transform,border-color] duration-500 hover:-translate-y-0.5"
      style={{
        padding: compact ? '14px' : '18px',
        borderRadius: compact ? '14px' : '16px',
        background: 'rgba(244,243,240,0.035)',
        border: '1px solid rgba(244,243,240,0.08)',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ borderRadius: 'inherit', boxShadow: `inset 0 0 0 1px ${item.accent}40` }}
      />
      <div className="flex items-start justify-between gap-3">
        <ClayCoin glyph={item.glyph} accent={item.accent} size={compact ? 32 : 38} />
        <span
          className="font-bold tracking-[-0.01em] text-[#f4f3f0]"
          style={{
            fontSize: compact ? '12px' : '13px', padding: compact ? '3px 8px' : '4px 10px', borderRadius: '9999px',
            background: 'rgba(244,243,240,0.08)', border: '1px solid rgba(244,243,240,0.14)', whiteSpace: 'nowrap',
          }}
        >
          {item.price}
        </span>
      </div>
      <div>
        <div className="font-bold text-[#f4f3f0] leading-[1.25]" style={{ fontSize: compact ? '13px' : '15px', marginBottom: '4px' }}>
          {item.label}
        </div>
        <p className="font-light leading-[1.5]" style={{ fontSize: compact ? '11.5px' : '12.5px', color: 'rgba(244,243,240,0.55)' }}>
          {item.description}
        </p>
      </div>
    </div>
  );
}
