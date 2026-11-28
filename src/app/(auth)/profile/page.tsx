// @polsia:user-owned — account details for Better Auth sessions.
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { EmailVerification } from '@/components/custom/email-verification';
import { Button } from '@/components/ui/button';
import { signOut, useIsAdmin, useSession } from '@/lib/auth-client';

export default function ProfilePage() {
  const { data: session, isPending } = useSession();
  const isAdmin = useIsAdmin();
  const router = useRouter();
  const isVerifiedOwner = Boolean(session?.user.emailVerified && isAdmin);

  useEffect(() => {
    if (!isPending && isVerifiedOwner) router.replace('/admin/inquiries');
  }, [isPending, isVerifiedOwner, router]);

  if (isPending) {
    return (
      <main className="auth-page">
        <output className="admin-state">Loading account…</output>
      </main>
    );
  }

  if (isVerifiedOwner) {
    return (
      <main className="auth-page">
        <output className="admin-state">Opening private inquiries…</output>
      </main>
    );
  }

  if (!session?.user) {
    return (
      <main className="auth-page">
        <section className="auth-panel">
          <p className="eyebrow eyebrow--copper">Private owner access</p>
          <h1>Sign in to view your account.</h1>
          <Button asChild className="brand-button">
            <Link href="/login">Owner sign in</Link>
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <section className="auth-panel auth-panel--profile">
        <p className="eyebrow eyebrow--copper">Inflow Desk account</p>
        <h1>{session.user.name}</h1>
        <p className="auth-panel__intro">{session.user.email}</p>
        {!session.user.emailVerified ? (
          <div className="auth-verification">
            <EmailVerification email={session.user.email} />
          </div>
        ) : (
          <p className="auth-verified">Email verified</p>
        )}
        <div className="auth-panel__actions">
          {isAdmin ? (
            <Button asChild className="brand-button">
              <Link href="/admin/inquiries">Open private inquiry list</Link>
            </Button>
          ) : null}
          <Button
            onClick={async () => {
              await signOut();
              window.location.assign('/login');
            }}
            type="button"
            variant="outline"
          >
            Sign out
          </Button>
        </div>
      </section>
    </main>
  );
}
