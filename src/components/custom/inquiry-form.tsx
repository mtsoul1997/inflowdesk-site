// @polsia:user-owned — Book a demo and Careers / Sales reps inquiry forms.
'use client';

import { useState } from 'react';
import { apiFetch } from '@/lib/api-client';
import {
  type InquiryErrorResponse,
  inquiryCreateResponseSchema,
  inquiryErrorResponseSchema,
} from '@/lib/contracts/inquiries';

type InquiryKind = 'demo' | 'sales_interest';
type FormValues = {
  name: string;
  shopName: string;
  phone: string;
  email: string;
  trade: string;
  bestTime: string;
  cityArea: string;
  teamSize: string;
  interest: string;
  website: string;
};
type FieldErrors = Partial<Record<keyof FormValues, string>>;

const labels: Record<keyof FormValues, string> = {
  name: 'Your name',
  shopName: 'Shop name',
  phone: 'Phone number',
  email: 'Email address',
  trade: 'Trade',
  bestTime: 'Best time to reach the owner',
  cityArea: 'City / area',
  teamSize: 'How many techs or trucks?',
  interest: 'I’m interested as',
  website: 'Website',
};

function fieldErrorsFrom(value: InquiryErrorResponse['errors']): FieldErrors {
  if (!value) return {};
  const allowedKeys = new Set<keyof FormValues>([
    'name',
    'shopName',
    'phone',
    'email',
    'trade',
    'bestTime',
    'cityArea',
    'teamSize',
    'interest',
    'website',
  ]);
  return Object.fromEntries(
    Object.entries(value).filter(([key]) => allowedKeys.has(key as keyof FormValues)),
  ) as FieldErrors;
}

