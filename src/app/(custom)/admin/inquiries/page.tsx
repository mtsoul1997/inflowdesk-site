// @polsia:user-owned — private, owner-token gated inquiry list.
import type { Metadata } from 'next';
import { InquiryAdmin } from '@/components/custom/inquiry-admin';

export const metadata: Metadata = {
  title: 'Private inquiry list',
  robots: { index: false, follow: false },
};

export default function InquiryAdminPage() {
  return <InquiryAdmin />;
}
