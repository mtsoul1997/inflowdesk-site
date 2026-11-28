// @polsia:user-owned — shared inquiry payload and response contracts.
import { z } from 'zod';

const demoInquirySchema = z.object({
  kind: z.literal('demo'),
  name: z.string().trim().min(1).max(120),
  shopName: z.string().trim().min(1).max(160),
  phone: z.string().trim().min(7).max(40),
  smsConsent: z.boolean().default(false),
  email: z.string().trim().email().max(254),
  trade: z.enum(['HVAC', 'Plumbing', 'HVAC and plumbing']),
  bestTime: z.string().trim().min(1).max(120),
  cityArea: z.string().trim().max(120).optional(),
  teamSize: z.union([z.literal(''), z.enum(['1', '2–5', '6–10', '10+'])]).optional(),
  website: z.string().max(0).optional(),
});

const salesInquirySchema = z.object({
  kind: z.literal('sales_interest'),
  name: z.string().trim().min(1).max(120),
  phone: z.union([z.literal(''), z.string().trim().min(7).max(40)]).optional(),
  email: z.string().trim().email().max(254),
  shopName: z.string().trim().max(160).optional(),
  interest: z.enum(['Trade-school graduate', 'Independent 1099 sales representative']),
  website: z.string().max(0).optional(),
});

export const inquiryRequestSchema = z.discriminatedUnion('kind', [
  demoInquirySchema,
  salesInquirySchema,
]);

export const inquiryCreateResponseSchema = z.object({
  ok: z.literal(true),
  id: z.string(),
  emailSent: z.boolean(),
});

export const inquiryErrorResponseSchema = z.object({
  errors: z.record(z.string(), z.string()).optional(),
  error: z.string().optional(),
});

export const adminInquirySchema = z.object({
  id: z.string(),
  kind: z.enum(['demo', 'sales_interest']),
  name: z.string(),
  shopName: z.string().nullable(),
  phone: z.string().nullable(),
  smsConsent: z.boolean().nullable().optional(),
  email: z.string().email(),
  trade: z.string().nullable(),
  bestTime: z.string().nullable(),
  cityArea: z.string().nullable(),
  teamSize: z.string().nullable(),
  interest: z.string().nullable(),
  createdAt: z.string(),
});

export const adminSmsMessageSchema = z.object({
  id: z.string(),
  type: z.literal('Text message'),
  phone: z.string(),
  body: z.string(),
  receivedAt: z.string(),
  mediaUrls: z.array(z.string().url()),
});

export const adminSmsInquirySchema = z.object({
  id: z.string(),
  phone: z.string(),
  startedAt: z.string(),
  messages: z.array(adminSmsMessageSchema),
});

export const adminInquiryListSchema = z.object({
  inquiries: z.array(adminInquirySchema),
  smsInquiries: z.array(adminSmsInquirySchema).default([]),
});

export type InquiryRequest = z.infer<typeof inquiryRequestSchema>;
export type InquiryErrorResponse = z.infer<typeof inquiryErrorResponseSchema>;
export type AdminInquiry = z.infer<typeof adminInquirySchema>;
export type AdminSmsInquiry = z.infer<typeof adminSmsInquirySchema>;
