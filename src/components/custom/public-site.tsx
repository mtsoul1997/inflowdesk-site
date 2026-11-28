// @polsia:user-owned — public brand chrome for the Inflow Desk home page.
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { AuthNav } from '@/components/custom/auth-nav';
import { InflowMark } from '@/components/custom/inflow-mark';
import { Button } from '@/components/ui/button';

function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      aria-label="Inflow Desk home"
      className={footer ? 'brand-lockup brand-lockup--footer' : 'brand-lockup'}
      href="/"
    >
      <InflowMark className="brand-mark" />
      <span>inflow desk</span>
    </Link>
  );
}

const mainLinks = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Try the demo', href: '/demo' },
  { label: 'Careers & sales', href: '/careers' },
  { label: 'FAQ', href: '/faq' },
];

export function PublicHeader() {
  return (
    <header className="public-header">
      <div className="public-header__inner">
        <BrandLockup />
        <nav aria-label="Primary" className="public-header__nav">
          {mainLinks.slice(0, 3).map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <Button asChild className="brand-button brand-button--small">
            <Link href="/book-demo">Book a demo</Link>
          </Button>
        </nav>
        <div className="public-header__mobile-actions">
          <Button asChild className="brand-button brand-button--small">
            <Link href="/book-demo">Book a demo</Link>
          </Button>
          <details className="mobile-menu">
            <summary aria-label="Open site menu" className="mobile-menu__summary">
              <Menu aria-hidden="true" size={19} />
            </summary>
            <nav aria-label="Mobile primary" className="site-drawer__links">
              {mainLinks.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href="/book-demo">Book a demo</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="public-footer">
      <div className="public-footer__top">
        <div className="public-footer__brand">
          <BrandLockup footer />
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
        <nav aria-label="Site information" className="public-footer__links">
          <Link href="/sample-summary">Sample summary</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/careers">Careers &amp; sales</Link>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
          <span className="public-footer__area-heading">Service areas</span>
          <Link href="/areas/east-point">East Point</Link>
          <Link href="/areas/college-park">College Park</Link>
          <Link href="/areas/hapeville">Hapeville</Link>
          <Link href="/areas/atlanta">Atlanta</Link>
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
