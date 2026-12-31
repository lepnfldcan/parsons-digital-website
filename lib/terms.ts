/**
 * Plain-language terms, one section per service. Each Stripe checkout links its section (/terms#id).
 * Copy from the "Parsons Digital service agreements (draft)" doc, Dec 23, 2026.
 * Put live Dec 27, 2026 on Liam's yes, for him to double-check (ideally with a lawyer).
 */
export type TermsSection = { id: string; title: string; intro: string; points: [string, string][] };

export const TERMS_UPDATED = 'December 30, 2026';

export const TERMS: TermsSection[] = [
  {
    id: 'all-services',
    title: 'Terms for every service',
    intro: 'These apply to everything you buy from Parsons Digital. Each service below adds its own terms.',
    points: [
      ['Who I am', 'Parsons Digital is run by Liam Parsons. You can reach me at liam@parsonsdigital.com or on WhatsApp at +52 55 4540 2582.'],
      ['What you pay', 'The price shown at checkout, in the currency shown there. Payments go through Stripe, and Stripe emails your receipt.'],
      ['Currency', 'Prices are charged in Canadian dollars for clients in Canada and in US dollars elsewhere.'],
      ['Launch prices and founding rates', 'The $27 Quick Fix is for January 2027 or the first 10 fixes, whichever comes first. Founding rates are for my first 5 paid clients or until February 15, 2027, whichever comes first. After that, regular rates apply. The price you pay is locked for what you bought.'],
      ['What I need from you', 'Access to the accounts I’m working on (website, domain, Google profile or booking tool) and any text or photos the work needs. Please share access by invite, never by sending me a password. I start once I have it (websites follow the content rule below). If I don’t hear back within 30 days, I may close the order and refund any work I haven’t started.'],
      ['What you own', 'Your domain, your content and your accounts stay in your name. A site I build for you is yours once it’s paid in full. Pay-monthly sites have their own rule below.'],
      ['Refunds', 'If I haven’t started the work, you get a full refund. Once the work is delivered, I don’t refund it, but I’ll fix anything that doesn’t match what you ordered. Monthly plans aren’t refunded for part of a month.'],
      ['Reviews', 'After your work is done, I’ll ask once for an honest review. Leaving one is up to you, and it never changes your price.'],
      ['Third-party costs', 'Domain fees, booking tool fees, paid Google or ad accounts and similar costs are yours unless a service says it covers them.'],
      ['Limits', 'I do careful work, but I can’t promise rankings, bookings or sales. My total responsibility for any problem is limited to what you paid me for that service in the last 3 months.'],
      ['Changes to these terms', 'I may update these terms. Changes don’t affect an order you’ve already paid for, and monthly clients get 30 days’ notice by email.'],
    ],
  },
  {
    id: 'care-plan',
    title: 'Care Plan',
    intro: 'The Care Plan keeps your website and Google profile working every month. Your first month is $27, then it’s $49 a month at the founding rate. The regular rate is $69 a month. You can cancel any time after month 3.',
    points: [
      ['What’s included each month', 'Managed hosting and security updates for your website; up to 30 minutes of small edits, like hours, prices, photos or text; Google Business Profile upkeep; replies to your Google reviews in your voice; and help getting new reviews with a review link and QR code.'],
      ['What’s not included', 'New pages, redesigns, ads and bigger jobs. I’ll quote those separately before I start. Unused edit time doesn’t carry over.'],
      ['Billing', 'Stripe charges your card on the same day each month. At the founding rate, the first month is $27 and each month after that is $49.'],
      ['Cancelling', 'The plan runs for at least 3 months. After month 3, cancel any time by messaging me. It stops at the end of the month you’ve paid for, with no fee.'],
      ['Missed payments', 'Stripe retries a failed payment for up to 2 weeks. If it still fails, I pause the work until the card is updated.'],
      ['If you cancel', 'A site you’ve paid for in full stays yours. I’ll help move its hosting into your own account.'],
      ['Price changes', 'The $49 founding rate is locked for 6 months from the day you sign up. After that it moves to the regular $69 rate, and I email you at least 30 days before.'],
    ],
  },
  {
    id: 'pay-monthly',
    title: 'Pay-monthly website',
    intro: 'Instead of paying up front, you pay for your website monthly for 12 or 24 months, with hosting and the Care Plan included the whole time.',
    points: [
      ['Prices', 'Founding prices for the first 10 monthly clients, for Quick Launch, Professional or Premium: over 12 months, $149, $249 or $349 a month (regular $227, $361 or $527); over 24 months, $99, $149 or $199 a month (regular $119, $169 or $229).'],
      ['Starting', 'Your first monthly payment books your spot, and Stripe charges the same day each month after that.'],
      ['What’s included', 'The website package you picked, with its pages and revision rounds; hosting; and everything in the Care Plan.'],
      ['Paying it off early', 'You can pay off the rest at any time, with no fee. The amount left is the up-front price of your package minus the monthly payments you’ve made, and never less than zero.'],
      ['Hosting until it’s paid off', 'Your site stays on my hosting until it’s paid off. Your domain is always in your name.'],
      ['If payments stop', 'After a failed payment, I’ll email you. If it isn’t fixed within 14 days, the site goes offline until payments restart or the balance is paid. Nothing more is charged once you stop.'],
      ['After your final payment', 'After 12 or 24 months of payments, the site is fully yours. You can keep the Care Plan at its normal price or stop.'],
    ],
  },
  {
    id: 'ai-receptionist',
    title: 'AI receptionist',
    intro: 'An AI phone receptionist answers your calls, takes messages and books jobs, for a $199 setup fee plus $149 a month. You can cancel any time.',
    points: [
      ['Setup', 'I set up the receptionist with your business details, hours, services and booking rules, and test it with you before it goes live.'],
      ['Monthly', 'The $149 covers the phone service, 500 call minutes a month, script updates and a monthly call summary. Extra minutes are $0.25 each, added to the same monthly card charge.'],
      ['Telling callers', 'The receptionist tells callers it’s an automated assistant. If calls are recorded, it says so at the start of the call.'],
      ['What it can’t do', 'It can make mistakes, so check bookings it makes and don’t use it for emergencies. You stay responsible for what you promise customers.'],
      ['Cancelling', 'Cancel any time from your Stripe receipt or by message. Service stops at the end of the paid month. The setup fee isn’t refunded once the receptionist is live.'],
    ],
  },
  {
    id: 'one-time',
    title: 'One-time services',
    intro: 'These are paid in full at checkout, except websites, which can also be paid in 3 monthly payments. The terms for every service above apply to each one.',
    points: [
      ['Quick Fix ($27 in January 2027 for the first 10 fixes, then $49)', 'One small fix, like a broken booking link or button, a phone or text link that doesn’t work, or a wrong map or review link. Usually done within 2 business days of getting access. The $27 price is one per business. If I can’t fix it as described, I refund you in full. What you paid comes off any bigger job you book within 30 days.'],
      ['Get Booked bundle ($249 plus the stand)', 'Booking setup, Google Business Profile optimization and Five-Star Starter together, as described below. The regular rate is $349 plus the stand.'],
      ['Booking setup ($129)', 'I connect your booking tool, like Calendly or Jane, to your website and Google profile. The booking tool’s own fees are yours.'],
      ['Google Business Profile optimization ($149)', 'I tune up the Google profile you already have: categories, services, photos, description, hours and booking link.'],
      ['Small-shop site ($349)', 'A 3-page website with your hours, map and contact details, and one round of changes. I’ll give you a delivery date before I start.'],
      ['Trades site ($499)', 'A 5-page website with pages for your services and the areas you serve, click-to-call on every page, a quote request form and one round of changes, with a delivery date agreed before I start.'],
      ['Med spa site ($749)', 'A website with up to 8 pages, including a page for each treatment, your booking tool connected and a before-and-after gallery (you confirm each person in a photo agreed to it), and one round of changes, with a delivery date agreed before I start.'],
      ['Five-Star Starter ($99 plus the stand)', 'A countertop stand with a QR code to your Google review page, plus review requests switched on inside your own tools. The stand is billed at cost before I order it. Requests go only to customers who agreed to hear from you, every customer is asked the same way, and nobody gets a reward for a review. It’s a one-off setup with nothing monthly from me. Your own tools’ fees, if any, are yours. The setup is free if you join the Care Plan at the founding rate; the stand is still at cost.'],
      ['Paying for a website in 3 payments', 'Your first payment books your spot, and Stripe charges the same card a month later and two months later. The 3 payments are $129, $183 or $275 for the small-shop, trades or med spa site. Your site goes live after the first payment and is yours once all 3 are paid. If a payment is missed, the site is paused until it’s caught up.'],
      ['Website content', 'I use the text and photos already on your current website. If you want new text or photos, send them within 7 days of your order. If they haven’t arrived by then, I launch the site with your existing content. You get one free round of swapping in new content within 14 days of launch. After that, swaps use your Care Plan edit time or I quote them.'],
      ['Domains', 'Your domain is yours to buy, own and renew.'],
      ['Launch hosting', 'Every website includes 30 days of hosting from launch. After that, choose the Care Plan, Hosting Only at $19/month (hosting, SSL, security updates and backups; no edits or review help), or move the site to your own hosting — I’ll hand over everything you need. If I don’t hear from you, I’ll email before anything changes; the site may be paused after 45 days and removed after 75, with an export available to you.'],
    ],
  },
];
