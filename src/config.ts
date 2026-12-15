/**
 * Single source of truth for the facts about Andrew used across the site,
 * structured data (JSON-LD) and /llms.txt. Change them here,
 * not in the pages.
 */

export const SITE = {
  name: 'Andrew Amason',
  /** the header wordmark */
  brand: 'andrewamason',
  /** canonical domain (the old GitHub Pages site served the apex) */
  url: 'https://andrewamason.tech',
  description:
    'Andrew Amason — Manager, IT Infrastructure at Citrin Cooperman. More than a decade running enterprise servers, virtualization, storage, and hybrid cloud.',
  locale: 'en_US',
  /** first year in the footer copyright */
  since: 2024,
  repo: 'https://github.com/andrewamason/andrewamason-tech',
  avatar: '/images/avatar.jpg',
  /** 1200×630 link-preview image; regenerate with `npm run assets` */
  ogImage: '/images/og-card.png',
  /** PDF of /resume; regenerate with `npm run assets` */
  resumePdf: '/andrew-amason-resume.pdf',
  /**
   * Cloudflare Web Analytics site tag (public; it ships in every page).
   * Workers-served pages don't get the beacon auto-injected, so Base.astro
   * adds it (production builds only, not `npm run dev`).
   */
  analyticsToken: '36b04a8ddebd4de58f68391eb8a69f0c',
} as const;

export const PERSON = {
  name: 'Andrew Amason',
  jobTitle: 'Manager, IT Infrastructure',
  employer: { name: 'Citrin Cooperman', url: 'https://www.citrincooperman.com/' },
  /** a short introduction on the home page */
  summary:
    'I lead IT infrastructure at Citrin Cooperman: hybrid cloud, virtualization, identity, and the platforms that keep a growing firm running. More than a decade of building and running enterprise server environments, plus a homelab where new tools get tested first.',
  /** the two lines under the name on the home page */
  tagline: ['Manager, IT Infrastructure · Citrin Cooperman', 'Systems · Automation · Homelab'],
  knowsAbout: [
    'Infrastructure strategy and team leadership',
    'Server, virtualization, and storage platforms',
    'Microsoft 365 and identity',
    'Networking, DNS, and reverse proxy design',
    'Containers, automation, and self-hosting',
  ],
  email: 'andrew@andrewamason.tech',
  /** the on-site résumé (the old resume.andrewamason.tech redirects here) */
  resume: '/resume',
} as const;

export type SocialIcon = 'github' | 'linkedin';

/** Home page icons, footer, and JSON-LD `sameAs`. */
export const SOCIAL: { label: string; icon: SocialIcon; href: string }[] = [
  { label: 'GitHub', icon: 'github', href: 'https://github.com/andrewamason' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/andrewamason/' },
];
