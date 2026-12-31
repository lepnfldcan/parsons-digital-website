import Link from 'next/link';
import { askLink } from '@/components/order/AskWhatsApp';
import SectionEyebrow from '@/components/ui/SectionEyebrow';
import RevealWrapper from '@/components/ui/RevealWrapper';
import PricingCards, { type PricingCardData } from '@/components/sections/PricingCards';
import { WEBSITE_TIERS } from '@/lib/pricing';

const pricingCards: readonly PricingCardData[] = [
  {
    id: 'quick-launch',
    tier: 'Quick Launch',
    price: WEBSITE_TIERS.quickLaunch.price,
    regularPrice: WEBSITE_TIERS.quickLaunch.regularPrice,
    deposit: WEBSITE_TIERS.quickLaunch.deposit,
    monthly: WEBSITE_TIERS.quickLaunch.monthly,
    monthlyPay: WEBSITE_TIERS.quickLaunch.monthlyPay,
    pay: WEBSITE_TIERS.quickLaunch.pay,
    commitment: 'One-time · 2 weeks · Yours to keep',
    description: "Market-ready in two weeks. A clean, responsive site built from scratch — optimised for Google and ready to convert from day one.",
    features: [
      '5 custom-designed pages — built from scratch, never from templates',
      'Responsive on every screen — looks professional on phones, tablets, laptops',
      'Contact form that reaches your inbox — spam-filtered, reliable',
      'Set up to be found on Google from day one',
      '2 revision rounds · 2-week turnaround',
    ],
    timeline: '2 week turnaround',
    isPopular: false,
    accentColor: 'rgba(244,243,240,0.14)',
    accentGlow: 'rgba(8,145,178,0.12)',
  },
  {
    id: 'professional',
    tier: 'Professional',
    price: WEBSITE_TIERS.professional.price,
    regularPrice: WEBSITE_TIERS.professional.regularPrice,
    deposit: WEBSITE_TIERS.professional.deposit,
    monthly: WEBSITE_TIERS.professional.monthly,
    monthlyPay: WEBSITE_TIERS.professional.monthlyPay,
    pay: WEBSITE_TIERS.professional.pay,
    commitment: 'One-time · 3–4 weeks · Yours to keep',
    description: "Built to lead in local search. A custom mobile experience, real SEO, and the analytics to track every lead.",
    features: [
      'Everything in Quick Launch, plus:',
      'Custom mobile experience — purpose-built for phones, not just resized',
      'Motion design that makes your brand feel polished and modern',
      'Built to rank in local search — not just exist, but compete',
      'Visitor analytics + lead tracking, configured properly · 3 revision rounds',
    ],
    timeline: '3–4 week turnaround',
    isPopular: true,
    accentColor: 'rgba(8,145,178,0.7)',
    accentGlow: 'rgba(8,145,178,0.15)',
  },
  {
    id: 'premium',
    tier: 'Premium',
    price: WEBSITE_TIERS.premium.price,
    regularPrice: WEBSITE_TIERS.premium.regularPrice,
    deposit: WEBSITE_TIERS.premium.deposit,
    monthly: WEBSITE_TIERS.premium.monthly,
    monthlyPay: WEBSITE_TIERS.premium.monthlyPay,
    pay: WEBSITE_TIERS.premium.pay,
    commitment: 'One-time · 5–6 weeks · Yours to keep',
    description: "Market-defining. For practices competing at the top — custom motion throughout, full structure, ADA compliant, 30 days of support.",
    features: [
      'Everything in Professional, plus:',
      'Custom motion design throughout — not just key moments, everywhere',
      'Expanded site structure — bio, booking, resources, blog',
      'ADA accessible — WCAG 2.1 AA compliant',
      '30 days post-launch support included',
    ],
    timeline: '5–6 week turnaround',
    isPopular: false,
    accentColor: 'rgba(244,243,240,0.14)',
    accentGlow: 'rgba(8,145,178,0.12)',
  },
];

export default function Services() {
  return (
    <section id="services" className="max-w-[1200px] mx-auto py-20 max-md:border-t max-md:border-[rgba(244,243,240,0.08)] md:py-[120px] md:px-[60px]">
      {/* Header: stacked on phones, two columns from md */}
      <div className="px-6 mb-5 md:px-0 md:mb-16 md:grid md:grid-cols-2 md:gap-10 md:items-end">
        <RevealWrapper>
          <SectionEyebrow num="01" className="max-md:!text-[12px] max-md:!text-[#22c3e6]">
            <span className="md:hidden">Custom websites</span>
            <span className="hidden md:inline">Pricing</span>
          </SectionEyebrow>
          <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0]">
            Custom-built websites.
          </h2>
          <p className="mt-2.5 md:mt-3 text-[17px] md:text-[20px] font-semibold tracking-[-0.01em] text-[rgba(244,243,240,0.7)]">
            Simple pricing. No surprises.
          </p>
        </RevealWrapper>
        <div className="md:self-end">
          <p className="mt-4 md:mt-0 text-[14px] md:text-base font-light text-[rgba(244,243,240,0.5)] max-w-[480px] leading-[1.7] ">
            All sites are mobile-responsive, fully secured, and yours to keep. Pay up front, or spread it over 12 months with hosting and the Care Plan included.
          </p>
          <p className="mt-5 max-w-[480px] text-[15px] md:text-base font-medium leading-[1.7] text-white">
            These are my custom builds. On a tighter budget?{' '}
            <Link href="/2027" className="flyer-glow text-[#ffd083] underline underline-offset-4">My 2027 flyer has starter websites.</Link>
          </p>
        </div>
      </div>

      {/* Cyan gradient rule (phones) */}
      <div
        aria-hidden="true"
        className="md:hidden h-px mx-6 mb-1"
        style={{ background: 'linear-gradient(90deg, rgba(8,145,178,0.6) 0%, rgba(8,145,178,0.2) 50%, transparent 100%)' }}
      />

      {/* Founding-client rate note */}
      <div className="flex items-center gap-2 md:gap-2.5 mx-6 mt-4 md:mx-0 md:mt-0 md:mb-6 text-[12px] font-medium text-[#0891b2]">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#0891b2]" aria-hidden="true" />
        Founding-client rates for my next 3 custom website clients.
      </div>

      {/* Cards: swipe carousel on phones, three-column grid from md */}
      <div data-genie-section="websites" className="mt-2 mb-8 md:m-0">
        <PricingCards cards={pricingCards} />
        <p className="mx-6 md:mx-0 mt-4 text-center text-[13px] text-[rgba(244,243,240,0.55)]">
          Prefer to spread it further? 24-month plans from $99/month —{' '}
          <a href={askLink('a 24-month website plan')} className="text-[#22c3e6] underline underline-offset-2">ask me</a>.
        </p>
      </div>
    </section>
  );
}
