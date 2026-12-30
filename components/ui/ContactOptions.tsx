import { CONTACT } from '@/lib/contact';

const icon = { width: 17, height: 17, viewBox: '0 0 24 24', 'aria-hidden': true } as const;
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const OPTIONS = [
  {
    label: 'WhatsApp',
    href: CONTACT.whatsapp,
    glyph: <svg {...icon} {...stroke}><path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.3z" /><path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l.5-1.8-2.2-1-.9.9a5.500 5.500 0 0 1-2-2l.9-.9-1-2.200z" /></svg>,
  },
  {
    label: 'Call',
    href: `tel:${CONTACT.phone.replace(/\s/g, '')}`,
    glyph: <svg {...icon} {...stroke}><path d="M5 3.500h3.500l1.700 4.300-2.100 1.500a12 12 0 0 0 6.600 6.600l1.500-2.100 4.300 1.700V19a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.700 2 2 0 0 1 5 3.500z" /></svg>,
  },
  {
    label: 'Facebook',
    href: CONTACT.facebook,
    glyph: <svg {...icon} fill="currentColor"><path d="M13.500 21v-7.500H16l.5-3h-3V8.700c0-.9.4-1.700 1.700-1.700h1.400V4.300S15.400 4 14.200 4c-2.500 0-4 1.500-4 4.200v2.300H7.500v3h2.700V21z" /></svg>,
  },
  {
    label: 'Email',
    href: `mailto:${CONTACT.email}`,
    glyph: <svg {...icon} {...stroke}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.500 7l8.500 6 8.500-6" /></svg>,
  },
].filter((o) => o.href);

/** Direct ways to reach Liam, shown above the form. An option with no address stays hidden. */
export default function ContactOptions() {
  return (
    <ul className="m-0 mb-10 flex list-none flex-wrap justify-center gap-3 p-0">
      {OPTIONS.map(({ label, href, glyph }) => {
        const web = href.startsWith('http');
        return (
          <li key={label}>
            <a
              href={href}
              {...(web ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[rgba(126,227,247,0.3)] px-5 text-[14px] font-medium text-[#f4f3f0] no-underline transition-colors hover:border-[#7ee3f7] hover:text-[#7ee3f7]"
            >
              {glyph}
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
