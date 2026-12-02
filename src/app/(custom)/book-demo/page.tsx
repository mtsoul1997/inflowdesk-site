// @polsia:user-owned — demo request handoff.
import Link from 'next/link';
import { InquiryForm } from '@/components/custom/inquiry-form';
import { publicMetadata } from '@/lib/public-metadata';

export const metadata = publicMetadata({
  title: 'Book an Inflow Desk Demo',
  description:
    'Request a demo of AI text answering for HVAC and plumbing shops in the Atlanta metro. Share your shop details and the best time to reach you.',
  path: '/book-demo',
});

export default function BookDemoPage() {
  return (
    <main className="interior-page form-page">
      <div className="section-shell form-page__layout">
        <div className="form-page__copy">
          <p className="eyebrow eyebrow--copper">For HVAC and plumbing shop owners</p>
          <h1>Let’s talk about your intake.</h1>
          <p>
            Share a few details about your shop and the best way to reach you. Your request is
            stored for private review.
          </p>
          <div className="contact-options">
            <div className="contact-note">
              <span className="eyebrow">Prefer email?</span>
              <a href="mailto:inflowdesk2026@gmail.com">inflowdesk2026@gmail.com</a>
            </div>
            <div className="contact-note">
              <span className="eyebrow text-contact-label">
                Prefer to text? <a href="sms:+14708046300">(470) 804-6300</a>
              </span>
              <small className="contact-note__disclosure">
                Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. See our{' '}
                <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms</Link>.
              </small>
            </div>
          </div>
          <p className="small-print">
            Your request is saved for private review, then an email notification is attempted. The
            form reports any delivery problem.
          </p>
        </div>
        <div className="form-panel">
          <div className="form-panel__heading">
            <span className="eyebrow">Demo request</span>
            <span className="form-panel__step">01 / 01</span>
          </div>
          <InquiryForm kind="demo" />
        </div>
      </div>
    </main>
  );
}
