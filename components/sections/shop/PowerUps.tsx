import AskWhatsApp from '@/components/order/AskWhatsApp';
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

/** Small flat coin with a line glyph. */
export function ClayCoin({ glyph, accent, size = 44 }: { glyph: PowerUpGlyph; accent: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="shop-icon relative inline-flex items-center justify-center shrink-0"
      style={{
        width: size, height: size, borderRadius: '28%',
        background: accent,
        boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
      }}
    >
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d={GLYPHS[glyph]} />
      </svg>
    </span>
  );
}

/** Power-up card: compact on phones (2-up), full size from md (4-up). The whole card links to its Stripe checkout. */
export function PowerUpCard({ item }: { item: PowerUp }) {
  const monthly = item.price.endsWith('/mo');
  return (
    <div
      className="shop-card group relative h-full flex flex-col gap-3 p-3.5 rounded-[14px] md:p-[18px] md:rounded-2xl transition-[transform,border-color] duration-500 hover:-translate-y-0.5"
      style={{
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
        <span className="md:hidden"><ClayCoin glyph={item.glyph} accent={item.accent} size={32} /></span>
        <span className="hidden md:inline-flex"><ClayCoin glyph={item.glyph} accent={item.accent} size={38} /></span>
        <span
          className="font-bold tracking-[-0.01em] text-[#f4f3f0] whitespace-nowrap rounded-full text-[12px] px-2 py-[3px] md:text-[13px] md:px-2.5 md:py-1"
          style={{ background: 'rgba(244,243,240,0.08)', border: '1px solid rgba(244,243,240,0.14)' }}
        >
          {item.price}
        </span>
      </div>
      <div>
        <div className="font-bold text-[#f4f3f0] leading-[1.25] mb-1 text-[13px] md:text-[15px]">
          {item.label}
        </div>
        <p className="font-light leading-[1.5] text-[11.5px] md:text-[12.5px] text-[rgba(244,243,240,0.55)]">
          {item.description}
        </p>
      </div>
      <div className="mt-auto flex items-center justify-between gap-2">
        {/* The ::after overlay makes the whole card open checkout; the WhatsApp button sits above it. */}
        <a
          href={item.stripeUrl}
          aria-label={`${monthly ? 'Subscribe to' : 'Buy'} ${item.label} for ${item.price}, pay securely with Stripe`}
          className="inline-flex items-center gap-1.5 font-semibold no-underline text-[12px] md:text-[13px] text-[#0891b2] group-hover:text-[#22c3e6] transition-colors after:absolute after:inset-0 after:content-['']"
        >
          {monthly ? 'Subscribe' : 'Buy'}
          <svg width="11" height="11" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
        <AskWhatsApp product={item.label} size={28} />
      </div>
    </div>
  );
}
