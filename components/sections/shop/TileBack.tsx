'use client';

import type { ShopItem } from '@/lib/shop';
import Image from 'next/image';
import OrderLink from '@/components/order/OrderButton';
import AskWhatsApp from '@/components/order/AskWhatsApp';
import { useEffect, useState } from 'react';
import TapGoExplainer from '@/components/sections/shop/explainers/TapGoExplainer';
import styles from '@/components/sections/shop/explainers/explainer.module.css';

const EXPLAINERS = { tapgo: TapGoExplainer } as const;

/** Plays the item's explainer inside the card's back, the same size as the card. */
function ExplainerPlayer({ item, onClose }: { item: ShopItem; onClose: () => void }) {
  const Explainer = EXPLAINERS[item.explainer!];
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div
      role="region"
      aria-label={`How ${item.name} works`}
      className={`${styles.player} absolute inset-0 z-30 flex flex-col rounded-[20px] p-[18px]`}
      style={{ background: '#161c24', border: '1px solid rgba(244,243,240,0.1)' }}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#7a8494]">How {item.name} works</div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the demo"
          autoFocus
          className="relative max-md:after:absolute max-md:after:-inset-2 max-md:after:content-[''] shrink-0 inline-flex items-center justify-center rounded-full text-[#f4f3f0] hover:bg-[rgba(244,243,240,0.12)] transition-colors"
          style={{ width: '30px', height: '30px', border: '1px solid rgba(244,243,240,0.15)' }}
        >
          <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      </div>
      <div className="flex-1 min-h-0"><Explainer /></div>
    </div>
  );
}

function PlayButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="self-start max-md:min-h-[44px] inline-flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 text-[12.5px] font-semibold text-[#f4f3f0] bg-[rgba(34,195,230,0.12)] border border-[rgba(34,195,230,0.4)] hover:bg-[rgba(34,195,230,0.22)] transition-colors"
    >
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#22c3e6]" aria-hidden="true">
        <svg width="10" height="10" viewBox="0 0 10 10"><path d="M3 2l5 3-5 3z" fill="#0b1a20" /></svg>
      </span>
      See how it works
    </button>
  );
}

/** Mini demo for The Tap & Go: a contact page on a phone + a real client QR code (Serein Studio). */
function TapGoDemo() {
  return (
    <div className="flex-1 flex items-center justify-center gap-5 py-5" aria-hidden="true">
      {/* Slim, phone-proportioned contact page in the site's own colours */}
      <div style={{ width: '86px', borderRadius: '17px', padding: '2.5px', background: '#0b0d10', boxShadow: '0 14px 30px rgba(0,0,0,0.4), 0 0 0 1px rgba(244,243,240,0.1)' }}>
        <div style={{ position: 'relative', height: '178px', borderRadius: '14.5px', background: '#f4f3f0', padding: '22px 9px 0', textAlign: 'center', display: 'flex', flexDirection: 'column' }}>
          <div style={{ position: 'absolute', top: '6px', left: '50%', width: '22px', height: '5px', marginLeft: '-11px', borderRadius: '9999px', background: '#0b0d10' }} />
          <div style={{ width: '24px', height: '24px', borderRadius: '9999px', margin: '0 auto 6px', background: 'linear-gradient(135deg,#22c3e6,#0891b2)' }} />
          <div style={{ fontSize: '7.5px', fontWeight: 700, color: '#1e2530', letterSpacing: '0.01em' }}>Your Business</div>
          <div style={{ fontSize: '5.5px', color: '#7a8494', margin: '1px 0 10px' }}>Tap below to save</div>
          {['Save contact', 'WhatsApp', 'Book now'].map((b, i) => (
            <div
              key={b}
              style={{
                fontSize: '6px', fontWeight: 600, padding: '3.5px 0', borderRadius: '9999px', marginTop: '4px',
                color: i === 0 ? '#fff' : '#1e2530',
                background: i === 0 ? '#0891b2' : 'transparent',
                border: i === 0 ? '1px solid #0891b2' : '1px solid rgba(30,37,48,0.14)',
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

/** `small`: compact on phones, full size from md (all tiles except the hero). */
export default function TileBack({ item, small, onBack }: { item: ShopItem; small: boolean; onBack: () => void }) {
  const tapgo = item.icon === 'tapgo' && !small;
  const [playing, setPlaying] = useState(false);
  const parts = item.backPoints ?? item.includes ?? item.tagline.replace(/\.$/, '').split(/\s\+\s|,\s/);
  return (
    <div
      className={`relative min-h-full flex flex-col ${small ? 'rounded-2xl p-3.5 md:rounded-[20px] md:p-[22px]' : 'rounded-[20px] p-[22px]'}`}
      style={{
        background: `linear-gradient(165deg, ${item.accent}14 0%, rgba(30,37,48,0.97) 45%)`,
        border: '1px solid rgba(244,243,240,0.1)',
      }}
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <div>
          <div className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#7a8494] mb-0.5">How it works</div>
          <div className={`font-extrabold text-[#f4f3f0] tracking-[-0.02em] leading-[1.2] ${small ? 'text-[14px] md:text-[18px]' : 'text-[18px]'}`}>{item.name}</div>
        </div>
        <button
          type="button"
          onClick={() => { setPlaying(false); onBack(); }}
          aria-label={`Flip ${item.name} back`}
          className="relative max-md:after:absolute max-md:after:-inset-2 max-md:after:content-[''] shrink-0 inline-flex items-center justify-center rounded-full text-[#f4f3f0] hover:bg-[rgba(244,243,240,0.12)] transition-colors"
          style={{ width: '30px', height: '30px', border: '1px solid rgba(244,243,240,0.15)' }}
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>

      {tapgo && <TapGoDemo />}
      {item.explainer && <div className={tapgo ? '-mt-1' : 'mt-3'}><PlayButton onClick={() => setPlaying(true)} /></div>}
      {item.explainer && playing && <ExplainerPlayer item={item} onClose={() => setPlaying(false)} />}

      {/* With the demo, the details sit together at the bottom; otherwise Order is pushed down on its own. */}
      <div className={tapgo ? 'flex flex-col' : 'contents'}>
      <ul className="flex flex-col gap-2 mt-3 mb-5">
        {parts.map((p) => (
          <li key={p} className={`flex items-start gap-2 leading-[1.4] text-[rgba(244,243,240,0.85)] ${small ? 'text-[11.5px] md:text-[13px]' : 'text-[13px]'}`}>
            <span aria-hidden="true" style={{ color: item.accent, fontWeight: 800 }}>✓</span>
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </li>
        ))}
      </ul>

      {/* Footer: hairline, then Order + timing on one line */}
      <div className="mt-auto pt-4 flex items-center gap-2" style={{ borderTop: '1px solid rgba(244,243,240,0.08)' }}>
        <OrderLink
          item={item}
          className={`max-md:min-h-[44px] inline-flex items-center gap-2 rounded-lg font-semibold text-white no-underline bg-[#0891b2] hover:bg-[#0779a0] transition-colors ${
            small ? 'px-[11px] py-1.5 text-[11.5px] md:px-3.5 md:py-2 md:text-[12.5px]' : 'px-3.5 py-2 text-[12.5px]'
          }`}
        >
          Order · {item.price}
        </OrderLink>
        <AskWhatsApp product={item.name} size={small ? 30 : 34} />
        <span className={`ml-auto text-[11px] text-[#7a8494] whitespace-nowrap ${small ? 'hidden md:inline' : ''}`}>Done in ~2 business days</span>
      </div>
      </div>
    </div>
  );
}
