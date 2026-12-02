// @polsia:user-owned — public, scripted intake demo.
import Link from 'next/link';
import { IntakeDemo } from '@/components/custom/intake-demo';
import { Button } from '@/components/ui/button';
import { publicMetadata } from '@/lib/public-metadata';

export const metadata = publicMetadata({
  title: 'Simulated Intake Examples',
  description:
    'Try simulated AI text answering for HVAC and plumbing shops in the Atlanta metro. Replay no-heat, AC tune-up, and after-hours burst-pipe examples with sample job tickets.',
  path: '/demo',
});

export default function DemoPage() {
  return (
    <main className="interior-page demo-page">
      <div className="section-shell">
        <div className="page-intro page-intro--wide">
          <p className="eyebrow eyebrow--copper">Simulated intake · no live connection</p>
          <h1>See the request turn into a job card.</h1>
          <p>
            Choose a no-heat emergency, a routine AC tune-up, or an after-hours burst pipe. Each
            script ends with a sample ticket for the owner to review.
          </p>
        </div>
        <IntakeDemo />
        <p className="demo-page__sample-link">
          <Link className="text-link" href="/sample-summary">
            View five sample — example data tickets
          </Link>
        </p>
        <div className="demo-disclosure">
          <span className="demo-disclosure__mark" aria-hidden="true">
            i
          </span>
          <p>
            These are scripted examples only. They do not place or answer calls, send texts, create
            real leads, or send outreach.
          </p>
        </div>
        <div className="page-end-cta">
          <p>Want to discuss intake for your shop?</p>
          <Button asChild className="brand-button">
            <Link href="/book-demo">Book a demo</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
