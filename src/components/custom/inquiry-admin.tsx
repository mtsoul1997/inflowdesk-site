// @polsia:user-owned — Better Auth admin view for private inquiry records.
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { InflowMark } from '@/components/custom/inflow-mark';
import { Button } from '@/components/ui/button';
import { apiFetch } from '@/lib/api-client';
import { signOut, useIsAdmin, useSession } from '@/lib/auth-client';
import {
  type AdminInquiry,
  type AdminSmsInquiry,
  adminInquiryListSchema,
} from '@/lib/contracts/inquiries';

type InquiryListEntry =
  | { kind: 'form'; sortAt: string; inquiry: AdminInquiry }
  | { kind: 'sms'; sortAt: string; inquiry: AdminSmsInquiry };

function smsSortTime(inquiry: AdminSmsInquiry): string {
  return inquiry.messages[inquiry.messages.length - 1]?.receivedAt ?? inquiry.startedAt;
}

export function InquiryAdmin() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const sessionUser = session?.user;
  const isAdmin = useIsAdmin();
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [smsInquiries, setSmsInquiries] = useState<AdminSmsInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isPending) return;
    if (!sessionUser) {
      router.replace('/login?callbackURL=%2Fadmin%2Finquiries');
      return;
    }
    if (!isAdmin) {
      router.replace('/');
      return;
    }

    let active = true;
    async function loadInquiries() {
      setLoading(true);
      setError('');
      try {
        const result = await apiFetch('/api/admin/inquiries', {
          cache: 'no-store',
          schema: adminInquiryListSchema,
        });
        if (active) {
          setInquiries(result.inquiries);
          setSmsInquiries(result.smsInquiries ?? []);
        }
      } catch {
        if (active) setError('The private inquiry list could not be loaded. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadInquiries();
    return () => {
      active = false;
    };
  }, [isAdmin, isPending, router, sessionUser]);

  async function handleSignOut() {
    await signOut();
    router.replace('/');
  }

  const entries: InquiryListEntry[] = [
    ...inquiries.map((inquiry) => ({ kind: 'form' as const, sortAt: inquiry.createdAt, inquiry })),
    ...smsInquiries.map((inquiry) => ({
      kind: 'sms' as const,
      sortAt: smsSortTime(inquiry),
      inquiry,
    })),
  ].sort((left, right) => new Date(right.sortAt).getTime() - new Date(left.sortAt).getTime());

  return (
    <main className="admin-page">
      <header className="admin-page__top">
        <Link aria-label="Inflow Desk home" className="brand-lockup" href="/">
          <InflowMark className="brand-mark" />
          <span>inflow desk</span>
        </Link>
        <span className="eyebrow">Private owner review</span>
      </header>
      <section className="admin-panel">
        <div className="admin-panel__heading">
          <div>
            <p className="eyebrow eyebrow--copper">Inflow Desk LLC</p>
            <h1>Inquiry list</h1>
            <p>Submitted requests and inbound texts, newest first.</p>
          </div>
          {isAdmin ? (
            <Button onClick={handleSignOut} type="button" variant="outline">
              Sign out
            </Button>
          ) : null}
        </div>
        {isPending || !session?.user || !isAdmin ? (
          <output className="admin-state">Checking private owner access…</output>
        ) : loading ? (
          <output className="admin-state">Loading inquiries…</output>
        ) : error ? (
          <p className="admin-error" role="alert">
            {error}
          </p>
        ) : inquiries.length === 0 && smsInquiries.length === 0 ? (
          <p className="admin-state">No inquiries have been submitted.</p>
        ) : (
          <div className="admin-list">
            {entries.map((entry) =>
              entry.kind === 'sms' ? (
                <article className="admin-inquiry" key={`sms-${entry.inquiry.id}`}>
                  <div className="admin-inquiry__top">
                    <span className="admin-inquiry__kind">Text message</span>
                    <time dateTime={entry.inquiry.startedAt}>
                      Inquiry started {new Date(entry.inquiry.startedAt).toLocaleString()}
                    </time>
                  </div>
                  <h2>{entry.inquiry.phone}</h2>
                  <ol className="admin-sms-messages">
                    {entry.inquiry.messages.map((message) => (
                      <li className="admin-sms-message" key={message.id}>
                        <div className="admin-inquiry__top">
                          <span>{message.type}</span>
                          <span>{message.phone}</span>
                          <time dateTime={message.receivedAt}>
                            {new Date(message.receivedAt).toLocaleString()}
                          </time>
                        </div>
                        <p className="admin-sms-message__body">{message.body}</p>
                        {message.mediaUrls.length > 0 ? (
                          <ul className="admin-sms-message__photos">
                            {message.mediaUrls.map((url, index) => (
                              <li key={url}>
                                <a href={url} rel="noreferrer" target="_blank">
                                  Photo {index + 1}
                                </a>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </article>
              ) : (
                <article className="admin-inquiry" key={`form-${entry.inquiry.id}`}>
                  <div className="admin-inquiry__top">
                    <span className="admin-inquiry__kind">
                      {entry.inquiry.kind === 'demo' ? 'Book a demo' : 'Careers / Sales reps'}
                    </span>
                    <time dateTime={entry.inquiry.createdAt}>
                      {new Date(entry.inquiry.createdAt).toLocaleString()}
                    </time>
                  </div>
                  <h2>
                    {entry.inquiry.name}
                    {entry.inquiry.shopName ? <span> · {entry.inquiry.shopName}</span> : null}
                  </h2>
                  <div className="admin-inquiry__details">
                    <a href={`mailto:${entry.inquiry.email}`}>{entry.inquiry.email}</a>
                    {entry.inquiry.phone ? (
                      <a href={`tel:${encodeURIComponent(entry.inquiry.phone)}`}>
                        {entry.inquiry.phone}
                      </a>
                    ) : null}
                    {entry.inquiry.kind === 'demo' ? (
                      <span className="admin-inquiry__sms-consent">
                        SMS consent:{' '}
                        {entry.inquiry.smsConsent === true
                          ? 'Yes'
                          : entry.inquiry.smsConsent === false
                            ? 'No'
                            : 'Not recorded'}
                      </span>
                    ) : null}
                    {entry.inquiry.trade ? <span>{entry.inquiry.trade}</span> : null}
                    {entry.inquiry.bestTime ? (
                      <span>Best time: {entry.inquiry.bestTime}</span>
                    ) : null}
                    {entry.inquiry.cityArea ? (
                      <span>City / area: {entry.inquiry.cityArea}</span>
                    ) : null}
                    {entry.inquiry.teamSize ? (
                      <span>Techs or trucks: {entry.inquiry.teamSize}</span>
                    ) : null}
                    {entry.inquiry.interest ? <span>{entry.inquiry.interest}</span> : null}
                  </div>
                </article>
              ),
            )}
          </div>
        )}
        <p className="admin-panel__note">This inquiry list requires a verified admin account.</p>
      </section>
    </main>
  );
}
