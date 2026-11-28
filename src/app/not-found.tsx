// @polsia:user-owned — app 404 page.

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="interior-page not-found-page">
      <div className="section-shell not-found-page__inner">
        <p className="eyebrow eyebrow--copper">Inflow Desk · 404</p>
        <h1>This page is out of flow.</h1>
        <p>The address may be mistyped, or the page may have moved.</p>
        <div className="not-found-page__actions">
          <Button asChild className="brand-button">
            <Link href="/book-demo">Book a demo</Link>
          </Button>
          <Link className="text-link" href="/">
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
