// @polsia:user-owned — reactive owner access built on the Better Auth client.
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { signOut, useIsAdmin, useSession } from '@/lib/auth-client';

type AuthNavProps = {
  className?: string;
};

export function AuthNav({ className = 'auth-nav' }: AuthNavProps) {
  const { data: session, isPending } = useSession();
  const isAdmin = useIsAdmin();

  if (isPending) return null;

  if (!session?.user) {
    return (
      <nav aria-label="Owner access" className={className}>
        <Button asChild className="owner-nav-link" size="sm" variant="ghost">
          <Link href="/login">Owner sign in</Link>
        </Button>
      </nav>
    );
  }

  return (
    <nav aria-label="Owner access" className={className}>
      {isAdmin ? (
        <Button asChild className="owner-nav-link" size="sm" variant="ghost">
          <Link href="/admin/inquiries">Private inquiries</Link>
        </Button>
      ) : (
        <Button asChild className="owner-nav-link" size="sm" variant="ghost">
          <Link href="/profile">Profile</Link>
        </Button>
      )}
      <Button
        className="owner-nav-link"
        onClick={async () => {
          await signOut();
          window.location.assign('/');
        }}
        size="sm"
        type="button"
        variant="ghost"
      >
        Sign out
      </Button>
    </nav>
  );
}
