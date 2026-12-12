import type { Metadata } from 'next';
import ButtonPrimary from '@/components/ui/ButtonPrimary';

export const metadata: Metadata = {
  title: 'Page Not Found | Parsons Digital',
  description: "This page doesn't exist. Head back to the Parsons Digital homepage.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      className="bg-[#1e2530] flex-1 flex items-center justify-center"
      style={{ minHeight: 'calc(100vh - 140px)' }}
    >
      <div className="text-center px-6 py-24 max-w-[560px] mx-auto">
        <div
          aria-hidden="true"
          className="inline-block px-[0.08em] font-extrabold leading-none tracking-[-0.04em] text-[clamp(96px,22vw,160px)] bg-clip-text text-transparent mb-6"
          style={{
            fontFamily: 'var(--font-syne), sans-serif',
            backgroundImage: 'linear-gradient(160deg, #f4f3f0 0%, rgba(244,243,240,0.25) 100%)',
          }}
        >
          4<span style={{ WebkitTextFillColor: '#0891b2' }}>0</span>4
        </div>
        <h1
          className="text-[28px] font-extrabold text-[#f4f3f0] tracking-[-0.02em] mb-3"
          style={{ fontFamily: 'var(--font-syne), sans-serif' }}
        >
          This page doesn&apos;t exist.
        </h1>
        <p className="text-[15px] text-[rgba(244,243,240,0.5)] leading-[1.7] mb-9">
          The link may be old or mistyped. Everything you need is on the homepage.
        </p>
        <ButtonPrimary href="/">Back to the homepage</ButtonPrimary>
      </div>
    </main>
  );
}
