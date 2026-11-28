// @polsia:user-owned — Twilio inbound SMS webhook and persistent throttling.
import 'server-only';
import { after } from 'next/server';
import twilio from 'twilio';
import { z } from 'zod';
import {
  decideSmsHandling,
  isControlKeywordMessage,
  isWithinSmsInquiryWindow,
  SMS_RATE_WINDOW_MS,
  smsInquiryNotification,
  type TwilioSignatureParams,
  twilioPublicRequestUrl,
  validateInboundSignature,
} from '@/lib/business/sms-inbound';
import { prisma } from '@/lib/db';
import { sendEmail } from '@/lib/email/send';
import { env } from '@/lib/env';

const inboundSmsSchema = z.object({
  From: z.string().trim().min(3).max(80),
  Body: z.string().max(4096).default(''),
  MessageSid: z.string().trim().optional(),
});

export const dynamic = 'force-dynamic';

function signatureParams(form: URLSearchParams): TwilioSignatureParams {
  const params: TwilioSignatureParams = {};
  for (const [key, value] of form) {
    const current = params[key];
    if (current === undefined) {
      params[key] = value;
    } else if (Array.isArray(current)) {
      params[key] = [...current, value];
    } else {
      params[key] = [current, value];
    }
  }
  return params;
}

function safeMediaUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}

function mediaUrls(form: URLSearchParams): string[] {
  return [...form.entries()]
    .filter(([key, value]) => /^MediaUrl\d+$/.test(key) && safeMediaUrl(value))
    .sort(([left], [right]) => Number(left.slice(8)) - Number(right.slice(8)))
    .map(([, value]) => value);
}

function twiml(replyText: string | null): string {
  if (replyText === null) return '<?xml version="1.0" encoding="UTF-8"?><Response/>';
  const escapedText = replyText
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
  return `<?xml version="1.0" encoding="UTF-8"?><Response><Message>${escapedText}</Message></Response>`;
}

export async function POST(request: Request) {
  let form: URLSearchParams;
  try {
    form = new URLSearchParams(await request.text());
  } catch {
    return new Response('Invalid form body', { status: 400 });
  }

  const params = signatureParams(form);
  const signatureStatus = validateInboundSignature(
    env.TWILIO_AUTH_TOKEN,
    request.headers.get('x-twilio-signature'),
    twilioPublicRequestUrl(request.url, request.headers),
    params,
    (authToken, signature, url, values) =>
      twilio.validateRequest(authToken, signature, url, values),
  );
  if (signatureStatus === 'invalid') {
    return new Response('Invalid Twilio signature', { status: 403 });
  }
  if (signatureStatus === 'skipped') {
    console.warn(
      'TWILIO_AUTH_TOKEN is not configured; inbound SMS signature validation is skipped.',
    );
  }

  const parsed = inboundSmsSchema.safeParse(Object.fromEntries(form.entries()));
  if (!parsed.success) return new Response('Invalid Twilio SMS fields', { status: 400 });

  const phone = parsed.data.From;
  const body = parsed.data.Body;
  const messageSid = parsed.data.MessageSid?.trim() || null;
  const attachedMediaUrls = mediaUrls(form);
  const isControlKeyword = isControlKeywordMessage(body);

  try {
    const result = await prisma.$transaction(
      async (tx) => {
        // A transaction-scoped lock serializes rate and notification claims across instances.
        await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtext(${phone}), 0) IS NULL AS locked`;

        if (messageSid) {
          const duplicate = await tx.smsMessage.findUnique({
            where: { messageSid },
            select: { responseText: true },
          });
          if (duplicate) {
            return { replyText: duplicate.responseText, notification: null, receivedAt: null };
          }
        }

        const receivedAt = new Date();
        const latestInquiry = await tx.smsInquiry.findFirst({
          where: { phone },
          orderBy: { startedAt: 'desc' },
        });
        const activeInquiry =
          latestInquiry && isWithinSmsInquiryWindow(latestInquiry.startedAt, receivedAt)
            ? latestInquiry
            : null;
        const inquiry =
          activeInquiry ??
          (await tx.smsInquiry.create({
            data: { phone, startedAt: receivedAt, lastMessageAt: receivedAt },
          }));
        const hasPriorServiceMessage =
          (await tx.smsMessage.count({
            where: { inquiryId: inquiry.id, isControlKeyword: false },
          })) > 0;
        const processedMessagesInLastHour = await tx.smsMessage.count({
          where: {
            phone,
            receivedAt: { gte: new Date(receivedAt.getTime() - SMS_RATE_WINDOW_MS) },
            processed: true,
          },
        });
        const decision = decideSmsHandling({
          isControlKeyword,
          hasPriorServiceMessage,
          processedMessagesInLastHour,
          lastNotificationAt: inquiry.lastNotificationAt,
          receivedAt,
        });

        await tx.smsInquiry.update({
          where: { id: inquiry.id },
          data: {
            lastMessageAt: receivedAt,
            ...(decision.notification ? { lastNotificationAt: receivedAt } : {}),
          },
        });
        await tx.smsMessage.create({
          data: {
            inquiryId: inquiry.id,
            phone,
            body,
            mediaUrls: attachedMediaUrls,
            messageSid,
            receivedAt,
            isControlKeyword,
            processed: decision.processed,
            responseText: decision.replyText,
          },
        });

        return {
          replyText: decision.replyText,
          notification: decision.notification,
          receivedAt,
        };
      },
      { timeout: 5000 },
    );

    const notificationKind = result.notification;
    const notificationReceivedAt = result.receivedAt;
    if (notificationKind && notificationReceivedAt) {
      after(async () => {
        try {
          await sendEmail(
            smsInquiryNotification({
              kind: notificationKind,
              phone,
              body,
              receivedAt: notificationReceivedAt,
              mediaUrls: attachedMediaUrls,
              appUrl: env.NEXT_PUBLIC_APP_URL,
            }),
          );
        } catch {
          console.error('Inbound SMS owner notification could not be delivered.');
        }
      });
    }

    return new Response(twiml(result.replyText), {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return new Response('Inbound SMS could not be recorded', { status: 503 });
  }
}
