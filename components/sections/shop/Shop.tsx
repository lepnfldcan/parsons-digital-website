import SectionEyebrow from '@/components/ui/SectionEyebrow';
import RevealWrapper from '@/components/ui/RevealWrapper';
import ShopTile from '@/components/sections/shop/ShopTile';
import FlipTile from '@/components/sections/shop/FlipTile';
import { PowerUpRow } from '@/components/sections/shop/PowerUps';
import { SHOP_ITEMS as ALL_SHOP_ITEMS, WIDE_SHOP_ITEM_IDS, ONE_TIME_POWER_UPS as ALL_ONE_TIME, MONTHLY_POWER_UPS as ALL_MONTHLY } from '@/lib/shop';
import { IN_LAUNCH_MENU, HIDDEN_OFFERS } from '@/lib/offers';
import CarePlan from '@/components/sections/shop/CarePlan';

// Offers in the launch menu above are left out here, so each one appears once.
const notInLaunch = <T extends { id: string }>(xs: T[]) => xs.filter((x) => !IN_LAUNCH_MENU.includes(x.id) && !HIDDEN_OFFERS.includes(x.id));
const SHOP_ITEMS = notInLaunch(ALL_SHOP_ITEMS);
const ONE_TIME_POWER_UPS = notInLaunch(ALL_ONE_TIME);
const MONTHLY_POWER_UPS = notInLaunch(ALL_MONTHLY);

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
            <SectionEyebrow num="04">Shop</SectionEyebrow>
            <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0] mb-3 md:mb-0">
              Small digital fixes.<br />Big difference.
            </h2>
          </div>
          <p className="text-[14px] md:text-base font-light text-[rgba(244,243,240,0.55)] md:text-[rgba(244,243,240,0.5)] max-w-[480px] leading-[1.65] md:leading-[1.7] md:self-end">
            Done-for-you, no calls needed. Each one is a one-off payment through Stripe, with nothing more to pay, and most fixes are done in 48 hours.
          </p>
        </div>
      </RevealWrapper>

      {/* Bento storefront */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 md:grid-rows-[repeat(2,minmax(270px,auto))]">
        <RevealWrapper className="col-span-2 md:row-span-2">
          <FlipTile item={hero}><ShopTile item={hero} variant="hero" /></FlipTile>
        </RevealWrapper>
        {rest.map((item, i) => (
          <RevealWrapper key={item.id} delay={TILE_DELAYS[i % TILE_DELAYS.length]} className={rest.length % 2 === 1 && i === rest.length - 1 ? 'col-span-2' : undefined}>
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
        {/* Two plain lists with hairlines instead of eight boxed cards */}
        <RevealWrapper>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-14">
            {[
              { title: 'One-time', items: ONE_TIME_POWER_UPS },
              { title: 'Monthly', items: MONTHLY_POWER_UPS },
            ].map((list) => (
              <div key={list.title} className="min-w-0">
                <div className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#7a8494] pb-1 border-b border-[rgba(244,243,240,0.1)]">{list.title}</div>
                <ul className="list-none p-0 m-0">
                  {list.items.map((p) => <PowerUpRow key={p.id} item={p} />)}
                </ul>
                <p className="mt-2 text-[12px] leading-[1.5] text-[#7a8494]">
                  {list.title === 'Monthly'
                    ? 'Billed by Stripe each month. No lock-in, cancel any time.'
                    : 'Paid once, with nothing more to pay.'}{' '}
                  <a href="/terms" className="text-[rgba(244,243,240,0.55)] underline underline-offset-2 hover:text-[#f4f3f0]">Terms</a>
                </p>
              </div>
            ))}
          </div>
        </RevealWrapper>
      </div>

      {!IN_LAUNCH_MENU.includes('care-plan') && <CarePlan />}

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
