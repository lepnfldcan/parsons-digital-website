import type { ShopItem } from '@/lib/shop';
import Image from 'next/image';
import OrderLink from '@/components/order/OrderButton';

/** Mini demo for The Tap & Go: a contact page on a phone + a real client QR code (Serein Studio). */
const COPPER = '#c67a62';
function TapGoDemo() {
  return (
    <div className="flex-1 flex items-center justify-center gap-5 py-5" aria-hidden="true">
      <div style={{ width: '104px', borderRadius: '18px', padding: '3px', background: '#0b0d10', boxShadow: '0 14px 30px rgba(0,0,0,0.4), 0 0 0 1px rgba(244,243,240,0.08)' }}>
        <div style={{ borderRadius: '15px', background: 'linear-gradient(180deg,#2a211d,#1b1715)', padding: '16px 10px 12px', textAlign: 'center' }}>
          <div style={{ width: '26px', height: '26px', borderRadius: '9999px', margin: '0 auto 7px', background: `linear-gradient(135deg,#e2a487,${COPPER} 55%,#8f4f3b)` }} />
          <div style={{ fontSize: '8.5px', fontWeight: 700, color: '#f4ece6', letterSpacing: '0.01em' }}>Your Business</div>
          <div style={{ fontSize: '6.5px', color: 'rgba(244,236,230,0.5)', margin: '2px 0 9px' }}>Tap below to save</div>
          {['Save contact', 'WhatsApp', 'Book now'].map((b, i) => (
            <div
              key={b}
              style={{
                fontSize: '7px', fontWeight: 600, padding: '4px 0', borderRadius: '9999px', marginTop: '4px',
                color: i === 0 ? '#1b1715' : 'rgba(244,236,230,0.85)',
                background: i === 0 ? COPPER : 'transparent',
                border: i === 0 ? `1px solid ${COPPER}` : '1px solid rgba(198,122,98,0.35)',
              }}
            >
              {b}
            </div>
          ))}
        </div>
      </div>
      {/* Real QR from a client build — it scans to sereinspa.ca */}
      <Image src="/images/shop/serein-qr-code.svg" alt="" width={76} height={76} style={{ borderRadius: '10px', boxShadow: '0 10px 24px rgba(0,0,0,0.35)' }} />
    </div>
  );
}

const STEPS = ['Pick it', 'Message me', 'Done in ~48h'];

export default function TileBack({ item, compact, onBack }: { item: ShopItem; compact: boolean; onBack: () => void }) {
  const tapgo = item.icon === 'tapgo' && !compact;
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

      {tapgo && <TapGoDemo />}

      {/* With the demo, the details sit together at the bottom; otherwise Order is pushed down on its own. */}
      <div className={tapgo ? 'flex flex-col' : 'contents'}>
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
            <span key={s} className="inline-flex items-center gap-1 text-[11px] text-[#7a8494]">
              <span className="inline-flex items-center justify-center rounded-full text-[8.5px] font-bold leading-none" style={{ width: '13px', height: '13px', color: item.accent, border: `1px solid ${item.accent}99` }}>{i + 1}</span>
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
    </div>
  );
}
