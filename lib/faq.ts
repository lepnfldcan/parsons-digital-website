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
    a: "Yes. Your domain, the site's code and every account (hosting, Google, email) are set up in your name. If you pay up front, there's no contract tying you to me.",
  },
  {
    q: 'Who hosts it?',
    a: "Your site runs on Vercel, a fast, secure hosting platform, in an account in your name. For most small sites it's free. Monthly plans like maintenance and AI hosting are optional extras, never required.",
  },
  {
    q: 'How does payment work?',
    a: 'Everything is paid securely through Stripe. For websites, you can pay once (a 50% deposit books your spot, the rest is due when your site goes live) or monthly. Shop items are one-off payments, and monthly plans are billed to your card each month with no lock-in. Prices are in US dollars.',
    note: 'Canadian clients pay the same number in CAD on launch prices, for example Quick Fix CA$27 and booking setup CA$99. Stripe emails your receipt.',
  },
  {
    q: 'Can I pay for my website monthly?',
    a: 'Yes. Instead of paying up front, you can pay monthly for 24 months, and your first month books your spot. Founding prices for my first 10 monthly clients are $99, $149 or $199 a month (regular $119, $169 or $229), in US dollars. Canadian clients pay the same number in CAD: CA$99, CA$149 or CA$199 a month. Hosting and the Website and Google care plan are included the whole time. You can pay off the rest of the build price at any time, with no fee. After 24 months the site is fully yours, and you can keep the care plan or stop.',
    note: 'Until it is paid off, the site stays on my hosting. If payments stop, the site goes offline until they restart or the balance is paid. Your domain is always in your name.',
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
    a: 'Premium includes 30 days of support. For ongoing updates and backups, Website Maintenance is $100 a month.',
  },
  {
    q: 'What happens after my fix is done?',
    a: 'Your fix is yours to keep, with nothing more to pay. If you’d like ongoing help, you can join the Website and Google care plan. It covers hosting, updates, small edits, your Google profile, review replies and help getting new reviews. At launch prices it’s $27 a month for your first 3 months, then $69 a month, in US dollars. You can cancel any time, with no fees.',
  },
  {
    q: 'Do you work with clients outside Mexico?',
    a: 'Yes. I work remotely with businesses across Canada, the US and Mexico, by email, video or WhatsApp.',
  },
  {
    q: 'How long do launch prices last?',
    a: 'Launch prices are for orders placed by June 30, 2027. The $27 Quick Fix is for my first 20 clients, then it’s $49. Website founding rates are for my next 3 website clients. Whatever you pay, your price is locked for what you bought.',
  },
  {
    q: 'What am I agreeing to when I pay?',
    a: 'Each service has short, plain-language terms on my terms page at parsonsdigital.com/terms: what’s included, whether it’s a one-off payment or monthly, and how to cancel. At Stripe checkout you tick a box to agree to those terms before you pay. Monthly plans have no lock-in, and you can cancel any time.',
  },
];
