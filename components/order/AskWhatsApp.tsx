import { CONTACT } from '@/lib/contact';

const WA_PATH =
  'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.9-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z';

/** WhatsApp link with a question about a product already typed in. */
export function askLink(product: string) {
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(`Hi Liam! I have a question about ${product} before I buy.`)}`;
}

/**
 * "Ask first" option that sits beside a buy button.
 * Without `label` it's a round icon button; with `label` it's a small text link.
 */
export default function AskWhatsApp({
  product, label, size = 34, className = '',
}: { product: string; label?: string; size?: number; className?: string }) {
  const common = {
    href: askLink(product),
    target: '_blank',
    rel: 'noopener noreferrer',
    title: `Ask about ${product} on WhatsApp`,
  };
  if (label) {
    return (
      <a {...common} className={`relative z-10 inline-flex items-center gap-1.5 font-medium text-[rgba(244,243,240,0.55)] hover:text-[#25D366] no-underline transition-colors ${className}`}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg>
        {label}
      </a>
    );
  }
  return (
    <a
      {...common}
      aria-label={`Ask about ${product} on WhatsApp first`}
      className={`relative max-md:after:absolute max-md:after:-inset-2 max-md:after:content-[''] z-10 shrink-0 inline-flex items-center justify-center rounded-lg text-[rgba(244,243,240,0.45)] hover:text-[#25D366] hover:bg-[rgba(37,211,102,0.1)] transition-colors ${className}`}
      style={{ width: size, height: size }}
    >
      <svg width={Math.round(size * 0.45)} height={Math.round(size * 0.45)} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg>
    </a>
  );
}
