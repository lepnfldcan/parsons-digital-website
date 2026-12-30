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
    a: "Yes. Your domain, the site's code and every account (hosting, Google, email) are set up in your name. Once your site is paid in full, there's no contract tying you to me.",
  },
  {
    q: 'Who hosts it?',
    a: "Your site runs on Vercel, a fast, secure hosting platform, in an account in your name. For most small sites it's free. Monthly plans are optional extras, never required.",
  },
  {
    q: 'How does payment work?',
    a: 'Everything is paid securely through Stripe, and you pay the price shown at checkout. Fixes and shop items are one-off payments. For a custom website, a 50% deposit books your spot and the rest is due when your site goes live, or you can pay monthly over 24 months. Monthly plans are billed to your card each month, with no lock-in.',
    note: 'Stripe emails your receipt.',
  },
  {
    q: 'Can I pay for a custom website monthly?',
    a: 'Yes. Instead of paying up front, you can pay monthly for 24 months, and your first month books your spot. Founding prices for my first 10 monthly clients are $99, $149 or $199 a month for Quick Launch, Professional or Premium (regular $119, $169 or $229). Hosting and the Care Plan are included the whole time. You can pay off the rest of the build price at any time, with no fee. After 24 months the site is fully yours, and you can keep the Care Plan or stop.',
    note: 'Until it is paid off, the site stays on my hosting. If payments stop, the site goes offline until they restart or the balance is paid. Your domain is always in your name.',
  },
  {
    q: "What if I don't love the first design?",
    a: 'Every package includes revision rounds: 2 for Quick Launch and 3 for Professional and Premium. We adjust until it feels right.',
  },
  {
    q: 'How long does it take?',
    a: 'Fixes and shop items are usually done within 48 hours. Custom websites take about 2 weeks for Quick Launch, 3 to 4 weeks for Professional and 5 to 6 weeks for Premium.',
  },
  {
    q: 'What happens after my fix or website is done?',
    a: 'It’s yours to keep, with nothing more to pay. Premium websites include 30 days of support. If you’d like ongoing help after that, just ask.',
  },
  {
    q: 'Do you work with clients outside Mexico?',
    a: 'Yes. I work remotely with businesses across Canada, the US and Mexico, by email, video or WhatsApp.',
  },
  {
    q: 'What am I agreeing to when I pay?',
    a: 'Each service has short, plain-language terms on my terms page at parsonsdigital.com/terms: what’s included, whether it’s a one-off payment or monthly, and how to cancel. At Stripe checkout you tick a box to agree to those terms before you pay. Monthly plans have no lock-in, and you can cancel any time.',
  },
];
