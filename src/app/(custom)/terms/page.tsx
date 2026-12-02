// @polsia:user-owned — website terms and demo disclosure.
import { publicMetadata } from '@/lib/public-metadata';

export const metadata = publicMetadata({
  title: 'Terms & Conditions',
  description:
    'Terms for AI text answering for HVAC and plumbing shops in the Atlanta metro, including the scripted demo and inquiry form submissions.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <main className="interior-page legal-page">
      <article className="section-shell legal-copy">
        <p className="eyebrow">Inflow Desk LLC · Terms</p>
        <h1>Terms &amp; Conditions</h1>
        <p className="legal-lede">
          These terms cover use of this website, including its simulated intake demo and inquiry
          forms.
        </p>
        <h2>Website information</h2>
        <p>
          This site describes Inflow Desk’s 24/7 AI-powered customer intake service for
          owner-operated HVAC and plumbing shops in the Atlanta metro. A description on this site is
          not a service agreement or a confirmation that a particular request will receive a
          particular response.
        </p>
        <h2>Simulated intake demo</h2>
        <p>
          The demo is an illustrative script. It does not place or answer a call, send a text,
          contact a business, create a real lead, book an appointment, or connect to an operating
          service. Its summaries and outcomes are examples only.
        </p>
        <h2>Inquiry forms</h2>
        <p>
          Submitting a form saves the details you provide in the private inquiry list, then attempts
          to send an email notification to{' '}
          <a href="mailto:inflowdesk2026@gmail.com">inflowdesk2026@gmail.com</a>. If notification
          delivery fails, the saved inquiry remains available for private review and the form will
          report the failure. A form submission does not itself confirm a meeting, a job, or any
          other arrangement.
        </p>
        <h2>SMS Terms</h2>
        <p>
          Inflow Desk LLC may send text messages about service or demo requests to people who opt
          in. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or
          HELP for help. Consent is not a condition of purchase.
        </p>
        <h2>Private owner access</h2>
        <p>
          The inquiry list is restricted to the verified admin account. Signing in does not make
          submitted inquiries public.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to{' '}
          <a href="mailto:inflowdesk2026@gmail.com">inflowdesk2026@gmail.com</a>.
        </p>
      </article>
    </main>
  );
}
