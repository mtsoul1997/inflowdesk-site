// @polsia:user-owned — account creation for private owner access.
import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthEntryRedirect } from '@/components/custom/auth-entry-redirect';
import { SignUpForm } from '@/components/custom/sign-up-form';

export const metadata: Metadata = {
  title: { absolute: 'Create Owner Access · Inflow Desk' },
  robots: { index: false, follow: false },
};

export default function SignupPage() {
  return (
    <AuthEntryRedirect>
      <main className="auth-page">
        <section className="auth-panel">
          <p className="eyebrow eyebrow--copper">Private owner access</p>
          <h1>Create an account.</h1>
          <p className="auth-panel__intro">
            Use the Inflow Desk owner’s email address. Verify it before opening the private inquiry
            list.
          </p>
          <SignUpForm />
          <p className="auth-panel__switch">
            Already have an account? <Link href="/login">Sign in</Link>
          </p>
        </section>
      </main>
    </AuthEntryRedirect>
  );
}
