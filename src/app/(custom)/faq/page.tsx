// @polsia:user-owned — Inflow Desk's public FAQ.
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { faqContent } from '@/lib/faq/content';
import { publicMetadata } from '@/lib/public-metadata';
import { FaqJsonLd } from '@/modules/faq-page/faq-jsonld';

export const metadata = publicMetadata({
  title: 'FAQ about AI Text Answering',
  description:
    'Answers about AI text answering for HVAC and plumbing shops in the Atlanta metro, including urgent requests, phone lines, and what information is kept.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <main className="interior-page faq-page">
      <FaqJsonLd items={faqContent.items} />
      <div className="section-shell">
        <header className="faq-page__intro">
          <p className="eyebrow eyebrow--copper">Inflow Desk · FAQ</p>
          <h1>Good questions from a busy shop.</h1>
          {faqContent.intro ? <p>{faqContent.intro}</p> : null}
        </header>
        <div className="faq-grid">
          {faqContent.items.map((item) => (
            <article className="faq-card" key={item.id}>
              <h2>{item.question}</h2>
              <p>{item.answer}</p>
              {item.id === 'information-kept' ? (
                <Link className="text-link" href="/privacy">
                  Read the privacy policy
                </Link>
              ) : null}
            </article>
          ))}
        </div>
        {faqContent.cta ? (
          <div className="faq-page__cta">
            <p>Want to walk through the intake examples for your shop?</p>
            <Button asChild className="brand-button">
              <Link href={faqContent.cta.href}>{faqContent.cta.label}</Link>
            </Button>
          </div>
        ) : null}
      </div>
    </main>
  );
}
