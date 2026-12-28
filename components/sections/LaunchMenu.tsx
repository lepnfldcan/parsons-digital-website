import Link from 'next/link';
import SectionEyebrow from '@/components/ui/SectionEyebrow';
import RevealWrapper from '@/components/ui/RevealWrapper';
import AskWhatsApp, { askLink } from '@/components/order/AskWhatsApp';
import { LAUNCH, LAUNCH_GROUPS, type LaunchItem } from '@/lib/launch-2027';

/**
 * Homepage pricing during the 2027 launch: the launch menu, in the site's own style.
 * Same data as /2027 (lib/launch-2027.ts), so the two pages can't disagree.
 * Each card carries data-genie-section={item.id} so Lelebot can point at it.
 */
function Card({ item }: { item: LaunchItem }) {
  const href = item.stripeUrl || askLink(item.name);
  return (
    <article
      data-genie-section={item.id}
      className="relative h-full flex flex-col rounded-2xl p-5 md:p-6"
      style={{
        background: 'rgba(244,243,240,0.035)',
        border: `1px solid ${item.featured ? 'rgba(8,145,178,0.55)' : 'rgba(244,243,240,0.08)'}`,
      }}
    >
      <h4 className="text-[17px] md:text-[18px] font-extrabold tracking-[-0.01em] text-[#f4f3f0] leading-[1.2] mb-1.5">{item.name}</h4>
      <p className="text-[13px] md:text-[13.5px] font-light leading-[1.55] text-[rgba(244,243,240,0.6)] mb-4">{item.tagline}</p>
      {item.includes && (
        <ul className="list-none p-0 m-0 mb-4 flex flex-col gap-1 text-[13px] text-[rgba(244,243,240,0.8)]">
          {item.includes.map((x) => (
            <li key={x} className="flex gap-2"><span aria-hidden="true" className="text-[#22c3e6]">✓</span>{x}</li>
          ))}
        </ul>
      )}

      <div className="mt-auto">
        <div className="flex items-baseline gap-2">
          <span className="text-[30px] font-extrabold tracking-[-0.02em] text-[#f4f3f0] leading-none">
            {item.price}
            {item.period && <span className="text-[14px] font-semibold text-[rgba(244,243,240,0.6)]">{item.period}</span>}
          </span>
          {item.regularPrice && (
            <span className="text-[13px] font-medium text-[#7a8494] line-through">
              <span className="sr-only">Regular price </span>{item.regularPrice}
            </span>
          )}
        </div>
        {item.note && <p className="mt-1.5 text-[12px] leading-[1.5] text-[#7a8494]">{item.note}</p>}
        {item.installment && (
          <p className="mt-1 text-[12.5px] leading-[1.5] font-medium text-[rgba(244,243,240,0.8)]">
            Or 3 monthly payments of {item.installment.amount}
            {item.installment.stripeUrl && <>{' '}<a href={item.installment.stripeUrl} className="underline underline-offset-2 font-semibold">Pay monthly</a></>}
          </p>
        )}
        <p className="mt-1 text-[12px] leading-[1.5] text-[#7a8494]">
          {item.billing}{' '}
          <Link href={`/terms#${item.terms}`} className="underline underline-offset-2 hover:text-[#f4f3f0]">Terms</Link>
        </p>
        {item.finePrint && <p className="mt-1 text-[11px] leading-[1.5] text-[#7a8494]">{item.finePrint}</p>}

        <div className="mt-4 flex items-center gap-2">
          <a
            href={href}
            aria-label={item.stripeUrl ? `Buy ${item.name} for ${item.price}${item.period ?? ''}, pay securely with Stripe` : `Ask about ${item.name} on WhatsApp`}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg py-[11px] text-[13px] font-semibold text-white no-underline bg-[#0891b2] hover:bg-[#0779a0] transition-colors"
          >
            {item.stripeUrl ? 'Buy now' : 'Ask on WhatsApp'}
          </a>
          {item.stripeUrl && <AskWhatsApp product={item.name} size={40} />}
        </div>
      </div>
    </article>
  );
}

export default function LaunchMenu() {
  return (
    <section id="launch" className="max-w-[1200px] mx-auto py-20 px-6 md:py-[120px] md:px-[60px]">
      <RevealWrapper>
        <div className="mb-8 md:mb-12 md:grid md:grid-cols-2 md:gap-10 md:items-end">
          <div>
            <SectionEyebrow num="02">Launch specials</SectionEyebrow>
            <h2 className="text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0]">
              {LAUNCH.year} launch specials.
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-[14px] md:text-base font-light text-[rgba(244,243,240,0.5)] max-w-[480px] leading-[1.7] md:self-end">
            Selected quick wins and starter websites at launch prices, for orders placed by {LAUNCH.ends}. Looking for something bigger? My custom websites and full range of services are below.
          </p>
        </div>
      </RevealWrapper>

      <div className="flex flex-col gap-12 md:gap-16">
        {LAUNCH_GROUPS.map((g) => (
          <div key={g.id} data-genie-section={g.id}>
            <div className="mb-4 md:mb-5">
              <h3 className="text-[20px] md:text-[22px] font-extrabold tracking-[-0.02em] text-[#f4f3f0]">{g.title}</h3>
              <p className="text-[13.5px] md:text-[14px] font-light text-[rgba(244,243,240,0.55)]">{g.intro}</p>
            </div>
            <RevealWrapper>
              <div className={`grid gap-3 md:gap-4 ${g.items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
                {g.items.map((item) => <Card key={item.id} item={item} />)}
              </div>
            </RevealWrapper>
          </div>
        ))}
      </div>
    </section>
  );
}
