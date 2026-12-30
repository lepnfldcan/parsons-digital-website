export interface FaqItem {
  q: string;
  a: string;
  /** Extra line shown as its own paragraph under the answer (and included in the FAQPage JSON-LD). */
  note?: string;
}

/** The full answer text, exactly as it reads on the page. Used for the FAQPage structured data. */
export const faqAnswerText = (item: FaqItem) => (item.note ? `${item.a} ${item.note}` : item.a);

export const faqs: FaqItem[] = [
  {
    q: 'Do I own my website?',
    a: 'Yes. Your domain, your content and your accounts stay in your name, and the site is yours once it’s paid in full. There’s no contract tying you to me.',
  },
  {
    q: 'Who hosts it?',
    a: 'I host your site on Vercel, a fast, secure platform, and look after it for you — managed hosting is included with the Care Plan and with monthly website plans. Your domain is always registered in your name. If you’d rather host it yourself, I’ll help you move it to an account in your name; any hosting fees there are yours.',
  },
  {
    q: 'What’s the difference between the flyer websites and custom websites?',
    a: 'Flyer sites are starter websites — fast, focused, one round of changes. Custom builds are designed from scratch around your business, with more pages, motion and SEO, from $1,200. Not sure which you need? Ask me.',
  },
  {
    q: 'How does payment work?',
    a: 'Everything is paid securely through Stripe, and you pay the price shown at checkout. Fixes and shop items are one-off payments. For a custom website, a 50% deposit books your spot and the rest is due at launch, or you can pay monthly over 24 months with hosting and the Care Plan included.',
    note: 'Stripe emails your receipt.',
  },
  {
    q: 'Can I pay for a custom website monthly?',
    a: 'Yes — over 12 or 24 months, with hosting and the Care Plan included the whole time. Founding prices for my first 10 monthly-plan clients: Quick Launch $149/mo for 12 months or $99/mo for 24; Professional $249 or $149; Premium $349 or $199. Your first payment books your spot. A monthly website plan is a payment plan for work I’m building for you, not a cancel-any-time subscription — but you can pay it off early at any time with no fee, and once it’s paid off the site is fully yours.',
    note: 'Until then it stays on my hosting. If a payment fails, I’ll email you; if it isn’t fixed within 14 days, the site pauses until payments restart or the balance is paid. Your domain is always in your name.',
  },
  {
    q: "What if I don't love the first design?",
    a: 'Every package includes revision rounds: 2 for Quick Launch and 3 for Professional and Premium. We adjust until it feels right.',
  },
  {
    q: 'How long does it take?',
    a: 'Fixes and shop items are usually done within 2 business days. Custom websites take about 2 weeks for Quick Launch, 3 to 4 weeks for Professional and 5 to 6 weeks for Premium.',
  },
  {
    q: 'Do you work with clients outside Mexico?',
    a: 'Yes. I work remotely with businesses across Canada, the US and Mexico, by email, video or WhatsApp.',
  },
  {
    q: 'What happens after my fix or website is done?',
    a: 'It’s yours to keep, with nothing more to pay. Premium websites include 30 days of support. If you’d like ongoing help — hosting, edits, your Google profile and reviews — the Care Plan covers it. It’s always optional.',
  },
  {
    q: 'What am I agreeing to when I pay?',
    a: 'Each service has short, plain-language terms on my terms page: what’s included, whether it’s a one-off payment or monthly, and how to cancel. At Stripe checkout you tick a box to agree before you pay.',
  },
];
