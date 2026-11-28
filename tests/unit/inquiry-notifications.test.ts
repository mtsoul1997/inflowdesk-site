// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/email/send', () => ({ sendEmail: vi.fn() }));

import { sendEmail } from '@/lib/email/send';
import {
  INQUIRY_NOTIFICATION_RECIPIENT,
  saveInquiryAndNotify,
  type InquiryNotificationData,
} from '@/lib/business/inquiry-notifications';
import { adminInquiryListSchema, inquiryRequestSchema } from '@/lib/contracts/inquiries';
import { inquiryPersistenceData } from '@/lib/business/inquiry-persistence';

const demoInquiry: InquiryNotificationData = {
  kind: 'demo',
  name: 'Jordan Lee',
  shopName: 'Peachtree Heating',
  phone: '404-555-0182',
  smsConsent: false,
  email: 'jordan@example.test',
  trade: 'HVAC and plumbing',
  bestTime: 'Weekday mornings',
  cityArea: 'East Point',
  teamSize: '2–5',
};

const salesInquiry: InquiryNotificationData = {
  kind: 'sales_interest',
  name: 'Taylor Morgan',
  shopName: 'Southside HVAC',
  email: 'taylor@example.test',
  phone: '470-555-0164',
  interest: 'Independent 1099 sales representative',
};

