'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import RevealWrapper from '@/components/ui/RevealWrapper';
import AskWhatsApp from '@/components/order/AskWhatsApp';
import { PAY_MONTHLY } from '@/lib/pricing';
import { payHref, type PayId } from '@/lib/pay';

export interface PricingCardData {
  id: string;
  tier: string;
  price: string;
  regularPrice?: string;
  commitment: string;
  description: string;
  features: readonly string[];
  timeline: string;
  finePrint?: string;
  /** 50% deposit charged by the pay links. */
  deposit: string;
  /** Pay-monthly price (12 months, hosting + care plan included). */
  monthly?: string;
  /** Links that start the monthly subscription. */
  monthlyPay?: PayId;
  pay: PayId;
  accentColor: string;
  accentGlow: string;
  isPopular?: boolean;
}

const GAP = 12;
const CARD_DELAYS = [0, 100, 200] as const;
const MOBILE_QUERY = '(max-width: 767px)';

// Pull r,g,b from 'rgba(R,G,B,A)' strings the cards already use
function toRGB(rgba: string): string {
  const m = rgba.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  return m ? `${m[1]},${m[2]},${m[3]}` : '8,145,178';
}

/**
 * One set of pricing cards for every screen size.
 * Phones: swipeable carousel (one card at a time, active card glows, dots below).
 * md and up: three-column grid with a hover state. The carousel's transform is switched off there.
 */
