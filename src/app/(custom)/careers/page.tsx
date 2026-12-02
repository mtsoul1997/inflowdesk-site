// @polsia:user-owned — interest page for sales representatives and trade-school graduates.
import { InquiryForm } from '@/components/custom/inquiry-form';
import { publicMetadata } from '@/lib/public-metadata';

export const metadata = publicMetadata({
  title: 'Careers and Sales Interest',
  description:
    'Learn about AI text answering for HVAC and plumbing shops in the Atlanta metro, and send interest as a trade-school graduate or independent 1099 sales representative.',
  path: '/careers',
});

export default function CareersPage() {
  return (
    <main className="interior-page careers-page">
      <div className="section-shell">
        <div className="careers-intro">
          <div>
            <p className="eyebrow eyebrow--copper">Careers / Sales reps</p>
            <h1>Know the trades? Let’s connect.</h1>
          </div>
          <p>
            Inflow Desk welcomes interest from trade-school graduates and independent 1099 sales
            representatives who want to introduce the service to local HVAC and plumbing shops.
            Sales representatives are 1099 independent contractors paid by commission. No earnings
            are promised. This page collects interest and is not a job offer.
          </p>
        </div>
        <div className="careers-detail-row">
          <div className="careers-detail-row__label">
            <span>Who can reach out</span>
            <span>02 / PEOPLE</span>
          </div>
          <div className="careers-detail-row__copy">
            <p>
              <strong>Trade-school graduates</strong> interested in connecting local contractors
              with practical intake support.
            </p>
            <p>
              <strong>Independent sales representatives</strong> work as 1099 contractors and are
              paid by commission. No earnings are promised.
            </p>
          </div>
        </div>
        <div className="careers-form-layout">
          <div>
            <p className="eyebrow">Share your interest</p>
            <h2>Tell us how to reply.</h2>
            <p>
              Your details are saved for private review, then an email notification is attempted.
              The form reports any delivery problem.
            </p>
            <a className="underlined-link" href="mailto:inflowdesk2026@gmail.com">
              Email inflowdesk2026@gmail.com
            </a>
          </div>
          <div className="form-panel">
            <InquiryForm kind="sales_interest" />
          </div>
        </div>
      </div>
    </main>
  );
}
