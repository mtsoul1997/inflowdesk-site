import { describe, expect, it } from 'vitest';
import { calculateRoi } from '@/lib/roi-calculator/content';

function resultsFor(values: Record<string, number>) {
  return Object.fromEntries(calculateRoi(values).map((result) => [result.id, result.value]));
}

describe('missed-call revenue estimate', () => {
  it('calculates the requested annual and monthly estimate', () => {
    const results = resultsFor({
      callsPerWeek: 10,
      missedShare: 50,
      conversionShare: 50,
      averageJobValue: 500,
    });

    expect(results.annualRisk).toBe(65000);
    expect(results.monthlyRisk).toBeCloseTo(5416.67, 2);
  });

  it('returns zero when all inputs are zero', () => {
    const results = resultsFor({
      callsPerWeek: 0,
      missedShare: 0,
      conversionShare: 0,
      averageJobValue: 0,
    });

    expect(results.annualRisk).toBe(0);
    expect(results.monthlyRisk).toBe(0);
  });

  it('supports the declared upper bounds and clamps out-of-range values', () => {
    const results = resultsFor({
      callsPerWeek: 1200,
      missedShare: 120,
      conversionShare: 120,
      averageJobValue: 1200000,
    });

    expect(results.annualRisk).toBe(52000000000);
    expect(results.monthlyRisk).toBeCloseTo(52000000000 / 12, 2);
  });

  it('treats non-finite and negative boundary values as zero', () => {
    const results = resultsFor({
      callsPerWeek: -1,
      missedShare: Number.POSITIVE_INFINITY,
      conversionShare: -1,
      averageJobValue: Number.NaN,
    });

    expect(results.annualRisk).toBe(0);
    expect(results.monthlyRisk).toBe(0);
  });
});
