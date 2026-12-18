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
    a: "Yes. Your domain, the site's code and every account (hosting, Google, email) are set up in your name. There's no contract tying you to me.",
  },
  {
    q: 'Who hosts it?',
    a: "Your site runs on Vercel, a fast, secure hosting platform, in an account in your name. For most small sites it's free. Monthly plans like maintenance and AI hosting are optional extras, never required.",
  },
  {
    q: 'How does payment work?',
    a: 'Everything is paid securely through Stripe. For websites, a 50% deposit books your spot, and the rest is due when your site goes live. Shop items are paid up front, and monthly plans are billed to your card each month. Prices are in US dollars.',
    note: 'Canadian clients pay in CAD: Quick Fix $39 CAD (founding price), booking setup $129 CAD.',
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
    a: 'Your fix is yours to keep, with nothing more to pay. If you’d like ongoing help, you can join the Website and Google care plan. It covers hosting, updates, small edits, your Google profile, review replies and help getting new reviews. Founding clients pay $69 a month for the first 6 months, then $99 a month, in US dollars. You can cancel any time, with no fees.',
  },
  {
    q: 'Do you work with clients outside Mexico?',
    a: 'Yes. I work remotely with businesses across Canada, the US and Mexico, by email, video or WhatsApp.',
  },
  {
    q: 'How long do founding prices last?',
    a: 'Founding prices are for my first 10 small-fix clients and my next 3 website clients. Once those spots are filled, regular prices apply.',
  },
];
