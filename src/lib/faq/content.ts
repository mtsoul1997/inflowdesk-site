// @polsia:user-owned — FAQ content AND its shape. Edit the questions/answers and
// the CTA below. You may also EXTEND these types (e.g. add a `category` field) to
// support a richer layout — the sealed <FaqJsonLd> only reads `question` +
// `answer`, so extending FaqItem is safe. This is your content file.

export interface FaqItem {
  /** Stable identifier used by the accordion. */
  id: string;
  /** Shown in the accordion AND emitted as the JSON-LD Question name. */
  question: string;
  /** Shown in the accordion AND emitted as the JSON-LD Answer text. Plain text. */
  answer: string;
}

/** Call-to-action under the FAQ. Set the content's `cta` to null to hide it. */
export interface FaqCta {
  label: string;
  href: string;
}

export interface FaqContent {
  /** Optional intro paragraph under the H1. */
  intro?: string;
  /** The question/answer pairs — rendered in the accordion AND as FAQPage JSON-LD. */
  items: FaqItem[];
  /** The CTA under the list, or `null` for a CTA-free FAQ page. */
  cta: FaqCta | null;
}

export const faqContent: FaqContent = {
  intro: 'Plain answers about 24/7 AI intake for Atlanta-area HVAC and plumbing shops.',
  items: [
    {
      id: 'person-or-ai',
      question: 'Is this a person or AI?',
      answer: 'AI intake, with the owner always making the final call.',
    },
    {
      id: 'phone-line',
      question: 'Does it replace my phone line?',
      answer: 'No, it catches inquiries you’d otherwise miss.',
    },
    {
      id: 'urgent-requests',
      question: 'What happens with urgent requests?',
      answer: 'They’re flagged urgent and sent to the owner right away.',
    },
    {
      id: 'information-kept',
      question: 'What information is kept?',
      answer: 'Only what’s needed for the job summary; see the privacy policy.',
    },
  ],
  cta: {
    label: 'Book a demo',
    href: '/book-demo',
  },
};
