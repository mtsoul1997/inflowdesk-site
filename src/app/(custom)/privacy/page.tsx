// @polsia:user-owned — privacy information for the public site.
import { publicMetadata } from '@/lib/public-metadata';

export const metadata = publicMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy information for AI text answering for HVAC and plumbing shops in the Atlanta metro, including website inquiries, private storage, and email notifications.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <main className="interior-page legal-page">
      <article className="section-shell legal-copy">
        <p className="eyebrow">Inflow Desk LLC · Privacy</p>
        <h1>Privacy policy</h1>
        <p className="legal-lede">
          This policy describes information you provide through the Inflow Desk website and how it
          is used.
        </p>
        <h2>Information you submit</h2>
        <p>
          Both the Book a demo and Careers / Sales reps forms ask for your name, shop name, phone
          number, and email address. Phone is required on the demo form and optional on the Careers
          / Sales reps form; shop name is optional on the Careers / Sales reps form. The demo form
          also asks for trade and the best time to reach you, with optional City / area and “How
          many techs or trucks?” fields. The Careers / Sales reps form asks whether you are a
          trade-school graduate or an independent sales representative.
        </p>
        <h2>How the information is used</h2>
        <p>
          We use submitted details only to review and respond to your request. We do not sell them
          or share them for marketing. The inquiry is stored for private owner review, and the site
          attempts to send a notification containing the submitted details to{' '}
          <a href="mailto:inflowdesk2026@gmail.com">inflowdesk2026@gmail.com</a>. If email delivery
          fails, the saved inquiry remains in the private owner list and the form will tell you.
        </p>
        <h2>Text messages (SMS)</h2>
        <p>
          If you text Inflow Desk or opt in on our website, we use your phone number only to respond
          to your request and send related service messages. Message frequency varies. Msg &amp;
          data rates may apply. Reply STOP to opt out at any time or HELP for help. We do not sell,
          rent or share mobile phone numbers or text-messaging opt-in data with third parties or
          affiliates for marketing or promotional purposes. We do not sell or share your SMS opt-in
          data or personal information with third parties for marketing purposes. Customers may
          choose to text photos of equipment or a problem; photos are used only to handle that
          service request. Texts you send, including any photos, are stored for private owner review
          and used only to respond to your service request.
        </p>
        <h2>Access and storage</h2>
        <p>
          Form submissions are stored in the application database and are not displayed on public
          pages. The owner inquiry list requires private access. This policy does not state a
          retention period.
        </p>
        <h2>Private owner access</h2>
        <p>
          Owner account creation asks for a name, email address, and password. Sign-in asks for an
          email address and password. The authentication service processes the account and session
          records needed for private access and sends an email verification message. Inquiry details
          are available only through the verified admin account.
        </p>
        <h2>Simulated demo</h2>
        <p>
          The intake demo is scripted. It does not place or answer calls, send texts, contact a
          shop, create a real lead, or connect to a live intake service.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about this policy can be sent to{' '}
          <a href="mailto:inflowdesk2026@gmail.com">inflowdesk2026@gmail.com</a>.
        </p>
      </article>
    </main>
  );
}
