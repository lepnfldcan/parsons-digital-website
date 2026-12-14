export type ProjectTag = { label: string; highlight?: boolean };

export type Project = {
  id: string;
  eyebrow: string;
  /** Each entry renders on its own line. */
  heading: string[];
  body: string;
  tags: ProjectTag[];
  quote?: { text: string; attribution: string };
  /** Short project story, shown like the quote (no quote marks, not italic) when there's no client quote yet. */
  story?: string;
  /** Live site. Leave out while a site isn't launched yet: the card shows "Launching soon" and no links. */
  href?: string;
  /** Address shown in the browser frame. */
  displayUrl: string;
  /** Desktop screenshot (1440×900) of a section that isn't in the hero. */
  shot: { src: string; alt: string };
};

export const PROJECTS: Project[] = [
  {
    id: 'luminary',
    eyebrow: 'Custom Next.js · Direct Primary Care · St. Petersburg, FL',
    heading: ['An entire digital', 'footprint. 8 weeks.'],
    body: 'Angela came in with no website, no domain, no digital presence. In 8 weeks I built it all from scratch: full brand system, custom Next.js site, booking, SEO, HIPAA-compliant Google Workspace, and Vercel deployment.',
    tags: [
      { label: 'Next.js', highlight: true },
      { label: 'Brand Design System' },
      { label: 'Booking Integration' },
      { label: 'SEO + OpenGraph' },
      { label: 'Vercel Deployment' },
    ],
    quote: {
      text: 'I was overwhelmed with decisions and unable to see the forest through the trees. Liam built my website, Google Workspace to be HIPAA compliant, all the integrations, my logo, branding — and handled every ‘can you help me with…?’ along the way. I don’t know where I would be without him.',
      attribution: 'Angela Carley, MSN, APRN-BC · Founder, Luminary Integrative Health',
    },
    href: 'https://www.luminaryihc.com',
    displayUrl: 'luminaryihc.com',
    shot: { src: '/work-luminary-angela-v3.jpg', alt: 'Luminary Integrative Health website: Meet Angela Carley section' },
  },
  {
    id: 'northwest-vet',
    eyebrow: 'Custom Next.js · Veterinary Clinic · St. Petersburg, FL',
    heading: ['18 years of trust.', 'A site that finally shows it.'],
    body: 'Northwest Veterinary was running on a 2011 WordPress theme with no way to book online. I rebuilt it from scratch: a warm, independent-clinic look, appointment requests that work on any phone, a connected online pharmacy, local SEO across six Pinellas County towns, and after-hours emergency numbers right where worried owners look.',
    tags: [
      { label: 'Next.js', highlight: true },
      { label: 'Full Redesign' },
      { label: 'Online Pharmacy' },
      { label: 'Local SEO' },
      { label: 'Vercel Deployment' },
    ],
    story: 'Dr. Zoe Wilkinson took over a clinic with decades of community trust, and a website that hadn’t changed since 2011. She wanted a fresh, modern look that still felt like the same neighbourhood practice Pinellas County families have relied on for years.',
    // TODO: add href with the real domain (https://northwestvetclinic.com?) once the redesign launches.
    // Until then the card shows "Launching soon" instead of "Visit the site".
    displayUrl: 'northwestvetclinic.com',
    shot: { src: '/work-northwest-vet-cat-v2.jpg', alt: 'Northwest Veterinary Clinic website: We know your pet by name section' },
  },
];
