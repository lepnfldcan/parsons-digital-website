import { Metadata } from 'next';
import { pageUrls } from '@/lib/seo';
import { VISIBLE_TERMS as TERMS, TERMS_UPDATED } from '@/lib/terms';

export const metadata: Metadata = {
  title: 'Terms — Parsons Digital',
  description: 'Plain-language terms for each Parsons Digital service: what’s included, billing and cancelling.',
  // Draft terms: keep out of search until Liam has reviewed them.
  robots: { index: false, follow: true },
  ...pageUrls('/terms'),
};

export default function Terms() {
  return (
    <main className="bg-[#1e2530] flex-1">
      <div className="max-w-[760px] mx-auto px-6 py-16 md:py-24">
        <h1 className="text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#f4f3f0] mb-3">Terms</h1>
        <p className="text-[15px] text-[rgba(244,243,240,0.55)] mb-8">Last updated {TERMS_UPDATED}. Short and plain, one section per service.</p>
        <nav aria-label="Sections" className="flex flex-wrap gap-2 mb-12">
          {TERMS.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="text-[13px] font-medium px-3 py-2 rounded-full no-underline text-[#22c3e6] border border-[rgba(8,145,178,0.4)] hover:bg-[rgba(8,145,178,0.12)]">{t.title}</a>
          ))}
        </nav>
        {TERMS.map((t) => (
          <section key={t.id} id={t.id} className="scroll-mt-24 mb-14">
            <h2 className="text-[24px] md:text-[28px] font-extrabold tracking-[-0.02em] text-[#f4f3f0] mb-3">{t.title}</h2>
            <p className="text-[16px] leading-[1.7] text-[rgba(244,243,240,0.75)] mb-5">{t.intro}</p>
            <ol className="flex flex-col gap-4 list-decimal pl-5 marker:text-[#7a8494]">
              {t.points.map(([label, text]) => (
                <li key={label} className="text-[15px] leading-[1.7] text-[rgba(244,243,240,0.7)] pl-1">
                  <strong className="text-[#f4f3f0] font-semibold">{label}:</strong> {text}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}
