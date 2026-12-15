/** Header navigation. */
export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const NAV: NavLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/posts' },
  { label: 'Résumé', href: 'https://resume.andrewamason.tech', external: true },
];
