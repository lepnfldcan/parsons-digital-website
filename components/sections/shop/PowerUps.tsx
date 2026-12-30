import AskWhatsApp, { askLink } from '@/components/order/AskWhatsApp';
import { payHref } from '@/lib/pay';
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

/** Power-up row: coin, name + one-line description, price, Buy. The whole row opens the checkout. */
export function PowerUpRow({ item }: { item: PowerUp }) {
  const monthly = item.price.endsWith('/mo');
  // The after: overlay makes the whole row clickable.
  const title = "block font-semibold text-[14px] md:text-[15px] text-[#f4f3f0] no-underline leading-[1.3] group-hover:text-[#22c3e6] transition-colors after:absolute after:inset-0 after:content-['']";
  return (
    <li className="group relative flex items-center gap-3.5 py-3.5 md:py-4 border-b border-[rgba(244,243,240,0.07)] last:border-b-0">
      <ClayCoin glyph={item.glyph} accent={item.accent} size={30} />
      <div className="flex-1 min-w-0">
        {item.pay ? (
          <a href={payHref(item.pay)} rel="nofollow" className={title} aria-label={`${monthly ? 'Subscribe to' : 'Buy'} ${item.label} for ${item.price}, pay securely with Stripe`}>
            {item.label}
          </a>
        ) : (
          <a href={askLink(item.label)} aria-label={`Ask about ${item.label} on WhatsApp`} className={title}>
            {item.label}
          </a>
        )}
        <p className="text-[12px] md:text-[12.5px] font-light leading-[1.45] text-[rgba(244,243,240,0.5)] truncate md:whitespace-normal">{item.description}</p>
      </div>
      <span className="shrink-0 text-[13.5px] md:text-[14px] font-bold text-[#f4f3f0] whitespace-nowrap">
        {item.price}
        {item.regularPrice && (
          <span className="ml-1.5 text-[12px] font-medium text-[#7a8494] line-through"><span className="sr-only">Regular price </span>{item.regularPrice}</span>
        )}
      </span>
      <span aria-hidden="true" className="hidden md:inline-flex shrink-0 items-center gap-1 text-[12.5px] font-semibold text-[#0891b2] group-hover:text-[#22c3e6] transition-colors">
        {monthly ? 'Subscribe' : 'Buy'}
        <svg width="11" height="11" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      <AskWhatsApp product={item.label} size={28} />
      <svg aria-hidden="true" className="md:hidden shrink-0 -ml-1 text-[rgba(244,243,240,0.35)]" width="8" height="12" viewBox="0 0 8 12" fill="none"><path d="M2 2l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </li>
  );
}
