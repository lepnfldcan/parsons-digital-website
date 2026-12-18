import SectionEyebrow from '@/components/ui/SectionEyebrow';
import RevealWrapper from '@/components/ui/RevealWrapper';
import ShopTile from '@/components/sections/shop/ShopTile';
import FlipTile from '@/components/sections/shop/FlipTile';
import { PowerUpCard } from '@/components/sections/shop/PowerUps';
import CarePlan from '@/components/sections/shop/CarePlan';
import { SHOP_ITEMS, WIDE_SHOP_ITEM_IDS, ONE_TIME_POWER_UPS, MONTHLY_POWER_UPS } from '@/lib/shop';

const TILE_DELAYS = [100, 200, 300, 400] as const;

/**
 * Marketplace section: bento storefront of top sellers, the Quick Fix row, then website-build power-ups.
 * Phones: hero tile, then 2-up compact tiles. md and up: 4-column bento with the hero spanning 2×2.
 */
export default function Shop() {
  const wide = SHOP_ITEMS.filter((i) => WIDE_SHOP_ITEM_IDS.includes(i.id));
  const [hero, ...rest] = SHOP_ITEMS.filter((i) => !WIDE_SHOP_ITEM_IDS.includes(i.id));

  return (
    <section id="shop" className="max-w-[1200px] mx-auto pb-20 px-6 md:pb-[120px] md:px-[60px]">
      {/* Header */}
      <RevealWrapper>
        <div className="mb-6 md:mb-12 md:grid md:grid-cols-2 md:gap-10 md:items-end">
          <div>
            <SectionEyebrow num="03">Shop</SectionEyebrow>
            <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0] mb-3 md:mb-0">
              Small digital fixes.<br />Big difference.
            </h2>
          </div>
          <p className="text-[14px] md:text-base font-light text-[rgba(244,243,240,0.55)] md:text-[rgba(244,243,240,0.5)] max-w-[480px] leading-[1.65] md:leading-[1.7] md:self-end">
            Done-for-you, no calls needed. Pick one, pay securely with Stripe, and it&apos;s handled — most fixes in 48 hours.
          </p>
        </div>
      </RevealWrapper>

      {/* Bento storefront */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 md:grid-rows-[repeat(2,minmax(270px,auto))]">
        <RevealWrapper className="col-span-2 md:row-span-2">
          <FlipTile item={hero}><ShopTile item={hero} variant="hero" /></FlipTile>
        </RevealWrapper>
        {rest.map((item, i) => (
          <RevealWrapper key={item.id} delay={TILE_DELAYS[i % TILE_DELAYS.length]}>
            <FlipTile item={item} small><ShopTile item={item} variant="tile" /></FlipTile>
          </RevealWrapper>
        ))}
      </div>

      {/* Quick Fix: full-width row under the grid */}
      {wide.map((item) => (
        <RevealWrapper key={item.id} className="mt-3 md:mt-4">
          <ShopTile item={item} variant="wide" />
        </RevealWrapper>
      ))}

      {/* Power-ups */}
      <div className="mt-14 md:mt-20" data-genie-section="power-ups">
        <SectionEyebrow>Power-ups</SectionEyebrow>
        <h3 className="text-[22px] md:text-[24px] font-extrabold tracking-[-0.02em] text-[#f4f3f0] mb-4 md:mb-6">Plug into any site, or run on their own.</h3>
        <RevealWrapper>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {ONE_TIME_POWER_UPS.map((p) => <PowerUpCard key={p.id} item={p} />)}
          </div>
        </RevealWrapper>
        <div className="flex items-center gap-3 mt-6 mb-2.5 md:mt-8 md:mb-4 text-[9px] md:text-[10px] font-extrabold md:font-medium tracking-[0.22em] md:tracking-[0.18em] uppercase text-[rgba(244,243,240,0.4)] md:text-[#7a8494]">
          Monthly
          <div aria-hidden="true" className="hidden md:block flex-1 h-px bg-[rgba(244,243,240,0.08)] max-w-[60px]" />
        </div>
        <RevealWrapper delay={100}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {MONTHLY_POWER_UPS.map((p) => <PowerUpCard key={p.id} item={p} />)}
          </div>
        </RevealWrapper>
      </div>

      <CarePlan />

      <div>
        <p className="mt-7 md:mt-6 text-[13px] leading-[1.6] text-center md:text-left text-[rgba(244,243,240,0.45)]">
          Agency or consultant?{' '}
          <a
            href="#contact"
            className="text-[rgba(244,243,240,0.65)] underline underline-offset-2 decoration-[rgba(244,243,240,0.2)] hover:text-[#f4f3f0] hover:decoration-[rgba(244,243,240,0.4)] transition-colors duration-150"
          >
            White-label and partnership arrangements available.
          </a>
        </p>
      </div>
    </section>
  );
}
