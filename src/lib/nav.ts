// @polsia:user-owned — app navigation rendered by SiteNav/SiteFooter and read by
// the sitemap. Edit it as pages are added or removed.
// This list is a convenience, not module registration.

export type NavGroup = 'primary' | 'secondary' | 'footer';

export interface NavItem {
  /** Visible link text. */
  label: string;
  /** App route, e.g. '/' or '/dashboard'. */
  href: string;
  /** Where it renders: top-nav 'primary'/'secondary', or 'footer'. */
  group: NavGroup;
  /** Group `primary` items into a dropdown: items sharing a `menu` value collapse
   *  into one "<menu> ⌄" top-bar slot (e.g. `menu: 'Resources'` on Blog/Docs/
   *  Changelog). Keeps the bar short. Ignored for 'secondary'/'footer'. */
  menu?: string;
  /** When true, render only if a session exists (see site-nav.tsx). */
  requiresAuth?: boolean;
  /** Sort key within a group (ascending); unordered items fall to the end. */
  order?: number;
}

// Keep the bar short: ~3-5 primary slots, group the tail with `menu`, push the
// rest to 'footer' (SiteNav overflows extras into a "More" dropdown). Example:
//   { label: 'Pricing', href: '/pricing', group: 'primary' },
//   { label: 'Blog',    href: '/blog',    group: 'primary', menu: 'Resources' },
//   { label: 'Docs',    href: '/docs',    group: 'primary', menu: 'Resources' },
//   { label: 'Sign in', href: '/login',   group: 'secondary' },
export const navItems: NavItem[] = [
  { label: 'How it works', href: '/#how-it-works', group: 'primary', order: 0 },
  { label: 'Try the demo', href: '/demo', group: 'primary', order: 1 },
  { label: 'Careers & sales', href: '/careers', group: 'primary', order: 2 },
  { label: 'Book a demo', href: '/book-demo', group: 'secondary', order: 0 },
  { label: 'Sample summary', href: '/sample-summary', group: 'footer', order: 0 },
  { label: 'East Point', href: '/areas/east-point', group: 'footer', order: 1 },
  { label: 'College Park', href: '/areas/college-park', group: 'footer', order: 2 },
  { label: 'Hapeville', href: '/areas/hapeville', group: 'footer', order: 3 },
  { label: 'Atlanta', href: '/areas/atlanta', group: 'footer', order: 4 },
  { label: 'FAQ', href: '/faq', group: 'footer', order: 5 },
  { label: 'Privacy policy', href: '/privacy', group: 'footer', order: 6 },
  { label: 'Terms', href: '/terms', group: 'footer', order: 7 },
];
