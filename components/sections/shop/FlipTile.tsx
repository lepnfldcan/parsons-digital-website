'use client';

import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import TileBack from '@/components/sections/shop/TileBack';
import type { ShopItem } from '@/lib/shop';

export const GENIE_EVENT = 'genie:show';

/**
 * Click (or Enter) flips a shop tile to its "how it works" back.
 * The genie can also flip it by dispatching `genie:show` with the item id.
 * `small` tiles (everything but the hero) get an icon-only flip button and a compact back on phones.
 */
export default function FlipTile({ item, small = false, children }: { item: ShopItem; small?: boolean; children: ReactNode }) {
  const [flipped, setFlipped] = useState(false);
  const [glow, setGlow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const [backHeight, setBackHeight] = useState<number | null>(null);

  // When flipped, grow the tile so the back's content (incl. the Order button) always fits.
  useEffect(() => {
    if (!flipped) return setBackHeight(null);
    const inner = backRef.current?.firstElementChild as HTMLElement | null;
    if (!inner) return;
    const measure = () => setBackHeight(inner.scrollHeight);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [flipped]);

  useEffect(() => {
    const onShow = (e: Event) => {
      const { target } = (e as CustomEvent<{ target: string }>).detail;
      const el = ref.current;
      if (target !== item.id || !el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const t1 = setTimeout(() => setGlow(true), 600);
      const t2 = setTimeout(() => setFlipped(true), 1300);
      const t3 = setTimeout(() => setGlow(false), 4400);
      return () => [t1, t2, t3].forEach(clearTimeout);
    };
    window.addEventListener(GENIE_EVENT, onShow);
    return () => window.removeEventListener(GENIE_EVENT, onShow);
  }, [item.id]);

  const toggleFromCard = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest('a, button')) return; // Order / flip-back buttons handle themselves
    setFlipped((f) => !f);
  };

  return (
    <div
      ref={ref}
      data-shop-id={item.id}
      className={`flip-scene h-full ${glow ? 'genie-glow' : ''}`}
      style={{ minHeight: backHeight ?? undefined, transition: 'min-height 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      <div className={`flip-card ${flipped ? 'is-flipped' : ''}`}>
        <div className="flip-face relative cursor-pointer" onClick={toggleFromCard} aria-hidden={flipped}>
          {children}
          <button
            type="button"
            onClick={() => setFlipped(true)}
            tabIndex={flipped ? -1 : 0}
            aria-label={`See how ${item.name} works`}
            className={`absolute z-20 inline-flex items-center gap-1.5 rounded-full text-[#f4f3f0] text-[11.5px] font-semibold bg-[rgba(244,243,240,0.06)] border border-[rgba(244,243,240,0.14)] hover:bg-[rgba(244,243,240,0.14)] transition-colors ${
              // The labelled (hero) button lines up with the Order row instead of sitting below it.
              small ? 'right-2.5 bottom-2.5 md:right-4 md:bottom-4 p-[7px]' : 'right-7 bottom-[35px] pl-[9px] pr-[11px] py-1.5'
            }`}
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.5-3.5M13 2.5V5h-2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {!small && 'How it works'}
          </button>
        </div>
        <div ref={backRef} className="flip-face flip-back" aria-hidden={!flipped}>
          <TileBack item={item} small={small} onBack={() => setFlipped(false)} />
        </div>
      </div>
    </div>
  );
}
