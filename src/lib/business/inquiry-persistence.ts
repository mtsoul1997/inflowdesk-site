// @polsia:user-owned — map validated inquiries to the private database record shape.
import type { InquiryNotificationData } from '@/lib/business/inquiry-notifications';

export function inquiryPersistenceData(inquiry: InquiryNotificationData) {
  return {
    kind: inquiry.kind,
    name: inquiry.name,
    email: inquiry.email,
    phone: inquiry.phone || null,
    smsConsent: inquiry.kind === 'demo' ? inquiry.smsConsent : null,
    shopName: inquiry.shopName?.trim() || null,
    trade: inquiry.kind === 'demo' ? inquiry.trade : null,
    bestTime: inquiry.kind === 'demo' ? inquiry.bestTime : null,
    cityArea: inquiry.kind === 'demo' ? inquiry.cityArea?.trim() || null : null,
    teamSize: inquiry.kind === 'demo' ? inquiry.teamSize || null : null,
    interest: inquiry.kind === 'sales_interest' ? inquiry.interest : null,
  };
}