describe('inquiry email notifications', () => {
  beforeEach(() => {
    vi.mocked(sendEmail).mockReset();
  });

  it('saves a demo request before sending all its submitted values to the owner', async () => {
    expect(INQUIRY_NOTIFICATION_RECIPIENT).toBe('inflowdesk2026@gmail.com');
    const order: string[] = [];
    const save = vi.fn(async () => {
      order.push('save');
      return { id: 'demo-1' };
    });
    vi.mocked(sendEmail).mockImplementation(async () => {
      order.push('send');
      return { id: 'email-1' };
    });

    const result = await saveInquiryAndNotify(demoInquiry, save);

    expect(order).toEqual(['save', 'send']);
    expect(result).toEqual({ id: 'demo-1', emailSent: true });
    expect(sendEmail).toHaveBeenCalledWith({
      to: INQUIRY_NOTIFICATION_RECIPIENT,
      subject: 'New Book a demo inquiry from Jordan Lee',
      html: expect.any(String),
      text: [
        'New Book a demo inquiry',
        '',
        'Inquiry type: Book a demo',
        'Name: Jordan Lee',
        'Shop name: Peachtree Heating',
        'Phone: 404-555-0182',
        'SMS consent: No',
        'Email: jordan@example.test',
        'Trade: HVAC and plumbing',
        'Best time to reach you: Weekday mornings',
        'City / area: East Point',
        'How many techs or trucks?: 2–5',
      ].join('\n'),
    });
    expect(save).toHaveBeenCalledWith(demoInquiry);
  });

  it('includes checked SMS consent in the saved inquiry and owner email', async () => {
    const checkedInquiry: InquiryNotificationData = { ...demoInquiry, smsConsent: true };
    const order: string[] = [];
    const save = vi.fn(async (data: InquiryNotificationData) => {
      order.push('save');
      if (data.kind === 'demo') expect(data.smsConsent).toBe(true);
      return { id: 'demo-checked' };
    });
    const send = vi.fn(async () => {
      order.push('send');
      return { id: 'email-checked' };
    });

    const result = await saveInquiryAndNotify(checkedInquiry, save, send);

    expect(order).toEqual(['save', 'send']);
    expect(result).toEqual({ id: 'demo-checked', emailSent: true });
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({
        to: INQUIRY_NOTIFICATION_RECIPIENT,
        text: expect.stringContaining('SMS consent: Yes'),
      }),
    );
  });

  it('persists explicit consent values for demos and leaves historical absence unrecorded', () => {
    expect(inquiryPersistenceData({ ...demoInquiry, smsConsent: false }).smsConsent).toBe(false);
    expect(inquiryPersistenceData({ ...demoInquiry, smsConsent: true }).smsConsent).toBe(true);
    expect(inquiryPersistenceData(salesInquiry).smsConsent).toBeNull();

    const base = {
      id: 'inquiry-1',
      kind: 'demo',
      name: 'Jordan Lee',
      shopName: 'Peachtree Heating',
      phone: '404-555-0182',
      email: 'jordan@example.test',
      trade: 'HVAC',
      bestTime: 'Weekday mornings',
      cityArea: null,
      teamSize: null,
      interest: null,
      createdAt: '2026-11-12T12:00:00.000Z',
    };
    const read = adminInquiryListSchema.parse({
      inquiries: [
        { ...base, smsConsent: true },
        { ...base, id: 'inquiry-2', smsConsent: false },
        { ...base, id: 'historical' },
      ],
    });

    expect(read.inquiries.map((inquiry) => inquiry.smsConsent ?? 'Not recorded')).toEqual([
      true,
      false,
      'Not recorded',
    ]);
  });

  it('sends every sales-interest value, including the optional phone, to the owner', async () => {
    const send = vi.fn(async () => ({ id: 'email-2' }));

    await saveInquiryAndNotify(salesInquiry, async () => ({ id: 'sales-1' }), send);

    expect(send).toHaveBeenCalledWith({
      to: 'inflowdesk2026@gmail.com',
      subject: 'New Careers / Sales reps inquiry from Taylor Morgan',
      html: expect.any(String),
      text: [
        'New Careers / Sales reps inquiry',
        '',
        'Inquiry type: Careers / Sales reps',
        'Name: Taylor Morgan',
        'Shop name: Southside HVAC',
        'Email: taylor@example.test',
        'Phone: 470-555-0164',
        'Interest: Independent 1099 sales representative',
      ].join('\n'),
    });
  });

  it('keeps the saved inquiry and reports email failure truthfully', async () => {
    const saved: InquiryNotificationData[] = [];
    const save = vi.fn(async (data: InquiryNotificationData) => {
      saved.push(data);
      return { id: 'persisted-despite-email-failure' };
    });
    const send = vi.fn(async () => {
      throw new Error('email proxy unavailable');
    });

    const result = await saveInquiryAndNotify(demoInquiry, save, send);

    expect(saved).toEqual([demoInquiry]);
    expect(result).toEqual({ id: 'persisted-despite-email-failure', emailSent: false });
  });

  it('keeps a saved inquiry and treats a suppressed email as not sent', async () => {
    const saved: InquiryNotificationData[] = [];
    const order: string[] = [];
    const result = await saveInquiryAndNotify(
      demoInquiry,
      async (data) => {
        order.push('save');
        saved.push(data);
        return { id: 'demo-suppressed' };
      },
      async () => {
        order.push('send');
        return { id: '' };
      },
    );

    expect(order).toEqual(['save', 'send']);
    expect(saved).toEqual([demoInquiry]);
    expect(result).toEqual({ id: 'demo-suppressed', emailSent: false });
  });

  it('does not report an empty or whitespace-only email receipt as sent', async () => {
    const result = await saveInquiryAndNotify(
      demoInquiry,
      async () => ({ id: 'demo-without-receipt' }),
      async () => ({ id: '   ' }),
    );

    expect(result).toEqual({ id: 'demo-without-receipt', emailSent: false });
  });

  it('accepts empty optional demo details and the four exact team-size choices', () => {
    const request = {
      kind: 'demo',
      name: 'Jordan Lee',
      shopName: 'Peachtree Heating',
      phone: '404-555-0182',
      email: 'jordan@example.test',
      trade: 'HVAC',
      bestTime: 'Weekday mornings',
      cityArea: '',
      teamSize: '',
      smsConsent: false,
    };

    const unchecked = inquiryRequestSchema.safeParse(request);
    expect(unchecked.success).toBe(true);
    if (unchecked.success) {
      expect(unchecked.data.kind === 'demo' && unchecked.data.smsConsent).toBe(false);
    }
    expect(inquiryRequestSchema.safeParse({ ...request, smsConsent: true }).success).toBe(true);
    expect(inquiryRequestSchema.safeParse({ ...request, smsConsent: 'yes' }).success).toBe(false);
    for (const teamSize of ['1', '2–5', '6–10', '10+']) {
      expect(inquiryRequestSchema.safeParse({ ...request, teamSize }).success).toBe(true);
    }
    expect(inquiryRequestSchema.safeParse({ ...request, teamSize: '11+' }).success).toBe(false);
  });

  it('keeps the sales phone optional and accepts an optional shop name', () => {
    const request = {
      kind: 'sales_interest',
      name: 'Taylor Morgan',
      shopName: '',
      phone: '',
      email: 'taylor@example.test',
      interest: 'Trade-school graduate',
    };

    expect(inquiryRequestSchema.safeParse(request).success).toBe(true);
    expect(inquiryRequestSchema.safeParse({ ...request, phone: undefined }).success).toBe(true);
  });
});
