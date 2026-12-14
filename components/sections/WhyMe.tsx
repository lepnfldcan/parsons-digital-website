import Image from 'next/image';
import SectionEyebrow from '@/components/ui/SectionEyebrow';
import RevealWrapper from '@/components/ui/RevealWrapper';

const STATS = [
  { value: '6–12', unit: 'hr', label: 'Support response time' },
  { value: '100', unit: '%', label: 'Mobile-responsive builds' },
  { value: 'Forever', unit: '.', label: 'You own every file, every line of code' },
];

export default function WhyMe() {
  return (
    <section id="about" className="max-w-[1200px] mx-auto py-20 px-6 md:py-[120px] md:px-[60px]">
      {/* Phones: label, photo, then text. md and up: photo on the left, label + text on the right. */}
      <div className="flex flex-col md:grid md:grid-cols-[1fr_1.4fr] md:gap-x-20 md:items-center">
        <SectionEyebrow num="04" mobileMb="mb-6" className="md:col-start-2 md:row-start-1 md:self-end">
          Why Me
        </SectionEyebrow>

        {/* Photo: cyan offset shadow on phones, accent box on desktop */}
        <RevealWrapper className="md:col-start-1 md:row-start-1 md:row-span-2">
          <div className="relative w-full max-w-[280px] mx-auto mb-8 rounded-xl shadow-[10px_10px_0_rgba(8,145,178,0.4)] md:max-w-none md:mx-0 md:mb-0 md:shadow-none">
            <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden border border-[rgba(244,243,240,0.18)] md:border-0">
              <Image
                src="/images/liam.jpg"
                alt="Liam Parsons"
                fill
                className="object-cover object-[center_15%]"
                sizes="(max-width: 768px) 280px, 40vw"
              />
            </div>
            <div aria-hidden="true" className="hidden md:block absolute -bottom-5 -right-5 w-[120px] h-[120px] border-2 border-[rgba(8,145,178,0.3)] rounded-xl pointer-events-none" />
          </div>
        </RevealWrapper>

        <div className="md:col-start-2 md:row-start-2 md:self-start">
          <RevealWrapper>
            <p className="text-[clamp(20px,5vw,28px)] md:text-[clamp(22px,3vw,32px)] font-bold leading-[1.3] tracking-[-0.01em] text-[#f4f3f0] mb-7">
              I&apos;m not an agency.<br />
              <em className="not-italic text-[#0891b2]">I&apos;m one person</em> who builds,<br />
              responds, and follows through.
            </p>
          </RevealWrapper>

          <RevealWrapper delay={100}>
            <p className="text-[15px] font-light leading-[1.75] md:leading-[1.8] text-[#f4f3f0] md:text-[rgba(244,243,240,0.55)] mb-7 md:mb-9">
              Most web people disappear after launch. I don&apos;t. You&apos;ll have my direct contact, and your site will get the attention it deserves. No account managers. No hand-offs. Just me.
            </p>
          </RevealWrapper>

          <RevealWrapper delay={200}>
            <p className="text-[13px] text-[rgba(244,243,240,0.4)] leading-[1.7]">
              Got a project in mind? Reach out — I&apos;ll get back to you same day.<br />
              <a
                href="mailto:liam@parsonsdigital.com"
                className="inline-block py-2.5 min-h-[44px] font-semibold tracking-[0.01em] text-[#0891b2] no-underline hover:underline md:inline md:p-0 md:min-h-0 md:font-normal md:tracking-normal"
              >
                liam@parsonsdigital.com<span className="md:hidden"> →</span>
              </a>
            </p>
          </RevealWrapper>

          {/* Stats: three equal centred columns on phones, a left-aligned row on desktop */}
          <RevealWrapper delay={300}>
            <div className="flex items-start justify-center w-full mt-9 pt-8 md:justify-start md:gap-10 md:mt-10 md:pt-10 border-t border-[rgba(244,243,240,0.08)]">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex-1 flex flex-col items-center text-center px-2 md:flex-none md:block md:text-left md:px-0 ${
                    i < STATS.length - 1 ? 'border-r border-[rgba(244,243,240,0.08)] md:border-r-0' : ''
                  }`}
                >
                  <div className="text-[26px] md:text-[28px] font-extrabold text-[#f4f3f0] tracking-[-0.03em] md:tracking-[-0.02em] leading-none md:leading-normal mb-1.5 md:mb-1 whitespace-nowrap">
                    {s.value}<span className="text-[#0891b2]">{s.unit}</span>
                  </div>
                  <div className="text-[10px] md:text-[11px] text-[#7a8494] leading-[1.4] max-w-[96px] md:max-w-none">{s.label}</div>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}
