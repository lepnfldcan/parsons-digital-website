import SectionLabel from '@/components/ui/SectionLabel';
import RevealWrapper from '@/components/ui/RevealWrapper';
import ShopTile from '@/components/sections/shop/ShopTile';
import FlipTile from '@/components/sections/shop/FlipTile';
import { PowerUpCard } from '@/components/sections/shop/PowerUps';
import { SHOP_ITEMS, ONE_TIME_POWER_UPS, MONTHLY_POWER_UPS } from '@/lib/shop';

export default function ShopDesktop() {
  const [hero, ...rest] = SHOP_ITEMS;
  return (
    <div className="hidden md:block pb-[120px] px-[60px]">
      {/* Header */}
      <div className="grid grid-cols-2 gap-10 items-end mb-12">
        <div>
          <SectionLabel>Shop</SectionLabel>
          <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0]">
            Small digital fixes.<br />Big difference.
          </h2>
        </div>
        <p className="text-base font-light text-[rgba(244,243,240,0.5)] max-w-[480px] leading-[1.7] self-end">
          Done-for-you, no calls needed. Pick one, message me, and it&apos;s handled — most fixes in 48 hours.
        </p>
      </div>

      {/* Bento storefront */}
      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gridTemplateRows: 'repeat(2, minmax(270px, auto))' }}>
        <RevealWrapper className="col-span-2 row-span-2">
          <FlipTile item={hero}><ShopTile item={hero} variant="hero" scope="d" /></FlipTile>
        </RevealWrapper>
        {rest.map((item, i) => (
          <RevealWrapper key={item.id} delay={([100, 200, 300, 400] as const)[i]}>
            <FlipTile item={item} iconOnly><ShopTile item={item} variant="tile" scope="d" /></FlipTile>
          </RevealWrapper>
        ))}
      </div>

      {/* Power-ups */}
      <div className="mt-20" data-genie-section="power-ups">
        <SectionLabel>Power-ups</SectionLabel>
        <h3 className="text-[24px] font-extrabold tracking-[-0.02em] text-[#f4f3f0] mb-6">Plug into any site, or run on their own.</h3>
        <RevealWrapper>
          <div className="grid grid-cols-4 gap-3">
            {ONE_TIME_POWER_UPS.map((p) => <PowerUpCard key={p.id} item={p} />)}
          </div>
        </RevealWrapper>
        <div className="flex items-center gap-3 mt-8 mb-4 text-[10px] font-medium tracking-[0.18em] uppercase text-[#7a8494]">
          Monthly
          <div className="flex-1 h-px bg-[rgba(244,243,240,0.08)] max-w-[60px]" />
        </div>
        <RevealWrapper delay={100}>
          <div className="grid grid-cols-4 gap-3">
            {MONTHLY_POWER_UPS.map((p) => <PowerUpCard key={p.id} item={p} />)}
          </div>
        </RevealWrapper>
        <p className="mt-6 text-[13px] text-[rgba(244,243,240,0.45)]">
          Agency or consultant?{' '}
          <a
            href="#contact"
            className="text-[rgba(244,243,240,0.65)] underline underline-offset-2 decoration-[rgba(244,243,240,0.2)] hover:text-[#f4f3f0] hover:decoration-[rgba(244,243,240,0.4)] transition-colors duration-150"
          >
            White-label and partnership arrangements available.
          </a>
        </p>
      </div>
    </div>
  );
}
