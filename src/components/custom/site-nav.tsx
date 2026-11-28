// @polsia:user-owned — the shared public header and footer.
'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AuthNav } from '@/components/custom/auth-nav';
import { InflowMark } from '@/components/custom/inflow-mark';
import { Button } from '@/components/ui/button';
import { siteName } from '@/lib/brand';
import { navItems } from '@/lib/nav';

function ownsNavigation(pathname: string) {
  return (
    pathname === '/' ||
    pathname === '/dashboard' ||
    pathname.startsWith('/dashboard/') ||
    pathname === '/admin' ||
    pathname.startsWith('/admin/')
  );
}

function BrandLink() {
  return (
    <Link aria-label={`${siteName} home`} className="brand-lockup" href="/">
      <InflowMark className="brand-mark" />
      <span>inflow desk</span>
    </Link>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  if (ownsNavigation(pathname)) return null;

  const primaryItems = navItems.filter((item) => item.group === 'primary');

  return (
    <header className="public-header public-header--shared">
      <nav aria-label="Primary" className="site-nav-inner">
        <BrandLink />
        <div className="site-nav__desktop">
          {primaryItems.map((item) => (
            <Link
              aria-current={pathname === item.href ? 'page' : undefined}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild className="brand-button brand-button--small">
            <Link href="/book-demo">Book a demo</Link>
          </Button>
        </div>
        <div className="site-nav__mobile">
          <Button asChild className="brand-button brand-button--small">
            <Link href="/book-demo">Book a demo</Link>
          </Button>
          <details className="mobile-menu">
            <summary aria-label="Open site menu" className="mobile-menu__summary">
              <Menu aria-hidden="true" size={19} />
            </summary>
            <nav aria-label="Mobile primary" className="site-drawer__links">
              {primaryItems.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
              {navItems
                .filter((item) => item.group === 'footer')
                .map((item) => (
                  <Link href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                ))}
              <Link href="/book-demo">Book a demo</Link>
            </nav>
          </details>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const pathname = usePathname();
  if (ownsNavigation(pathname)) return null;

  const footerItems = navItems.filter((item) => item.group === 'footer');

  return (
    <footer className="public-footer public-footer--shared">
      <div className="public-footer__top">
        <div className="public-footer__brand">
          <BrandLink />
          <p>24/7 AI customer intake for owner-operated HVAC and plumbing shops.</p>
        </div>
        <div className="public-footer__contact">
          <span className="eyebrow">Contact</span>
          <a href="mailto:inflowdesk2026@gmail.com">inflowdesk2026@gmail.com</a>
          <address>PO Box 90165, Atlanta, GA 30364</address>
          <div className="public-footer__text-contact">
            <span className="eyebrow text-contact-label">
              Prefer to text? <a href="sms:+14708046300">(470) 804-6300</a>
            </span>
            <small className="text-contact-disclosure">
              Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. See our{' '}
              <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms</Link>.
            </small>
          </div>
        </div>
        <nav aria-label="Footer" className="public-footer__links">
          {footerItems.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <AuthNav className="public-footer__auth" />
        </nav>
      </div>
      <div className="public-footer__bottom">
        <span>© 2026 Inflow Desk LLC</span>
        <span>Atlanta metro · Georgia</span>
      </div>
    </footer>
  );
}
