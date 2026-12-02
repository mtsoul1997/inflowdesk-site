// @polsia:user-owned — public HVAC and plumbing service-area pages.
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { publicMetadata } from '@/lib/public-metadata';
import { isServiceAreaSlug, serviceAreas } from '@/lib/service-areas';

type ServiceAreaPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(serviceAreas).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServiceAreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isServiceAreaSlug(slug)) {
    return publicMetadata({
      title: 'Atlanta Metro Service Area',
      description: 'After-hours HVAC and plumbing text answering for shops in the Atlanta metro.',
      path: `/areas/${slug}`,
    });
  }
  const area = serviceAreas[slug];
  return publicMetadata({
    title: `After-Hours HVAC and Plumbing Intake in ${area.name}`,
    description: area.description,
    path: `/areas/${slug}`,
  });
}

export default async function ServiceAreaPage({ params }: ServiceAreaPageProps) {
  const { slug } = await params;
  if (!isServiceAreaSlug(slug)) notFound();
  const area = serviceAreas[slug];

  return (
    <main className="interior-page area-page">
      <section className="section-shell area-page__inner">
        <div className="area-page__copy">
          <p className="eyebrow eyebrow--copper">Atlanta metro · {area.name}</p>
          <h1>After-hours HVAC and plumbing calls in {area.name}.</h1>
          <p className="area-page__description">{area.description}</p>
          <Button asChild className="brand-button">
            <Link href="/book-demo">Book a demo</Link>
          </Button>
        </div>
        <aside className="area-page__handoff">
          <p className="eyebrow">Owner review stays with you</p>
          <p>
            Inflow Desk gathers the request details and prepares a summary. The shop owner decides
            how and when to follow up.
          </p>
        </aside>
      </section>
    </main>
  );
}
