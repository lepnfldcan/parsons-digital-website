import SectionEyebrow from '@/components/ui/SectionEyebrow';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { CARE_PLAN, FIVE_STAR_STARTER } from '@/lib/care-plan';
import AskWhatsApp, { askLink } from '@/components/order/AskWhatsApp';

const card = {
  background: 'rgba(244,243,240,0.035)',
  border: '1px solid rgba(244,243,240,0.08)',
};

function Check({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 w-3 h-3 mt-[3px]">
      <polyline points="2,6 5,9 10,3" />
    </svg>
  );
}

function PayButton({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-[11px] text-[13px] font-semibold text-white no-underline bg-[#0891b2] hover:bg-[#0779a0] transition-colors duration-200"
    >
      {children}
      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

/** Care plan (monthly) + Five-Star Starter (one-time), under the power-ups in the Shop section. */
export default function CarePlan() {
  return (
    <div id="care-plan" className="mt-14 md:mt-20 scroll-mt-24" data-genie-section="care-plan">
      <SectionEyebrow>Care plan</SectionEyebrow>
      <RevealWrapper>
        <div className="grid gap-3 md:gap-4 md:grid-cols-[3fr_2fr]">
          {/* Care plan */}
          <article className="relative overflow-hidden flex flex-col rounded-2xl md:rounded-[20px] p-5 md:p-7" style={{ ...card, background: 'linear-gradient(165deg, rgba(8,145,178,0.08) 0%, rgba(244,243,240,0.03) 60%)' }}>
            <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#22c3e6] mb-2">{CARE_PLAN.name}</div>
            <h3 className="text-[20px] md:text-[24px] font-extrabold tracking-[-0.02em] leading-[1.2] text-[#f4f3f0] mb-2.5">{CARE_PLAN.heading}</h3>
            <p className="text-[13px] md:text-[14px] font-light leading-[1.65] text-[rgba(244,243,240,0.6)] mb-4">{CARE_PLAN.intro}</p>
            <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7a8494] mb-2">What’s included</div>
            <ul className="flex flex-col gap-2 mb-5">
              {CARE_PLAN.includes.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[12.5px] md:text-[13.5px] leading-[1.45] text-[rgba(244,243,240,0.8)]"><Check color="#22c3e6" />{p}</li>
              ))}
            </ul>
            <div className="mt-auto pt-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between" style={{ borderTop: '1px solid rgba(244,243,240,0.08)' }}>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[28px] font-extrabold text-[#f4f3f0] tracking-[-0.02em] leading-none">{CARE_PLAN.price}<span className="text-[15px] font-semibold text-[rgba(244,243,240,0.6)]">{CARE_PLAN.period}</span></span>
                  <span className="text-[13px] font-medium text-[#7a8494] line-through"><span className="sr-only">Regular price </span>{CARE_PLAN.regularPrice}/mo</span>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-[1.5] text-[#7a8494] md:max-w-[340px]"><span className="font-semibold text-[#22c3e6]">Launch price:</span> {CARE_PLAN.price} {CARE_PLAN.terms} <a href="/terms#care-plan" className="underline underline-offset-2 hover:text-[#f4f3f0]">Terms</a></p>
                <p className="mt-1 text-[11px] leading-[1.5] text-[#7a8494] md:max-w-[340px]">{CARE_PLAN.finePrint}</p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
                <PayButton href={CARE_PLAN.stripeUrl || askLink('the Care Plan')} label={`Start the ${CARE_PLAN.name} for ${CARE_PLAN.price} a month, pay securely with Stripe`}>Start for {CARE_PLAN.price}/mo</PayButton>
                <AskWhatsApp product="the Care Plan" label="Ask about the Care Plan" className="text-[12px]" />
              </div>
            </div>
          </article>

          {/* Five-Star Starter */}
          <article className="relative overflow-hidden flex flex-col rounded-2xl md:rounded-[20px] p-5 md:p-7" style={{ ...card, background: 'rgba(244,243,240,0.03)' }}>
            <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#7a8494] mb-2">{FIVE_STAR_STARTER.name}</div>
            <h3 className="text-[20px] md:text-[22px] font-extrabold tracking-[-0.02em] leading-[1.2] text-[#f4f3f0] mb-2.5">{FIVE_STAR_STARTER.heading}</h3>
            <p className="text-[13px] md:text-[14px] font-light leading-[1.65] text-[rgba(244,243,240,0.6)] mb-4">{FIVE_STAR_STARTER.intro}</p>
            <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7a8494] mb-2">What’s included</div>
            <ul className="flex flex-col gap-2 mb-5">
              {FIVE_STAR_STARTER.includes.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[12.5px] md:text-[13.5px] leading-[1.45] text-[rgba(244,243,240,0.8)]"><Check color="#22c3e6" />{p}</li>
              ))}
            </ul>
            <div className="mt-auto pt-4 flex flex-col gap-3" style={{ borderTop: '1px solid rgba(244,243,240,0.08)' }}>
              <div>
                <span className="text-[28px] font-extrabold text-[#f4f3f0] tracking-[-0.02em] leading-none">{FIVE_STAR_STARTER.price}<span className="text-[15px] font-semibold text-[rgba(244,243,240,0.6)]">{FIVE_STAR_STARTER.period}</span></span>
                <p className="mt-1.5 text-[11.5px] leading-[1.5] text-[#7a8494]"><span className="font-semibold text-[#22c3e6]">Launch price:</span> {FIVE_STAR_STARTER.price} {FIVE_STAR_STARTER.terms}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <PayButton href={FIVE_STAR_STARTER.stripeUrl} label={`Order ${FIVE_STAR_STARTER.name} for ${FIVE_STAR_STARTER.price} setup, pay securely with Stripe`}>Order · {FIVE_STAR_STARTER.price} setup</PayButton>
                <AskWhatsApp product={FIVE_STAR_STARTER.name} label="Ask first" className="text-[12px]" />
              </div>
            </div>
          </article>
        </div>
      </RevealWrapper>
    </div>
  );
}
