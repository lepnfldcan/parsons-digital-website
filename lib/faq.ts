export interface FaqItem {
  q: string;
  a: string;
}

// Text in [square brackets] is a placeholder: replace it with the real answer before deploying.
export const faqs: FaqItem[] = [
  {
    q: 'Do I own my website?',
    a: "Yes. [Confirm what the client owns: domain, site files, accounts.] There's no contract tying you to me.",
  },
  {
    q: 'Who hosts it?',
    a: '[Your hosting answer.] Monthly plans like maintenance and AI hosting are optional extras, never required.',
  },
  {
    q: 'How does payment work?',
    a: '[Deposit and when the rest is due.] Prices are in [currency].',
  },
  {
    q: "What if I don't love the first design?",
    a: 'Every package includes revision rounds: 2 for Quick Launch and 3 for Professional and Premium. We adjust until it feels right.',
  },
  {
    q: 'How long does it take?',
    a: 'Quick Launch takes about 2 weeks, Professional 3 to 4 weeks, and Premium 5 to 6 weeks. Shop items are usually done within 48 hours.',
  },
  {
    q: 'What happens after launch?',
    a: 'Premium includes 30 days of support. For ongoing updates and backups, Site Maintenance is $100 a month.',
  },
  {
    q: 'Do you work with clients outside Mexico?',
    a: 'Yes. I work remotely with businesses across Canada, the US and Mexico, by email, video or WhatsApp.',
  },
];
