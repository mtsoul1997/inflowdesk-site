// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';
import twilio from 'twilio';
import {
  decideSmsHandling,
  FIRST_TEXT_REPLY,
  FOLLOW_UP_TEXT_REPLY,
  isControlKeywordMessage,
  isWithinSmsInquiryWindow,
  SMS_NOTIFICATION_RECIPIENT,
  smsInquiryNotification,
  SMS_NOTIFICATION_THROTTLE_MS,
  SMS_RATE_LIMIT,
  SMS_INQUIRY_WINDOW_MS,
  validateInboundSignature,
} from '@/lib/business/sms-inbound';

const testNow = new Date('2026-11-16T12:00:00.000Z');

describe('inbound SMS policy', () => {
  it('matches each complete control keyword case-insensitively after trimming', () => {
    const keywords = [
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
    ];

    for (const keyword of keywords) {
      expect(isControlKeywordMessage(`  ${keyword.toLowerCase()}  `)).toBe(true);
    }
    expect(isControlKeywordMessage('STOP please help')).toBe(false);
  });

  it('keeps the fixed 24-hour inquiry boundary and exact TwiML reply copy', () => {
    const startedAt = new Date(testNow.getTime() - SMS_INQUIRY_WINDOW_MS + 1);
    expect(isWithinSmsInquiryWindow(startedAt, testNow)).toBe(true);
    expect(isWithinSmsInquiryWindow(new Date(testNow.getTime() - SMS_INQUIRY_WINDOW_MS), testNow)).toBe(
      false,
    );
    expect(isWithinSmsInquiryWindow(new Date(testNow.getTime() + 1), testNow)).toBe(false);

    expect(
      decideSmsHandling({
        isControlKeyword: false,
        hasPriorServiceMessage: false,
        processedMessagesInLastHour: 0,
        lastNotificationAt: null,
        receivedAt: testNow,
      }),
    ).toEqual({ processed: true, replyText: FIRST_TEXT_REPLY, notification: 'new' });
    expect(
      decideSmsHandling({
        isControlKeyword: false,
        hasPriorServiceMessage: true,
        processedMessagesInLastHour: 1,
        lastNotificationAt: testNow,
        receivedAt: new Date(testNow.getTime() + SMS_NOTIFICATION_THROTTLE_MS - 1),
      }),
    ).toEqual({ processed: true, replyText: FOLLOW_UP_TEXT_REPLY, notification: null });
    expect(
      decideSmsHandling({
        isControlKeyword: false,
        hasPriorServiceMessage: true,
        processedMessagesInLastHour: 1,
        lastNotificationAt: testNow,
        receivedAt: new Date(testNow.getTime() + SMS_NOTIFICATION_THROTTLE_MS),
      }).notification,
    ).toBe('update');
  });

  it('processes the 30th message, records the 31st without notification, and keeps its reply', () => {
    const thirtieth = decideSmsHandling({
      isControlKeyword: false,
      hasPriorServiceMessage: true,
      processedMessagesInLastHour: SMS_RATE_LIMIT - 1,
      lastNotificationAt: new Date(testNow.getTime() - SMS_NOTIFICATION_THROTTLE_MS),
      receivedAt: testNow,
    });
    const overLimit = decideSmsHandling({
      isControlKeyword: false,
      hasPriorServiceMessage: true,
      processedMessagesInLastHour: SMS_RATE_LIMIT,
      lastNotificationAt: new Date(testNow.getTime() - SMS_NOTIFICATION_THROTTLE_MS),
      receivedAt: testNow,
    });

    expect(thirtieth).toEqual({
      processed: true,
      replyText: FOLLOW_UP_TEXT_REPLY,
      notification: 'update',
    });
    expect(overLimit).toEqual({
      processed: false,
      replyText: FOLLOW_UP_TEXT_REPLY,
      notification: null,
    });

    const firstMessageOverLimit = decideSmsHandling({
      isControlKeyword: false,
      hasPriorServiceMessage: false,
      processedMessagesInLastHour: SMS_RATE_LIMIT,
      lastNotificationAt: null,
      receivedAt: testNow,
    });
    expect(firstMessageOverLimit).toEqual({
      processed: false,
      replyText: FIRST_TEXT_REPLY,
      notification: null,
    });
  });

  it('sends no follow-up updates inside 15 minutes and allows one at the boundary', () => {
    const withinThrottle = [5, 10, 14].map((minutes) =>
      decideSmsHandling({
        isControlKeyword: false,
        hasPriorServiceMessage: true,
        processedMessagesInLastHour: 2,
        lastNotificationAt: testNow,
        receivedAt: new Date(testNow.getTime() + minutes * 60 * 1000),
      }).notification,
    );
    const atBoundary = new Date(testNow.getTime() + SMS_NOTIFICATION_THROTTLE_MS);
    const boundaryDecision = decideSmsHandling({
      isControlKeyword: false,
      hasPriorServiceMessage: true,
      processedMessagesInLastHour: 3,
      lastNotificationAt: testNow,
      receivedAt: atBoundary,
    });
    const afterUpdate = decideSmsHandling({
      isControlKeyword: false,
      hasPriorServiceMessage: true,
      processedMessagesInLastHour: 4,
      lastNotificationAt: atBoundary,
      receivedAt: new Date(atBoundary.getTime() + 5 * 60 * 1000),
    });

    expect(withinThrottle).toEqual([null, null, null]);
    expect(boundaryDecision.notification).toBe('update');
    expect(afterUpdate.notification).toBeNull();
  });

  it('returns an empty-reply decision for control keywords while retaining normal rate accounting', () => {
    expect(
      decideSmsHandling({
        isControlKeyword: true,
        hasPriorServiceMessage: false,
        processedMessagesInLastHour: 0,
        lastNotificationAt: null,
        receivedAt: testNow,
      }),
    ).toEqual({ processed: true, replyText: null, notification: null });
  });

  it('validates Twilio signatures and skips validation only when the token is absent', () => {
    const token = 'synthetic-twilio-token';
    const url = 'https://inflowdesk.net/api/sms/inbound';
    const params = {
      From: '+14045550123',
      Body: 'My AC stopped',
      MessageSid: 'SM-test',
      MediaUrl0: 'https://api.twilio.com/2010-04-01/Accounts/ACtest/Messages/MMtest/Media/MEtest',
    };
    const signature = twilio.getExpectedTwilioSignature(token, url, params);
    const validate = (secret: string, incoming: string, target: string, body: Record<string, string | string[]>) =>
      twilio.validateRequest(secret, incoming, target, body);

    expect(validateInboundSignature(token, signature, url, params, validate)).toBe('valid');
    expect(validateInboundSignature(token, 'invalid-signature', url, params, validate)).toBe('invalid');
    const validateMock = vi.fn(validate);
    expect(validateInboundSignature(undefined, null, url, params, validateMock)).toBe('skipped');
    expect(validateMock).not.toHaveBeenCalled();
  });

  it('builds the requested owner email with links, timestamp, photos, and formatted subject', () => {
    const photoUrl = 'https://api.twilio.com/2010-04-01/Accounts/ACtest/Messages/MMtest/Media/MEtest';
    const email = smsInquiryNotification({
      kind: 'new',
      phone: '+14708046300',
      body: 'The upstairs AC stopped cooling.',
      receivedAt: testNow,
      mediaUrls: [photoUrl],
      appUrl: 'https://inflowdesk.net',
    });

    expect(SMS_NOTIFICATION_RECIPIENT).toBe('inflowdesk2026@gmail.com');
    expect(email.to).toBe('inflowdesk2026@gmail.com');
    expect(email.subject).toBe('New text inquiry from (470) 804-6300');
    expect(email.text).toContain('The upstairs AC stopped cooling.');
    expect(email.text).toContain(testNow.toISOString());
    expect(email.html).toContain(`href="${photoUrl}"`);
    expect(email.text).toContain('https://inflowdesk.net/admin/inquiries');
  });
});
