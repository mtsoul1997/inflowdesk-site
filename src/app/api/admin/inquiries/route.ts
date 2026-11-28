// @polsia:user-owned — private inquiry reads require a server-side admin session.
import 'server-only';
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { adminInquiryListSchema } from '@/lib/contracts/inquiries';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  if (session.user.role !== 'admin') {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }

  try {
    const rows = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } });
    const smsRows = await prisma.smsInquiry.findMany({
      orderBy: { startedAt: 'desc' },
      include: { messages: { orderBy: [{ receivedAt: 'asc' }, { id: 'asc' }] } },
    });
    const inquiries = rows.map((row) => ({
      ...row,
      createdAt: row.createdAt.toISOString(),
    }));
    const smsInquiries = smsRows.map((row) => ({
      id: row.id,
      phone: row.phone,
      startedAt: row.startedAt.toISOString(),
      messages: row.messages.map((message) => ({
        id: message.id,
        type: 'Text message' as const,
        phone: message.phone,
        body: message.body,
        receivedAt: message.receivedAt.toISOString(),
        mediaUrls: message.mediaUrls,
      })),
    }));
    return NextResponse.json(adminInquiryListSchema.parse({ inquiries, smsInquiries }), {
      headers: { 'Cache-Control': 'no-store, private' },
    });
  } catch {
    return NextResponse.json({ error: 'inquiry_storage_unavailable' }, { status: 503 });
  }
}
