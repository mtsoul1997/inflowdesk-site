// @polsia:user-owned — Twilio inbound SMS policy and owner notification content.
import { escapeHtml } from '@/lib/email/templates';

export const SMS_INQUIRY_WINDOW_MS = 24 * 60 * 60 * 1000;
export const SMS_RATE_WINDOW_MS = 60 * 60 * 1000;
export const SMS_RATE_LIMIT = 30;
export const SMS_NOTIFICATION_THROTTLE_MS = 15 * 60 * 1000;
export const SMS_NOTIFICATION_RECIPIENT = 'inflowdesk2026@gmail.com';

export const FIRST_TEXT_REPLY =
  'Inflow Desk: Thanks for texting about your HVAC or plumbing issue. Reply with your name, service address and what’s going on, and the team will follow up. Msg & data rates may apply. Reply STOP to opt out, HELP for help.';
export const FOLLOW_UP_TEXT_REPLY = 'Inflow Desk: Got it, we’ve added that to your request.';

const CONTROL_KEYWORDS = new Set([
  'STOP',
  'START',
  'UNSTOP',
  'HELP',
  'INFO',
  'CANCEL',
  'END',
  'QUIT',
  'UNSUBSCRIBE',
  'STOPALL',
  'REVOKE',
  'OPTOUT',
  'YES',
]);

export type SmsNotificationKind = 'new' | 'update';

export type SmsHandlingDecision = {
  processed: boolean;
  replyText: string | null;
  notification: SmsNotificationKind | null;
};

export type TwilioSignatureParams = Record<string, string | string[]>;
export type TwilioSignatureValidator = (
  authToken: string,
  signature: string,
  publicUrl: string,
  params: TwilioSignatureParams,
) => boolean;

export function twilioPublicRequestUrl(requestUrl: string, headers: Headers): string | null {
  const forwardedHost = headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const host = forwardedHost || headers.get('host')?.trim();
  if (!host || /[\s/?#@\\]/.test(host)) return null;

  try {
    const request = new URL(requestUrl);
    const publicOrigin = new URL(`https://${host}`);
    if (publicOrigin.username || publicOrigin.password || publicOrigin.pathname !== '/')
      return null;
    return `https://${host}${request.pathname}${request.search}`;
  } catch {
    return null;
  }
}

export function isControlKeywordMessage(body: string): boolean {
  return CONTROL_KEYWORDS.has(body.trim().toUpperCase());
}

export function isWithinSmsInquiryWindow(startedAt: Date, receivedAt: Date): boolean {
  const elapsed = receivedAt.getTime() - startedAt.getTime();
  return elapsed >= 0 && elapsed < SMS_INQUIRY_WINDOW_MS;
}

export function decideSmsHandling(input: {
  isControlKeyword: boolean;
  hasPriorServiceMessage: boolean;
  processedMessagesInLastHour: number;
  lastNotificationAt: Date | null;
  receivedAt: Date;
}): SmsHandlingDecision {
  const processed = input.processedMessagesInLastHour < SMS_RATE_LIMIT;
  const replyText = input.isControlKeyword
    ? null
    : input.hasPriorServiceMessage
      ? FOLLOW_UP_TEXT_REPLY
      : FIRST_TEXT_REPLY;

  if (!processed || input.isControlKeyword) {
    return { processed, replyText, notification: null };
  }

  if (!input.hasPriorServiceMessage) {
    return { processed, replyText, notification: 'new' };
  }

  const lastNotification = input.lastNotificationAt?.getTime();
  if (
    lastNotification === undefined ||
    input.receivedAt.getTime() - lastNotification >= SMS_NOTIFICATION_THROTTLE_MS
  ) {
    return { processed, replyText, notification: 'update' };
  }

  return { processed, replyText, notification: null };
}

export function validateInboundSignature(
  authToken: string | undefined,
  signature: string | null,
  publicUrl: string | null,
  params: TwilioSignatureParams,
  validate: TwilioSignatureValidator,
): 'skipped' | 'valid' | 'invalid' {
  if (!authToken) return 'skipped';
  if (!signature || !publicUrl) return 'invalid';
  return validate(authToken, signature, publicUrl, params) ? 'valid' : 'invalid';
}

export function formatSmsPhoneForSubject(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const nationalDigits = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
  if (nationalDigits.length !== 10) return phone;
  return `(${nationalDigits.slice(0, 3)}) ${nationalDigits.slice(3, 6)}-${nationalDigits.slice(6)}`;
}

export function smsInquiryNotification(input: {
  kind: SmsNotificationKind;
  phone: string;
  body: string;
  receivedAt: Date;
  mediaUrls: string[];
  appUrl: string;
}): { to: string; subject: string; html: string; text: string } {
  const formattedPhone = formatSmsPhoneForSubject(input.phone);
  const subject =
    input.kind === 'new'
      ? `New text inquiry from ${formattedPhone}`
      : `Update to text inquiry from ${formattedPhone}`;
  const heading = input.kind === 'new' ? 'New text inquiry' : 'Text inquiry update';
  const receivedAt = input.receivedAt.toISOString();
  const inquiryUrl = new URL('/admin/inquiries', input.appUrl).toString();
  const photoHtml = input.mediaUrls.length
    ? `<ul>${input.mediaUrls
        .map(
          (url, index) =>
            `<li><a href="${escapeHtml(url)}">Photo ${index + 1}</a> — ${escapeHtml(url)}</li>`,
        )
        .join('')}</ul>`
    : '<p>Photos: None</p>';
  const photoText = input.mediaUrls.length
    ? input.mediaUrls.map((url, index) => `Photo ${index + 1}: ${url}`).join('\n')
    : 'Photos: None';
  const html = [
    '<div style="max-width:560px;margin:0 auto;padding:24px;font-family:Arial,Helvetica,sans-serif;">',
    `<h1>${heading}</h1>`,
    `<p><strong>Phone:</strong> ${escapeHtml(input.phone)}</p>`,
    `<p><strong>Message:</strong><br>${escapeHtml(input.body).replace(/\n/g, '<br>')}</p>`,
    `<p><strong>Received:</strong> ${receivedAt}</p>`,
    `<p><strong>Photos</strong></p>${photoHtml}`,
    `<p><a href="${escapeHtml(inquiryUrl)}">Open private inquiry list</a></p>`,
    '</div>',
  ].join('');
  const text = [
    heading,
    '',
    `Phone: ${input.phone}`,
    `Message: ${input.body}`,
    `Received: ${receivedAt}`,
    photoText,
    `Private inquiry list: ${inquiryUrl}`,
  ].join('\n');

  return { to: SMS_NOTIFICATION_RECIPIENT, subject, html, text };
}
