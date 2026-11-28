// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import twilio from 'twilio';

const mocks = vi.hoisted(() => {
  const tx = {
    $queryRaw: vi.fn().mockResolvedValue([]),
    smsMessage: {
      findUnique: vi.fn().mockResolvedValue(null),
      count: vi.fn().mockResolvedValue(0),
      create: vi.fn().mockResolvedValue({}),
    },
    smsInquiry: {
      findFirst: vi.fn().mockResolvedValue(null),
      create: vi.fn().mockResolvedValue({ id: 'synthetic-inquiry' }),
      update: vi.fn().mockResolvedValue({}),
    },
  };

  return {
    authToken: undefined as string | undefined,
    tx,
    prisma: {
      $transaction: vi.fn(),
    },
  };
});

vi.mock('server-only', () => ({}));
vi.mock('next/server', () => ({ after: vi.fn() }));
vi.mock('@/lib/db', () => ({ prisma: mocks.prisma }));
vi.mock('@/lib/email/send', () => ({ sendEmail: vi.fn() }));
vi.mock('@/lib/env', () => ({
  env: {
    get TWILIO_AUTH_TOKEN() {
      return mocks.authToken;
    },
    NEXT_PUBLIC_APP_URL: 'https://inflowdesk.net',
  },
}));

import { POST } from '@/app/api/sms/inbound/route';

const fields = {
  From: '+14045550123',
  Body: 'My AC stopped',
  MessageSid: 'SM-synthetic-test',
};
const requestPath = '/api/sms/inbound?AccountSid=ACsynthetic&source=web';
const publicUrl = `https://www.inflowdesk.net${requestPath}`;
const formBody = new URLSearchParams(fields).toString();

function simulatedPost(signature?: string): Request {
  const headers = new Headers({
    'content-type': 'application/x-www-form-urlencoded',
    host: '127.0.0.1:3000',
    'x-forwarded-host': 'www.inflowdesk.net',
  });
  if (signature) headers.set('x-twilio-signature', signature);

  return new Request(`http://127.0.0.1:3000${requestPath}`, {
    method: 'POST',
    headers,
    body: formBody,
  });
}

describe('POST /api/sms/inbound signature handling', () => {
  beforeEach(() => {
    mocks.authToken = undefined;
    vi.clearAllMocks();
    mocks.tx.$queryRaw.mockResolvedValue([]);
    mocks.tx.smsMessage.findUnique.mockResolvedValue(null);
    mocks.tx.smsMessage.count.mockResolvedValue(0);
    mocks.tx.smsMessage.create.mockResolvedValue({});
    mocks.tx.smsInquiry.findFirst.mockResolvedValue(null);
    mocks.tx.smsInquiry.create.mockResolvedValue({ id: 'synthetic-inquiry' });
    mocks.tx.smsInquiry.update.mockResolvedValue({});
    mocks.prisma.$transaction.mockImplementation(
      async (callback: (transaction: typeof mocks.tx) => Promise<unknown>) => callback(mocks.tx),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('accepts valid inbound fields without a configured token and warns without validating', async () => {
    const validator = vi.spyOn(twilio, 'validateRequest');
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});

    const response = await POST(simulatedPost());

    expect(response.status).toBe(200);
    expect(await response.text()).toContain('<Response><Message>');
    expect(warning).toHaveBeenCalledWith(
      'TWILIO_AUTH_TOKEN is not configured; inbound SMS signature validation is skipped.',
    );
    expect(validator).not.toHaveBeenCalled();
    expect(mocks.prisma.$transaction).toHaveBeenCalledOnce();
    expect(mocks.tx.smsMessage.create).toHaveBeenCalledOnce();
  });

  it('accepts a valid signature made for the public HTTPS URL, host, path, and query', async () => {
    const token = 'synthetic-twilio-token';
    mocks.authToken = token;
    const signature = twilio.getExpectedTwilioSignature(token, publicUrl, fields);
    const validator = vi.spyOn(twilio, 'validateRequest');

    const response = await POST(simulatedPost(signature));

    expect(response.status).toBe(200);
    expect(validator).toHaveBeenCalledWith(token, signature, publicUrl, fields);
    expect(mocks.prisma.$transaction).toHaveBeenCalledOnce();
    expect(mocks.tx.smsMessage.create).toHaveBeenCalledOnce();
  });

  it('rejects an invalid signature before processing the inbound message', async () => {
    mocks.authToken = 'synthetic-twilio-token';
    const validator = vi.spyOn(twilio, 'validateRequest');

    const response = await POST(simulatedPost('invalid-signature'));

    expect(response.status).toBe(403);
    expect(validator).toHaveBeenCalledWith(
      'synthetic-twilio-token',
      'invalid-signature',
      publicUrl,
      fields,
    );
    expect(mocks.prisma.$transaction).not.toHaveBeenCalled();
  });
});
