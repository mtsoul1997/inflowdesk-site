// @polsia:user-owned — missed-call calculator inputs and formula.

import type { RoiCalculatorContent, RoiResult, RoiValues } from '@/modules/roi-calculator/types';

export const roiCalculatorContent: RoiCalculatorContent = {
  eyebrow: 'Missed-call calculator',
  title: 'Put your missed-call numbers into the equation.',
  intro:
    'Estimate the possible annual and monthly job value associated with calls you miss. Adjust each input to match your shop.',
  assumptions:
    'Sample starting inputs are shown. Replace them with your own numbers. This is a mathematical estimate based only on the values entered here, not a company statistic or a promise of revenue.',
  locale: 'en-US',
  currency: 'USD',
  inputs: [
    {
      id: 'callsPerWeek',
      label: 'Calls per week',
      description: 'Your typical incoming call volume in a week.',
      min: 0,
      max: 1000,
      step: 1,
      defaultValue: 10,
      suffix: 'calls',
    },
    {
      id: 'missedShare',
      label: 'Share missed after hours or while on jobs',
      description: 'The portion of those calls you cannot answer live.',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 50,
      suffix: '%',
    },
    {
      id: 'conversionShare',
      label: 'Share of answered calls that become jobs',
      description: 'Your estimate of how often an answered call becomes a job.',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 50,
      suffix: '%',
    },
    {
      id: 'averageJobValue',
      label: 'Average job value',
      description: 'Use your own average job value in US dollars.',
      min: 0,
      max: 1000000,
      step: 50,
      defaultValue: 500,
      prefix: '$',
    },
  ],
  tiers: [],
};

const inputBounds = Object.fromEntries(
  roiCalculatorContent.inputs.map((input) => [input.id, { min: input.min, max: input.max }]),
);

function finiteValue(values: RoiValues, id: string): number {
  const rawValue = values[id];
  const value = typeof rawValue === 'number' && Number.isFinite(rawValue) ? rawValue : 0;
  const bounds = inputBounds[id];
  if (!bounds) return 0;
  return Math.min(bounds.max, Math.max(bounds.min, value));
}

/** Revenue at risk = calls × missed share × conversion share × average job value × 52. */
export function calculateRoi(values: RoiValues): RoiResult[] {
  const callsPerWeek = finiteValue(values, 'callsPerWeek');
  const missedShare = finiteValue(values, 'missedShare') / 100;
  const conversionShare = finiteValue(values, 'conversionShare') / 100;
  const averageJobValue = finiteValue(values, 'averageJobValue');
  const annualRisk = callsPerWeek * missedShare * conversionShare * averageJobValue * 52;

  return [
    {
      id: 'monthlyRisk',
      label: 'Estimated revenue at risk per month',
      value: annualRisk / 12,
      format: 'currency',
      description: 'Annual estimate divided by 12.',
      emphasized: true,
    },
    {
      id: 'annualRisk',
      label: 'Estimated revenue at risk per year',
      value: annualRisk,
      format: 'currency',
      description: 'Calls per week × missed share × conversion share × average job value × 52.',
      emphasized: true,
    },
  ];
}

export function formatRoiResult(result: RoiResult): string {
  const fractionDigits = result.id === 'monthlyRisk' ? 2 : 0;
  return new Intl.NumberFormat(roiCalculatorContent.locale, {
    style: 'currency',
    currency: roiCalculatorContent.currency,
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(Number.isFinite(result.value) ? result.value : 0);
}
