// @polsia:user-owned — homepage missed-call calculator island.
'use client';

import { useMemo, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { calculateRoi, formatRoiResult, roiCalculatorContent } from '@/lib/roi-calculator/content';
import type { RoiInput, RoiValues } from '@/modules/roi-calculator/types';

const initialValues = Object.fromEntries(
  roiCalculatorContent.inputs.map((input) => [input.id, input.defaultValue]),
) as RoiValues;

function clampInput(input: RoiInput, value: number): number {
  if (!Number.isFinite(value)) return input.min;
  return Math.min(input.max, Math.max(input.min, value));
}

export function RoiCalculator() {
  const [values, setValues] = useState<RoiValues>(initialValues);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const results = useMemo(() => calculateRoi(values), [values]);

  function updateValue(input: RoiInput, value: number) {
    const nextValue = clampInput(input, value);
    setValues((current) => ({ ...current, [input.id]: nextValue }));
    setDrafts((current) => ({ ...current, [input.id]: String(nextValue) }));
  }

  return (
    <section
      aria-labelledby="missed-call-calculator-title"
      className="missed-call-calculator"
      id="calculator"
    >
      <header className="missed-call-calculator__heading">
        <p className="eyebrow eyebrow--copper">{roiCalculatorContent.eyebrow}</p>
        <h2 id="missed-call-calculator-title">{roiCalculatorContent.title}</h2>
        <p>{roiCalculatorContent.intro}</p>
      </header>
      <div className="missed-call-calculator__layout">
        <div className="missed-call-calculator__inputs">
          {roiCalculatorContent.inputs.map((input) => {
            const value = values[input.id] ?? input.defaultValue;
            return (
              <div className="missed-call-calculator__field" key={input.id}>
                <div>
                  <Label htmlFor={input.id}>{input.label}</Label>
                  <p className="missed-call-calculator__description" id={`${input.id}-description`}>
                    {input.description}
                  </p>
                </div>
                <div className="missed-call-calculator__control">
                  {input.prefix ? <span aria-hidden="true">{input.prefix}</span> : null}
                  <Input
                    aria-describedby={`${input.id}-description ${input.id}-range`}
                    id={input.id}
                    max={input.max}
                    min={input.min}
                    onBlur={(event) => updateValue(input, event.currentTarget.valueAsNumber)}
                    onChange={(event) => {
                      const { value: draft, valueAsNumber } = event.currentTarget;
                      setDrafts((current) => ({ ...current, [input.id]: draft }));
                      if (Number.isFinite(valueAsNumber)) {
                        setValues((current) => ({
                          ...current,
                          [input.id]: clampInput(input, valueAsNumber),
                        }));
                      }
                    }}
                    step={input.step}
                    type="number"
                    value={drafts[input.id] ?? value}
                  />
                  {input.suffix ? <span aria-hidden="true">{input.suffix}</span> : null}
                </div>
                <span className="sr-only" id={`${input.id}-range`}>
                  Enter a value from {input.min} to {input.max}.
                </span>
              </div>
            );
          })}
          <p className="missed-call-calculator__sample-note">
            Sample starting inputs; edit them to match your shop.
          </p>
        </div>
        <div aria-live="polite" className="missed-call-calculator__results">
          <p className="missed-call-calculator__estimate-label">Estimate based on your numbers</p>
          <div className="missed-call-calculator__result-grid">
            {results.map((result) => (
              <article className="missed-call-calculator__result" key={result.id}>
                <p>{result.label}</p>
                <output>{formatRoiResult(result)}</output>
                <span>{result.id === 'monthlyRisk' ? 'per month' : 'per year'}</span>
              </article>
            ))}
          </div>
          <p className="missed-call-calculator__assumptions">{roiCalculatorContent.assumptions}</p>
        </div>
      </div>
    </section>
  );
}
