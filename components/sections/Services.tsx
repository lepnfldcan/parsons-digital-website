import SectionLabel from '@/components/ui/SectionLabel';
import PricingCard from '@/components/ui/PricingCard';
import RevealWrapper from '@/components/ui/RevealWrapper';
import MobilePricingCarousel from '@/components/sections/MobilePricingCarousel';
import { WEBSITE_TIERS } from '@/lib/pricing';

const pricingCards = [
  {
    id: 'quick-launch',
    tier: 'Quick Launch',
    price: WEBSITE_TIERS.quickLaunch.price,
    regularPrice: WEBSITE_TIERS.quickLaunch.regularPrice,
    commitment: 'One-time · Yours forever',
    description: "Market-ready in two weeks. A clean, responsive site built from scratch — optimised for Google and ready to convert from day one.",
    features: [
      '5 custom-designed pages — built from scratch, never from templates',
      'Responsive on every screen — looks professional on phones, tablets, laptops',
      'Contact form that reaches your inbox — spam-filtered, reliable',
      'Set up to be found on Google from day one',
      '2 revision rounds · 2-week turnaround',
    ] as const,
    timeline: '2 week turnaround',
    isPopular: false,
    classLabel: 'Market Ready',
    accentColor: 'rgba(16,185,129,0.6)',
    accentGlow: 'rgba(16,185,129,0.15)',
  },
  {
    id: 'professional',
    tier: 'Professional',
    price: WEBSITE_TIERS.professional.price,
    regularPrice: WEBSITE_TIERS.professional.regularPrice,
    commitment: 'One-time · Yours forever',
    description: "Built to lead in local search. A custom mobile experience, real SEO, and the analytics to track every lead.",
    features: [
      'Everything in Quick Launch, plus:',
      'Custom mobile experience — purpose-built for phones, not just resized',
      'Motion design that makes your brand feel polished and modern',
      'Built to rank in local search — not just exist, but compete',
      'Visitor analytics + lead tracking, configured properly · 3 revision rounds',
    ] as const,
    timeline: '3–4 week turnaround',
    isPopular: true,
    classLabel: 'Market Leading',
    accentColor: 'rgba(59,130,246,0.6)',
    accentGlow: 'rgba(59,130,246,0.15)',
  },
  {
    id: 'premium',
    tier: 'Premium',
    price: WEBSITE_TIERS.premium.price,
    regularPrice: WEBSITE_TIERS.premium.regularPrice,
    commitment: 'One-time · Yours forever',
    description: "Market-defining. For practices competing at the top — custom motion throughout, full structure, ADA compliant, 30 days of support.",
    features: [
      'Everything in Professional, plus:',
      'Custom motion design throughout — not just key moments, everywhere',
      'Expanded site structure — bio, booking, resources, blog',
      'ADA accessible — WCAG 2.1 AA compliant',
      '30 days post-launch support included',
    ] as const,
    timeline: '5–6 week turnaround',
    isPopular: false,
    classLabel: 'Market Defining',
    accentColor: 'rgba(245,158,11,0.6)',
    accentGlow: 'rgba(245,158,11,0.15)',
  },
] as const;

const CARD_DELAYS = [0, 100, 200] as const;

export default function Services() {
  return (
    <section id="services" className="max-w-[1200px] mx-auto">

      {/* MOBILE ONLY — md and below */}
      <div className="md:hidden py-[80px]">

        {/* Header — tight, no subtext */}
        <RevealWrapper>
          <div style={{ padding: '0 24px', marginBottom: '20px' }}>
            <span style={{
              fontSize: '9px',
              fontWeight: 800,
              color: 'rgba(8,145,178,0.5)',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '10px',
            }}>
              02 — Pricing
            </span>
            <h2 style={{
              fontSize: '32px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              color: '#f4f3f0',
              margin: 0,
            }}>
              Custom-built websites.
            </h2>
            <p style={{ fontSize: '17px', fontWeight: 600, color: 'rgba(244,243,240,0.7)', letterSpacing: '-0.01em', margin: '10px 0 0' }}>
              Simple pricing. No surprises.
            </p>
          </div>
        </RevealWrapper>

        {/* Section separator — cyan gradient rule */}
        <RevealWrapper delay={100}>
          <div style={{
            height: '1px',
            background: 'linear-gradient(90deg, rgba(8,145,178,0.6) 0%, rgba(8,145,178,0.2) 50%, transparent 100%)',
            margin: '0 24px 4px',
          }} />
        </RevealWrapper>

        {/* Founding-client rate note */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '16px 24px 0', fontSize: '12px', fontWeight: 500, color: '#0891b2' }}>
          <span aria-hidden="true" style={{ width: '6px', height: '6px', borderRadius: '9999px', background: '#0891b2', display: 'inline-block' }} />
          Founding-client rates for my next 3 clients.
        </div>

        {/* Pricing carousel */}
        <div data-genie-section="websites" style={{ marginTop: '8px', marginBottom: '32px' }}>
          <MobilePricingCarousel cards={pricingCards} />
        </div>

      </div>

      {/* DESKTOP ONLY — never touch this */}
      <div className="hidden md:block py-[120px] px-[60px]">

        {/* Header — no reveal */}
        <div className="grid grid-cols-2 gap-10 items-end mb-16">
          <div>
            <SectionLabel>Pricing</SectionLabel>
            <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0]">
              Custom-built websites.
            </h2>
            <p className="mt-3 text-[20px] font-semibold tracking-[-0.01em] text-[rgba(244,243,240,0.7)]">
              Simple pricing. No surprises.
            </p>
          </div>
          <p className="text-base font-light text-[rgba(244,243,240,0.5)] max-w-[480px] leading-[1.7] self-end">
            All sites are mobile-responsive, fully secured, and yours to keep. One-time payments — no subscriptions, no lock-in.
          </p>
        </div>

        {/* Founding-client rate note */}
        <div className="flex items-center gap-2.5 mb-6 text-[12px] font-medium text-[#0891b2]">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#0891b2]" aria-hidden="true" />
          Founding-client rates for my next 3 clients.
        </div>

        {/* Pricing Grid */}
        <div data-genie-section="websites" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          {pricingCards.map((card, index) => (
            <RevealWrapper key={card.id} delay={CARD_DELAYS[index]} className="flex flex-col">
              <PricingCard
                tier={card.tier}
                price={card.price}
                regularPrice={card.regularPrice}
                commitment={card.commitment}
                description={card.description}
                features={card.features}
                timeline={card.timeline}
                finePrint={'finePrint' in card ? (card as { finePrint?: string }).finePrint : undefined}
                isPopular={card.isPopular}
                classLabel={'classLabel' in card ? (card as { classLabel?: string }).classLabel : undefined}
                accentColor={card.accentColor}
                accentGlow={card.accentGlow}
              />
            </RevealWrapper>
          ))}
        </div>

      </div>
    </section>
  );
}
