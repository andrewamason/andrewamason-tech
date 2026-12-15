/** Header navigation. Projects and Contact exist but stay out of the menu
 *  (as on the Hugo site) — uncomment to show them. */
export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const NAV: NavLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/posts' },
  // { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: 'https://resume.andrewamason.tech', external: true },
  // { label: 'Contact', href: '/contact' },
];
