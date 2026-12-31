export type Project = {
  id: string;
  name: string;
  /** One line: what kind of business, and where. */
  descriptor: string;
  bullets: string[];
  href: string;
  linkLabel: string;
  shot: { src: string; alt: string };
};

export const PROJECTS: Project[] = [
  {
    id: 'luminary',
    name: 'Luminary Integrative Health',
    descriptor: 'Direct Primary Care, St. Petersburg FL',
    bullets: ['Custom site + branding and logo', 'Booking integration', 'HIPAA-conscious Google Workspace setup'],
    href: 'https://www.luminaryihc.com',
    linkLabel: 'luminaryihc.com',
    shot: { src: '/work-luminary-angela-hello.jpg', alt: 'Luminary Integrative Health website: Hi, I’m Angela and I will be your primary care provider' },
  },
  {
    id: 'northwest-vet',
    name: 'Northwest Veterinary',
    descriptor: 'Veterinary clinic, St. Petersburg FL',
    bullets: ['Full redesign of a site unchanged since 2011', 'Online pharmacy', 'Modern look, same neighbourhood feel'],
    // Swap for the clinic's own domain once the redesign launches.
    href: 'https://northwest-vet-clinic.vercel.app',
    linkLabel: 'Launching soon — preview',
    shot: { src: '/work-northwest-home.jpg', alt: 'Northwest Veterinary Clinic home page: Your other family doc' },
  },
];

/** Angela's words, lightly edited with her permission. The headline is her closing line, pulled to the top. */
export const TESTIMONIAL = {
  headline: 'I don’t know where I would be without him.',
  text: 'I was overwhelmed with decisions and couldn’t see the forest for the trees. Liam built my website from scratch, set up Google Workspace to be HIPAA compliant, handled all the integrations, created my logo and branding, and answered every single question I had along the way.',
  name: 'Angela Carley, MSN, APRN-BC',
  role: 'Founder, Luminary Integrative Health',
  /** What I built and how. */
  story: 'Angela came in with no website, no domain, no digital presence. In 8 weeks I built it all from scratch: full brand system, custom Next.js site, booking, SEO, HIPAA-conscious Google Workspace, and Vercel deployment.',
};
