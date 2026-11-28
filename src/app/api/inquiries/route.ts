// @polsia:user-owned — validated inquiry creation and owner notification.
import 'server-only';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { saveInquiryAndNotify } from '@/lib/business/inquiry-notifications';
import { inquiryPersistenceData } from '@/lib/business/inquiry-persistence';
import { inquiryCreateResponseSchema, inquiryRequestSchema } from '@/lib/contracts/inquiries';
import { prisma } from '@/lib/db';
import { sameOrigin } from '@/lib/same-origin';

const honeypotSchema = z.object({ website: z.string().optional() }).passthrough();

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: 'forbidden_origin' }, { status: 403 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const honeypot = honeypotSchema.safeParse(payload);
  if (honeypot.success && honeypot.data.website?.trim()) {
    return NextResponse.json({ error: 'invalid_submission' }, { status: 400 });
  }

  const parsed = inquiryRequestSchema.safeParse(payload);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const [field, messages] of Object.entries(parsed.error.flatten().fieldErrors)) {
      if (messages?.[0]) errors[field] = messages[0];
    }
    return NextResponse.json({ errors }, { status: 400 });
  }

  try {
    const data =
      parsed.data.kind === 'sales_interest'
        ? {
            ...parsed.data,
            shopName: parsed.data.shopName ?? '',
            phone: parsed.data.phone ?? '',
          }
        : {
            ...parsed.data,
            cityArea: parsed.data.cityArea ?? '',
            teamSize: parsed.data.teamSize ?? '',
          };
    const result = await saveInquiryAndNotify(data, async (inquiry) => {
      const saved = await prisma.inquiry.create({
        data: inquiryPersistenceData(inquiry),
        select: { id: true },
      });
      return { id: saved.id };
    });

    return NextResponse.json(
      inquiryCreateResponseSchema.parse({ ok: true, id: result.id, emailSent: result.emailSent }),
      { status: 201 },
    );
  } catch {
    return NextResponse.json({ error: 'inquiry_storage_unavailable' }, { status: 503 });
  }
}
