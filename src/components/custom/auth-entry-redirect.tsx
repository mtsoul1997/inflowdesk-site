// @polsia:user-owned — keep signed-in visitors out of sign-in and sign-up screens.
'use client';

import { useRouter } from 'next/navigation';
import { type ReactNode, useEffect } from 'react';
import { useSession } from '@/lib/auth-client';

export function AuthEntryRedirect({ children }: { children: ReactNode }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && session?.user) router.replace('/profile');
  }, [isPending, router, session?.user]);

  if (isPending || session?.user) {
    return (
      <main className="auth-page">
        <output className="admin-state">Checking owner access…</output>
      </main>
    );
  }

  return children;
}
