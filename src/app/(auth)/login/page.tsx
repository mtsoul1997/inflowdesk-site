// @polsia:user-owned — owner sign-in page, composed from the Better Auth form.
import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthEntryRedirect } from '@/components/custom/auth-entry-redirect';
import { SignInForm } from '@/components/custom/sign-in-form';

export const metadata: Metadata = {
  title: { absolute: 'Owner Sign In · Inflow Desk' },
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <AuthEntryRedirect>
      <main className="auth-page">
        <section className="auth-panel">
          <p className="eyebrow eyebrow--copper">Private owner access</p>
          <h1>Sign in to review inquiries.</h1>
          <p className="auth-panel__intro">
            The private list is available to Inflow Desk’s verified owner account.
          </p>
          <SignInForm />
          <p className="auth-panel__switch">
            Setting up owner access? <Link href="/signup">Create an account</Link>
          </p>
        </section>
      </main>
    </AuthEntryRedirect>
  );
}
