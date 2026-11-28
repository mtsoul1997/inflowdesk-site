// @polsia:user-owned — persist each inquiry before notifying the owner by email.
import { type SendEmailInput, sendEmail } from '@/lib/email/send';
import { notificationEmail } from '@/lib/email/templates';

export const INQUIRY_NOTIFICATION_RECIPIENT = 'inflowdesk2026@gmail.com';

export type InquiryNotificationData =
  | {
      kind: 'demo';
      name: string;
      shopName: string;
      phone: string;
      smsConsent: boolean;
      email: string;
      trade: string;
      bestTime: string;
      cityArea?: string;
      teamSize?: string;
    }
  | {
      kind: 'sales_interest';
      name: string;
      shopName?: string;
      phone: string;
      email: string;
      interest: string;
    };

export type InquiryEmailSender = (input: SendEmailInput) => Promise<{ id: string }>;

export function inquiryNotification(data: InquiryNotificationData): SendEmailInput {
  const isDemo = data.kind === 'demo';
  const type = isDemo ? 'Book a demo' : 'Careers / Sales reps';
  const lines = isDemo
    ? [
        `Inquiry type: ${type}`,
        `Name: ${data.name}`,
        `Shop name: ${data.shopName}`,
        `Phone: ${data.phone}`,
        `SMS consent: ${data.smsConsent ? 'Yes' : 'No'}`,
        `Email: ${data.email}`,
        `Trade: ${data.trade}`,
        `Best time to reach you: ${data.bestTime}`,
        `City / area: ${data.cityArea || 'Not provided'}`,
        `How many techs or trucks?: ${data.teamSize || 'Not provided'}`,
      ]
    : [
        `Inquiry type: ${type}`,
        `Name: ${data.name}`,
        `Shop name: ${data.shopName || 'Not provided'}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || 'Not provided'}`,
        `Interest: ${data.interest}`,
      ];

  return {
    to: INQUIRY_NOTIFICATION_RECIPIENT,
    ...notificationEmail({
      subject: `New ${type} inquiry from ${data.name}`,
      title: `New ${type} inquiry`,
      lines,
    }),
  };
}

/** Save first so a temporary email failure never removes the owner's inquiry record. */
export async function saveInquiryAndNotify(
  data: InquiryNotificationData,
  save: (inquiry: InquiryNotificationData) => Promise<{ id: string }>,
  send: InquiryEmailSender = sendEmail,
): Promise<{ id: string; emailSent: boolean }> {
  const saved = await save(data);

  try {
    const result = await send(inquiryNotification(data));
    return { id: saved.id, emailSent: result.id.trim().length > 0 };
  } catch {
    return { id: saved.id, emailSent: false };
  }
}
