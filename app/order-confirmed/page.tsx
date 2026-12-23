import { Metadata } from 'next';
import Link from 'next/link';
import { pageUrls } from '@/lib/seo';
import { CONTACT } from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Payment received — Parsons Digital',
  description: 'Your payment went through. Here’s what happens next.',
  robots: { index: false, follow: false },
  ...pageUrls('/order-confirmed'),
};

/** Where every Stripe Payment Link sends the client after paying. */
export default function OrderConfirmed() {
  return (
    <main className="bg-[#1e2530] flex-1 flex items-center justify-center" style={{ minHeight: 'calc(100vh - 140px)' }}>
      <div className="text-center px-6 py-16 max-w-[520px] mx-auto">
        <div aria-hidden="true" className="w-16 h-16 rounded-full mx-auto mb-7 flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.22)' }}>
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="5,13 11,19 21,7" /></svg>
        </div>
        <h1 className="text-[28px] font-extrabold tracking-[-0.02em] text-[#f4f3f0] mb-3">Payment received. Thank you!</h1>
        <p className="text-[15px] leading-[1.7] text-[rgba(244,243,240,0.6)] mb-3">
          Stripe has emailed your receipt. I&apos;ll message you within one business day to get started and ask for anything I need.
        </p>
        <p className="text-[15px] leading-[1.7] text-[rgba(244,243,240,0.6)] mb-9">
          The terms you agreed to are on my <Link href="/terms" className="text-[#22c3e6] no-underline">terms page</Link>. Questions? Message me on{' '}
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[#22c3e6] no-underline">WhatsApp</a>.
        </p>
        <Link href="/" className="inline-block px-7 py-3 rounded-lg text-[14px] font-semibold no-underline text-[#0891b2]" style={{ background: 'rgba(8,145,178,0.08)', border: '1px solid rgba(8,145,178,0.35)' }}>
          Back to home
        </Link>
      </div>
    </main>
  );
}