export function InquiryForm({ kind }: { kind: InquiryKind }) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    shopName: '',
    phone: '',
    email: '',
    trade: '',
    bestTime: '',
    cityArea: '',
    teamSize: '',
    interest: '',
    website: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState('');
  const [needsDirectContact, setNeedsDirectContact] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [state, setState] = useState<'idle' | 'submitting' | 'saved' | 'error'>('idle');

  const isDemo = kind === 'demo';
  const update = (key: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (state === 'error') {
      setState('idle');
      setMessage('');
      setNeedsDirectContact(false);
    }
  };

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('submitting');
    setErrors({});
    setMessage('');
    setNeedsDirectContact(false);

    const payload = isDemo
      ? {
          kind: 'demo' as const,
          name: values.name,
          shopName: values.shopName,
          phone: values.phone,
          smsConsent,
          email: values.email,
          trade: values.trade,
          bestTime: values.bestTime,
          cityArea: values.cityArea,
          teamSize: values.teamSize,
          website: values.website,
        }
      : {
          kind: 'sales_interest' as const,
          name: values.name,
          shopName: values.shopName,
          phone: values.phone,
          email: values.email,
          interest: values.interest,
          website: values.website,
        };

    try {
      const result = await apiFetch('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify(payload),
        schema: inquiryCreateResponseSchema,
      });
      if (result.emailSent) {
        setState('saved');
        setMessage('Thanks — we’ll be in touch within one business day.');
      } else {
        setState('error');
        setMessage(
          'Your request was saved for private review, but the email notification could not be sent.',
        );
        setNeedsDirectContact(true);
      }
    } catch (error) {
      const parsed = inquiryErrorResponseSchema.safeParse(
        error instanceof Error ? error.cause : undefined,
      );
      if (parsed.success && parsed.data.errors) {
        setErrors(fieldErrorsFrom(parsed.data.errors));
      }

      const code = parsed.success ? parsed.data.error : undefined;
      if (code === 'inquiry_storage_unavailable') {
        setMessage('We could not save your request right now. Please try again.');
      } else if (parsed.success && parsed.data.errors) {
        setMessage('Please check the highlighted fields and try again.');
      } else {
        setMessage('We could not confirm that your request was completed.');
        setNeedsDirectContact(true);
      }
      setState('error');
    }
  }

  const field = (
    key: keyof FormValues,
    options: { type?: string; required?: boolean; placeholder?: string; choices?: string[] } = {},
  ) => {
    const controlId = `${kind}-${key}-input`;
    const errorId = `${kind}-${key}-error`;
    return (
      <label
        className={key === 'interest' ? 'form-field form-field--wide' : 'form-field'}
        htmlFor={controlId}
        key={key}
      >
        <span className="form-field__label">
          {labels[key]}
          {options.required ? <b aria-hidden="true"> *</b> : null}
        </span>
        {options.choices ? (
          <select
            aria-describedby={errors[key] ? errorId : undefined}
            aria-invalid={Boolean(errors[key])}
            id={controlId}
            name={key}
            onChange={(event) => update(key, event.target.value)}
            required={options.required}
            value={values[key]}
          >
            <option value="">{options.placeholder ?? 'Choose one'}</option>
            {options.choices.map((choice) => (
              <option key={choice} value={choice}>
                {choice}
              </option>
            ))}
          </select>
        ) : (
          <input
            aria-describedby={errors[key] ? errorId : undefined}
            aria-invalid={Boolean(errors[key])}
            autoComplete={
              key === 'name'
                ? 'name'
                : key === 'shopName'
                  ? 'organization'
                  : key === 'phone'
                    ? 'tel'
                    : key === 'email'
                      ? 'email'
                      : undefined
            }
            id={controlId}
            name={key}
            onChange={(event) => update(key, event.target.value)}
            placeholder={options.placeholder}
            required={options.required}
            type={options.type ?? 'text'}
            value={values[key]}
          />
        )}
        {errors[key] ? (
          <span className="form-field__error" id={errorId}>
            {errors[key]}
          </span>
        ) : null}
      </label>
    );
  };

  return (
    <form className="inquiry-form" noValidate onSubmit={submit}>
      <div className="inquiry-form__grid">
        {field('name', { required: true })}
        {isDemo
          ? field('shopName', { required: true })
          : field('shopName', { placeholder: 'Optional' })}
        {isDemo
          ? null
          : field('interest', {
              required: true,
              choices: ['Trade-school graduate', 'Independent 1099 sales representative'],
            })}
        {isDemo ? (
          <div className="inquiry-form__phone-consent">
            {field('phone', { type: 'tel', required: true })}
            <label className="sms-consent" htmlFor="demo-sms-consent">
              <input
                checked={smsConsent}
                id="demo-sms-consent"
                name="smsConsent"
                onChange={(event) => setSmsConsent(event.target.checked)}
                type="checkbox"
              />
              <span>
                Yes, Inflow Desk may text me about my demo request. Message frequency varies. Msg
                &amp; data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a
                condition of purchase.
              </span>
            </label>
          </div>
        ) : (
          field('phone', { type: 'tel', placeholder: 'Optional' })
        )}
        {field('email', { type: 'email', required: true })}
        {isDemo
          ? field('trade', { required: true, choices: ['HVAC', 'Plumbing', 'HVAC and plumbing'] })
          : null}
        {isDemo
          ? field('bestTime', { required: true, placeholder: 'For example, weekday mornings' })
          : null}
        {isDemo ? field('cityArea', { placeholder: 'Optional' }) : null}
        {isDemo
          ? field('teamSize', {
              choices: ['1', '2–5', '6–10', '10+'],
              placeholder: 'Choose one (optional)',
            })
          : null}
      </div>
      <label className="honeypot" htmlFor={`${kind}-website-input`} aria-hidden="true">
        {labels.website}
        <input
          autoComplete="off"
          id={`${kind}-website-input`}
          name="website"
          onChange={(event) => update('website', event.target.value)}
          tabIndex={-1}
          value={values.website}
        />
      </label>
      <button
        className="brand-button brand-button--form"
        type="submit"
        disabled={state === 'submitting'}
      >
        {state === 'submitting'
          ? 'Sending your request…'
          : isDemo
            ? 'Request a demo'
            : 'Send interest'}
      </button>
      {message ? (
        <output className={`form-message form-message--${state}`} aria-live="polite">
          {message}
          {needsDirectContact ? (
            <>
              {' '}
              <a href="mailto:inflowdesk2026@gmail.com">Email inflowdesk2026@gmail.com</a>.
            </>
          ) : null}
        </output>
      ) : null}
      <p className="form-note">
        Your details are stored for private owner review. The form reports whether the email
        notification was sent.
      </p>
    </form>
  );
}
