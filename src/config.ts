/**
 * Single source of truth for the facts about Andrew used across the site,
 * the RSS feed, structured data (JSON-LD) and /llms.txt. Change them here,
 * not in the pages.
 */

export const SITE = {
  name: 'Andrew Amason',
  /** the header wordmark */
  brand: 'andrewamason',
  /** canonical domain (the old GitHub Pages site served the apex) */
  url: 'https://andrewamason.tech',
  description:
    'Andrew Amason — Manager, IT Infrastructure at Citrin Cooperman. Notes on infrastructure, leadership, and homelab projects.',
  locale: 'en_US',
  /** first year in the footer copyright */
  since: 2024,
  repo: 'https://github.com/andrewamason/andrewamason-tech',
  avatar: '/images/avatar.jpg',
} as const;

export const PERSON = {
  name: 'Andrew Amason',
  jobTitle: 'Manager, IT Infrastructure',
  employer: { name: 'Citrin Cooperman', url: 'https://www.citrincooperman.com/' },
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

export type SocialIcon = 'github' | 'linkedin' | 'facebook' | 'x' | 'rss';

/** Home page icons, footer, and JSON-LD `sameAs` (RSS excluded there). */
export const SOCIAL: { label: string; icon: SocialIcon; href: string }[] = [
  { label: 'GitHub', icon: 'github', href: 'https://github.com/andrewamason' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/andrewamason/' },
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/andrewamason/' },
  { label: 'X (Twitter)', icon: 'x', href: 'https://x.com/andrewamason' },
  { label: 'RSS feed', icon: 'rss', href: '/index.xml' },
];
