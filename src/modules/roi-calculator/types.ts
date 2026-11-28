// @polsia:framework-owned — stable ROI calculator content contract. Keep the
// business data and formula in src/lib/roi-calculator/content.ts.

export type RoiValues = Record<string, number>;

export interface RoiInput {
  id: string;
  label: string;
  description: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  prefix?: string;
  suffix?: string;
}

export type RoiResultFormat = 'currency' | 'number' | 'percent';

export interface RoiResult {
  id: string;
  label: string;
  value: number;
  format: RoiResultFormat;
  suffix?: string;
  description?: string;
  emphasized?: boolean;
}

export interface RoiTierAnchor {
  id: string;
  name: string;
  description: string;
  monthlyCost: number;
  priceLabel: string;
  href: string;
  maxMonthlyVolume?: number;
}

export interface RoiCalculatorContent {
  eyebrow?: string;
  title: string;
  intro: string;
  assumptions: string;
  locale: string;
  currency: string;
  inputs: RoiInput[];
  tiers: RoiTierAnchor[];
}
