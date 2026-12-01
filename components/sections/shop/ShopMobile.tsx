import RevealWrapper from '@/components/ui/RevealWrapper';
import ShopTile from '@/components/sections/shop/ShopTile';
import FlipTile from '@/components/sections/shop/FlipTile';
import { PowerUpCard } from '@/components/sections/shop/PowerUps';
import { SHOP_ITEMS, ONE_TIME_POWER_UPS, MONTHLY_POWER_UPS } from '@/lib/shop';

function Eyebrow({ children }: { children: string }) {
  return (
    <span style={{ fontSize: '9px', fontWeight: 800, color: 'rgba(8,145,178,0.5)', letterSpacing: '0.22em', textTransform: 'uppercase', display: 'block', marginBottom: '10px' }}>
      {children}
    </span>
  );
}

export default function ShopMobile() {
  const [hero, ...rest] = SHOP_ITEMS;
  return (
    <div className="md:hidden pb-[80px] px-6">
      <RevealWrapper>
        <Eyebrow>03 — Shop</Eyebrow>
        <h2 style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, color: '#f4f3f0', margin: '0 0 12px' }}>
          Small digital fixes.<br />Big difference.
        </h2>
        <p style={{ fontSize: '14px', fontWeight: 300, color: 'rgba(244,243,240,0.55)', lineHeight: 1.65, marginBottom: '24px' }}>
          Done-for-you, no calls needed. Pick one, message me, and it&apos;s handled — most fixes in 48 hours.
        </p>
      </RevealWrapper>

      <RevealWrapper>
        <FlipTile item={hero}><ShopTile item={hero} variant="hero" scope="m" /></FlipTile>
      </RevealWrapper>
      <div className="grid grid-cols-2 gap-3 mt-3">
        {rest.map((item, i) => (
          <RevealWrapper key={item.id} delay={i % 2 === 0 ? 0 : 100}>
            <FlipTile item={item} compact><ShopTile item={item} variant="compact" scope="m" /></FlipTile>
          </RevealWrapper>
        ))}
      </div>

      {/* Power-ups */}
      <div className="mt-14" data-genie-section="power-ups">
        <Eyebrow>Power-ups</Eyebrow>
        <h3 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em', color: '#f4f3f0', marginBottom: '16px' }}>Plug into any site, or run on their own.</h3>
        <div className="grid grid-cols-2 gap-3">
          {ONE_TIME_POWER_UPS.map((p) => <PowerUpCard key={p.id} item={p} compact />)}
        </div>
        <span style={{ fontSize: '9px', fontWeight: 800, color: 'rgba(244,243,240,0.4)', letterSpacing: '0.22em', textTransform: 'uppercase', display: 'block', margin: '24px 0 10px' }}>
          Monthly
        </span>
        <div className="grid grid-cols-2 gap-3">
          {MONTHLY_POWER_UPS.map((p) => <PowerUpCard key={p.id} item={p} compact />)}
        </div>
        <p style={{ margin: '28px 0 0', fontSize: '13px', color: 'rgba(244,243,240,0.45)', textAlign: 'center', lineHeight: 1.6 }}>
          Agency or consultant?{' '}
          <a href="#contact" style={{ color: 'rgba(244,243,240,0.65)', textDecoration: 'underline', textDecorationColor: 'rgba(244,243,240,0.2)' }}>
            White-label arrangements available.
          </a>
        </p>
      </div>
    </div>
  );
}
