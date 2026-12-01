import type { ShopItem } from '@/lib/shop';
import OrderLink from '@/components/order/OrderButton';

/** Mini live-style demo for The Tap & Go: a contact page on a phone + its QR code. */
function TapGoDemo() {
  return (
    <div className="flex items-center justify-center gap-4 mt-4 mb-6" aria-hidden="true">
      <div style={{ width: '112px', borderRadius: '20px', padding: '4px', background: '#0b0d10', boxShadow: '0 12px 30px rgba(0,0,0,0.45)' }}>
        <div style={{ borderRadius: '16px', background: '#f4f3f0', padding: '14px 10px 12px', textAlign: 'center' }}>
          <div style={{ width: '34px', height: '34px', borderRadius: '9999px', margin: '0 auto 6px', background: 'linear-gradient(135deg,#22c3e6,#0891b2)' }} />
          <div style={{ fontSize: '9px', fontWeight: 800, color: '#1e2530' }}>Your Business</div>
          <div style={{ fontSize: '7px', color: '#7a8494', marginBottom: '8px' }}>Tap below to save</div>
          {['Save contact', 'WhatsApp', 'Book now'].map((b, i) => (
            <div key={b} style={{ fontSize: '7.5px', fontWeight: 700, padding: '5px 0', borderRadius: '6px', marginTop: '4px', color: i === 0 ? '#fff' : '#1e2530', background: i === 0 ? '#0891b2' : 'rgba(30,37,48,0.08)' }}>{b}</div>
          ))}
        </div>
      </div>
      <svg width="72" height="72" viewBox="0 0 21 21" style={{ borderRadius: '10px', background: '#f4f3f0', padding: '6px' }}>
        <g fill="#1e2530">
          <path d="M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2z" fillRule="evenodd" />
          <path d="M9 0h1v2H9zM11 1h2v1h-2zM9 3h3v1H9zM8 5h2v2H8zM11 5h1v3h-1zM9 9h2v1H9zM13 9h2v2h-2zM8 11h1v2H8zM10 11h3v1h-3zM16 9h3v1h-3zM18 11h3v2h-3zM14 13h2v2h-2zM9 14h2v2H9zM12 15h1v3h-1zM15 16h3v1h-3zM9 18h2v3H9zM14 18h1v3h-1zM17 18h4v1h-4zM19 20h2v1h-2z" />
        </g>
      </svg>
    </div>
  );
}

const STEPS = ['Pick it', 'Message me', 'Done in ~48h'];

export default function TileBack({ item, compact, onBack }: { item: ShopItem; compact: boolean; onBack: () => void }) {
  const parts = item.backPoints ?? item.includes ?? item.tagline.replace(/\.$/, '').split(/\s\+\s|,\s/);
  return (
    <div
      className="min-h-full flex flex-col"
      style={{
        borderRadius: compact ? '16px' : '20px', padding: compact ? '14px' : '22px',
        background: `linear-gradient(165deg, ${item.accent}26 0%, rgba(30,37,48,0.96) 55%)`,
        border: `1px solid ${item.accent}55`,
      }}
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <div>
          <div className="text-[10px] font-semibold tracking-[0.16em] uppercase" style={{ color: item.accent }}>How it works</div>
          <div className="font-extrabold text-[#f4f3f0] tracking-[-0.02em] leading-[1.2]" style={{ fontSize: compact ? '14px' : '18px' }}>{item.name}</div>
        </div>
        <button
          type="button"
          onClick={onBack}
          aria-label={`Flip ${item.name} back`}
          className="shrink-0 inline-flex items-center justify-center rounded-full text-[#f4f3f0] hover:bg-[rgba(244,243,240,0.12)] transition-colors"
          style={{ width: '30px', height: '30px', border: '1px solid rgba(244,243,240,0.15)' }}
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>

      {item.icon === 'tapgo' && !compact && <TapGoDemo />}

      <ul className="flex flex-col gap-2 mt-3 mb-4">
        {parts.map((p) => (
          <li key={p} className="flex items-start gap-2 leading-[1.4]" style={{ fontSize: compact ? '11.5px' : '13px', color: 'rgba(244,243,240,0.85)' }}>
            <span aria-hidden="true" style={{ color: item.accent, fontWeight: 800 }}>✓</span>
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </li>
        ))}
      </ul>

      {!compact && (
        <div className="flex items-center gap-1.5 flex-wrap mb-6">
          {STEPS.map((s, i) => (
            <span key={s} className="inline-flex items-center gap-1.5 text-[11px] text-[#7a8494]">
              <span className="inline-flex items-center justify-center rounded-full text-[10px] font-bold text-[#1e2530]" style={{ width: '16px', height: '16px', background: item.accent }}>{i + 1}</span>
              {s}
              {i < STEPS.length - 1 && <span aria-hidden="true">→</span>}
            </span>
          ))}
        </div>
      )}

      <OrderLink
        item={item}
        className="mt-auto self-start inline-flex items-center gap-2 font-semibold text-white no-underline bg-[#0891b2] hover:bg-[#0779a0] transition-colors"
        style={{ padding: compact ? '7px 12px' : '10px 18px', fontSize: compact ? '12px' : '13px', borderRadius: '8px' }}
      >
        Order · {item.price}
      </OrderLink>
    </div>
  );
}
