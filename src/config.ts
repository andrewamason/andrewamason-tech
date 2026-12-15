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
    'Andrew Amason — IT Infrastructure Manager. Cloud, Microsoft 365, VMware, and a fairly serious homelab.',
  locale: 'en_US',
  /** first year in the footer copyright */
  since: 2024,
  repo: 'https://github.com/andrewamason/andrewamason-tech',
  avatar: '/images/avatar.jpg',
} as const;

export const PERSON = {
  name: 'Andrew Amason',
  jobTitle: 'IT Infrastructure Manager',
  /** the two lines under the name on the home page */
  tagline: ['IT Infrastructure Manager', 'Cloud · M365 · VMware'],
  employer: { name: 'Citrin Cooperman', url: 'https://www.citrincooperman.com/' },
  alumniOf: 'Georgia Southern University',
  knowsAbout: [
    'IT infrastructure',
    'Amazon Web Services',
    'Microsoft Azure',
    'Microsoft 365',
    'Entra ID',
    'VMware',
    'Hybrid cloud',
    'M&A IT integration',
    'Homelab and self-hosting',
  ],
  email: 'andrew@andrewamason.tech',
  resume: 'https://resume.andrewamason.tech',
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
