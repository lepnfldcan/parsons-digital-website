import { CONTACT } from '@/lib/contact';

// One footer for every screen size.
// Phones: stacked and centred, with the email as a button above the contact details.
// md and up: wordmark left; name, phone · email and location right-aligned.
export default function Footer() {
  return (
    <footer className="border-t border-[rgba(244,243,240,0.08)] w-full">
      <div className="flex flex-col items-center text-center gap-5 px-6 py-12 md:flex-row md:items-start md:justify-between md:text-left md:gap-0 md:px-[60px] md:py-8">
        {/* Wordmark */}
        <div className="flex items-baseline gap-0 text-[13px] font-extrabold text-[#f4f3f0] tracking-[-0.02em]">
          <span>Parsons</span>
          <span className="text-[#0891b2] mx-0.5">/</span>
          <em className="font-light not-italic">Digital</em>
        </div>

        {/* Contact details. Flex order puts the email button first on phones and inline after the phone on desktop. */}
        <div className="flex flex-col items-center gap-5 text-[11px] leading-[1.9] md:flex-row md:flex-wrap md:justify-end md:items-baseline md:gap-0 md:text-right md:max-w-[420px]">
          <a
            href={`mailto:${CONTACT.email}`}
            className="order-first md:order-4 inline-flex items-center gap-2 leading-normal md:leading-[1.9] no-underline transition-[border-color,color] duration-200 bg-[rgba(244,243,240,0.06)] text-[rgba(244,243,240,0.6)] font-semibold text-[12px] px-5 py-2.5 rounded-[7px] border border-[rgba(244,243,240,0.12)] hover:border-[rgba(244,243,240,0.25)] hover:text-[#f4f3f0] md:bg-transparent md:text-[rgba(244,243,240,0.3)] md:font-normal md:text-[11px] md:tracking-[0.04em] md:p-0 md:rounded-none md:border-0"
          >
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="md:hidden">
              <path d="M2 3h10a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" stroke="currentColor" strokeWidth="1.2" />
              <path d="M1 4l6 4 6-4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            {CONTACT.email}
          </a>

          <div className="tracking-[0.03em] text-[rgba(244,243,240,0.35)] md:contents md:tracking-[0.04em]">
            <div className="md:order-1 md:w-full text-[rgba(244,243,240,0.55)] font-semibold">Liam Parsons</div>
            <a href="tel:+525545402582" className="md:order-2 text-[rgba(244,243,240,0.35)] md:text-[rgba(244,243,240,0.3)] no-underline hover:text-[#f4f3f0]">
              {CONTACT.phone}
            </a>
          </div>
          <span aria-hidden="true" className="hidden md:inline md:order-3 text-[rgba(244,243,240,0.3)] tracking-[0.04em]">&nbsp;·&nbsp;</span>

          <div className="md:order-5 md:w-full text-[rgba(244,243,240,0.2)] tracking-[0.04em] leading-[1.7] md:leading-[1.9]">
            {CONTACT.website} &nbsp;·&nbsp; {CONTACT.location} &nbsp;·&nbsp;{' '}
            <a href="/terms" className="text-[rgba(244,243,240,0.35)] no-underline hover:text-[#f4f3f0]">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