export default function PricingCards({ cards }: { cards: readonly PricingCardData[] }) {
  const [current, setCurrent] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerStartX = useRef<number | null>(null);

  // Measure card width (phones only use it)
  useEffect(() => {
    const measure = () => {
      if (cardRef.current) setCardWidth(cardRef.current.offsetWidth);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Flash whenever the active card changes
  useEffect(() => {
    setIsFlashing(true);
    const t = setTimeout(() => setIsFlashing(false), 700);
    return () => clearTimeout(t);
  }, [current]);

  // Flash once when the section first scrolls into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsFlashing(true);
          setTimeout(() => setIsFlashing(false), 700);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Swiping is a phone-only interaction; on desktop the cards are a plain grid.
  const isMobile = () => window.matchMedia(MOBILE_QUERY).matches;

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!isMobile()) return;
    pointerStartX.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const delta = pointerStartX.current - e.clientX;
    if (delta > 40) setCurrent(c => Math.min(cards.length - 1, c + 1));
    else if (delta < -40) setCurrent(c => Math.max(0, c - 1));
    pointerStartX.current = null;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { pointerStartX.current = null; }}
      className="overflow-hidden max-md:cursor-grab touch-pan-y md:overflow-visible"
    >
      <div
        className="flex items-stretch gap-3 pt-4 px-6 pb-7 select-none transition-transform duration-[450ms] ease-[cubic-bezier(0.4,0,0.2,1)] md:grid md:grid-cols-3 md:gap-4 md:p-0 md:select-auto md:transform-none!"
        style={{ transform: `translateX(-${current * (cardWidth + GAP)}px)` }}
      >
        {cards.map((card, i) => (
          <div
            key={card.id}
            ref={i === 0 ? cardRef : undefined}
            className="flex-[0_0_300px] flex flex-col"
          >
            <RevealWrapper delay={CARD_DELAYS[i]} className="flex flex-col flex-1">
              <PricingCard card={card} isActive={i === current} isFlashing={i === current && isFlashing} />
            </RevealWrapper>
          </div>
        ))}
      </div>

      {/* Dots (phones) */}
      <div className="md:hidden flex justify-center gap-2 mt-4 pb-1">
        {cards.map((card, i) => (
          <button
            key={card.id}
            onClick={() => setCurrent(i)}
            aria-label={`Go to card ${i + 1}`}
            className="relative max-md:after:absolute max-md:after:-inset-x-1 max-md:after:-inset-y-[19px] max-md:after:content-['']"
            style={{
              height: '7px',
              width: i === current ? '22px' : '7px',
              borderRadius: '9999px',
              background: i === current ? '#0891b2' : 'rgba(8,145,178,0.25)',
              border: 'none', padding: 0, cursor: 'pointer',
              transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1), background 0.3s',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function PricingCard({ card, isActive, isFlashing }: { card: PricingCardData; isActive: boolean; isFlashing: boolean }) {
  const rgb = toRGB(card.accentGlow);

  // Phone look depends on which card is active (carousel). Passed as CSS variables so the
  // desktop classes (md:) can use their own hover-based values instead.
  const mobileVars = {
    '--m-bg': isFlashing ? `rgba(${rgb}, 0.14)` : isActive ? `rgba(${rgb}, 0.07)` : 'rgba(244,243,240,0.05)',
    '--m-shadow': isFlashing
      ? `inset 0 0 40px rgba(${rgb}, 0.28), inset 0 -1px 0 rgba(${rgb}, 0.4)`
      : isActive
      ? `inset 0 0 20px rgba(${rgb}, 0.12)`
      : `inset 0 0 12px rgba(${rgb}, 0.06)`,
    '--m-top': isFlashing ? `rgba(${rgb}, 1)` : isActive ? `rgba(${rgb}, 0.85)` : `rgba(${rgb}, 0.7)`,
    '--d-top': card.accentColor,
    '--d-glow': `0 -1px 12px ${card.accentGlow}`,
  } as CSSProperties;

  return (
    <div
      style={mobileVars}
      className={[
        'group/card flex-1 flex flex-col relative overflow-hidden border border-t-2 rounded-[14px] md:rounded-xl',
        // Phones
        '[background:var(--m-bg)] [box-shadow:var(--m-shadow)] border-[rgba(244,243,240,0.1)] [border-top-color:var(--m-top)] pt-[22px] px-5 pb-5 backdrop-blur-[8px]',
        'transition-[background,box-shadow,border-color] duration-500',
        // Desktop
        'md:[background:rgba(244,243,240,0.03)] md:[box-shadow:var(--d-glow)] md:border-[rgba(244,243,240,0.08)] md:[border-top-color:var(--d-top)] md:py-8 md:px-7 md:backdrop-blur-none md:duration-200',
        'md:hover:[background:rgba(244,243,240,0.05)] md:hover:border-[rgba(8,145,178,0.3)] md:hover:[border-top-color:#0891b2] md:hover:[box-shadow:0_-1px_20px_rgba(8,145,178,0.25)]',
      ].join(' ')}
    >
      {card.isPopular && (
        <div className="absolute top-3.5 right-3.5 md:top-4 md:right-4 text-[9px] md:text-[9.5px] font-bold tracking-[0.1em] uppercase text-[#22c3e6] bg-[rgba(8,145,178,0.1)] border border-[rgba(8,145,178,0.3)] px-[7px] py-[2px] md:px-[9px] md:py-[3px] rounded">
          Most Popular
        </div>
      )}

      {/* Tier */}
      <div className="text-[10px] font-bold md:font-semibold tracking-[0.12em] md:tracking-[0.14em] uppercase text-[rgba(244,243,240,0.55)] md:text-[#7a8494] mb-2.5 md:mb-4">
        {card.tier}
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-2 md:gap-2.5 text-[36px] md:text-[40px] font-extrabold text-[#f4f3f0] tracking-[-0.02em] leading-none mb-1 md:mb-1.5">
        {card.price}
        {card.regularPrice && (
          <span className="text-[14px] md:text-[16px] font-medium text-[#7a8494] line-through tracking-normal">
            <span className="sr-only">Regular price </span>{card.regularPrice}
          </span>
        )}
      </div>

      {/* Commitment */}
      <div className="text-[11.5px] md:text-[12px] text-[#7a8494] mb-3 md:mb-5">
        {card.commitment}
        {card.monthly && (
          <div className="mt-1.5 text-[12px] md:text-[12.5px] text-[rgba(244,243,240,0.7)]">
            {card.price} up front, or <span className="font-semibold text-[#22c3e6]">{card.monthly}/month</span> for {PAY_MONTHLY.months} months. Hosting and Care Plan included.
          </div>
        )}
      </div>

      {/* Description: its bottom border is the divider. From md, min height = 4 lines so the
          dividers and feature lists line up across all three cards. */}
      <div className="shrink-0 text-[12.5px] md:text-[13.5px] leading-[1.6] md:leading-[1.65] text-[rgba(244,243,240,0.55)] mb-3 pb-3 md:mb-6 md:pb-6 md:min-h-[calc(13.5px*1.65*4+25px)] border-b border-[rgba(244,243,240,0.08)]">
        {card.description}
      </div>

      {/* Features: flex-1 keeps timeline + button pinned to the bottom */}
      <ul className="flex-1 flex flex-col gap-[7px] md:gap-2.5 list-none p-0 m-0 mb-3.5 md:mb-7">
        {card.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-[12px] md:text-[13px] leading-[1.35] md:leading-[1.4] text-[rgba(244,243,240,0.65)]">
            <svg viewBox="0 0 12 12" fill="none" stroke="#0891b2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 w-[11px] h-[11px] mt-[2px] md:w-3 md:h-3 md:mt-px">
              <polyline points="2,6 5,9 10,3" />
            </svg>
            {f}
          </li>
        ))}
      </ul>

      {card.finePrint && (
        <div className="text-[10.5px] md:text-[11px] leading-[1.5] text-[rgba(244,243,240,0.28)] md:text-[rgba(244,243,240,0.3)] mb-2 md:mb-3">
          {card.finePrint}
        </div>
      )}


      {/* CTA: pay the 50% deposit on Stripe; questions go to the contact form */}
      <a
        href={payHref(card.pay)}
        rel="nofollow"
        aria-label={`Book ${card.tier}: pay the ${card.deposit} deposit securely with Stripe`}
        className="block text-center py-[11px] max-md:py-[13px] rounded-[7px] font-semibold text-[13px] no-underline text-white bg-[#0891b2] hover:bg-[#0779a0] transition-colors duration-200"
      >
        Book now · {card.deposit} deposit
      </a>
      <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#7a8494]">
        <span>
          50% today, the rest at launch
          {card.monthly && card.monthlyPay && (
            <>
              {' · '}
              <a
                href={payHref(card.monthlyPay)}
                rel="nofollow"
                aria-label={`Pay monthly for ${card.tier}: ${card.monthly} a month for ${PAY_MONTHLY.months} months, with Stripe`}
                className="font-medium text-[#22c3e6] hover:text-[#f4f3f0] no-underline transition-colors"
              >
                Pay monthly
              </a>
            </>
          )}
        </span>
        <AskWhatsApp
          product={card.monthly ? `the ${card.tier} website (pay once or ${card.monthly}/mo for ${PAY_MONTHLY.months} months)` : `the ${card.tier} website`}
          label="Ask first"
          className="text-[11.5px]"
        />
      </div>
    </div>
  );
}
