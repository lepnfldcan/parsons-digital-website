import SectionLabel from '@/components/ui/SectionLabel';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { faqs } from '@/lib/faq';

function FaqList() {
  return (
    <div className="border-t border-[rgba(244,243,240,0.08)]">
      {faqs.map((item) => (
        <details key={item.q} className="faq-item group border-b border-[rgba(244,243,240,0.08)]">
          <summary className="flex items-center justify-between gap-6 cursor-pointer list-none py-5 md:py-6 text-[16px] md:text-[18px] font-bold tracking-[-0.01em] text-[#f4f3f0] transition-colors duration-200 hover:text-[#0891b2]">
            {item.q}
            <span
              aria-hidden="true"
              className="relative flex-shrink-0 w-4 h-4 text-[#0891b2] transition-transform duration-300 group-open:rotate-45"
            >
              <span className="absolute left-0 top-1/2 w-4 h-[1.5px] -translate-y-1/2 bg-current rounded-full" />
              <span className="absolute top-0 left-1/2 h-4 w-[1.5px] -translate-x-1/2 bg-current rounded-full" />
            </span>
          </summary>
          <p className="pb-6 pr-10 text-[14px] md:text-[15px] font-light leading-[1.7] text-[rgba(244,243,240,0.6)]">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="max-w-[1200px] mx-auto">

      {/* MOBILE ONLY */}
      <div className="md:hidden py-[80px] px-6">
        <span style={{
          fontSize: '9px',
          fontWeight: 800,
          color: 'rgba(8,145,178,0.5)',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          display: 'block',
          marginBottom: '10px',
        }}>
          06 — FAQ
        </span>
        <RevealWrapper>
          <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0] mb-8">
            Questions, answered
          </h2>
        </RevealWrapper>
        <RevealWrapper delay={100}>
          <FaqList />
        </RevealWrapper>
      </div>

      {/* DESKTOP ONLY */}
      <div className="hidden md:block py-[120px] px-[60px]">
        <SectionLabel>FAQ</SectionLabel>
        <div className="grid grid-cols-[1fr_1.6fr] gap-16">
          <RevealWrapper>
            <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0]">
              Questions, answered
            </h2>
          </RevealWrapper>
          <RevealWrapper delay={100}>
            <FaqList />
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}
