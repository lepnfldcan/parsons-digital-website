'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type MouseEvent } from 'react';
import TileBack from '@/components/sections/shop/TileBack';
import type { ShopItem } from '@/lib/shop';

export const GENIE_EVENT = 'genie:show';

/**
 * Clicking anywhere on a shop tile flips it to its "how it works" back.
 * No visible flip button (keyboard users get one on focus): the tile's border pulses softly in its accent colour to invite the tap.
 * The genie can also flip it by dispatching `genie:show` with the item id.
 * `small` tiles (everything but the hero) get a compact back on phones.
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
          {/* Keyboard / screen-reader flip: hidden until focused, so the tile itself stays uncluttered */}
          <button
            type="button"
            onClick={() => setFlipped(true)}
            tabIndex={flipped ? -1 : 0}
            className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:z-20 focus-visible:right-3 focus-visible:top-3 focus-visible:rounded-full focus-visible:px-3 focus-visible:py-1.5 focus-visible:text-[12px] focus-visible:font-semibold focus-visible:text-[#f4f3f0] focus-visible:bg-[#1e2530] focus-visible:ring-2 focus-visible:ring-[#22c3e6]"
          >
            See how {item.name} works
          </button>
          {/* Soft pulsing border in the tile's own colour: says "tap me" without a button */}
          <span
            aria-hidden="true"
            className={`tile-pulse ${small ? 'rounded-2xl md:rounded-[20px]' : 'rounded-[20px]'}`}
            style={{ '--pulse': item.accent, animationDelay: `${(item.id.length % 5) * 0.6}s` } as CSSProperties}
          />
        </div>
        <div ref={backRef} className="flip-face flip-back" aria-hidden={!flipped}>
          <TileBack item={item} small={small} onBack={() => setFlipped(false)} />
        </div>
      </div>
    </div>
  );
}
