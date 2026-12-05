// @polsia:user-owned — the Inflow Desk public home page.
import { ClipboardList, MessageSquareText, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import { HeroFlowDiagram } from '@/components/custom/hero-flow-diagram';
import { HomeJsonLd } from '@/components/custom/home-jsonld';
import { MotionKitProvider } from '@/components/custom/motion-kit/motion-kit-provider';
import { Reveal } from '@/components/custom/motion-kit/reveal';
import { PublicFooter, PublicHeader } from '@/components/custom/public-site';
import { RoiCalculator } from '@/components/custom/roi-calculator';
import { Button } from '@/components/ui/button';
import { publicMetadata } from '@/lib/public-metadata';

// Hidden until Inflow Desk handles missed calls (missed-call text-back). The
// calculator estimates revenue lost to missed calls, which texts alone don't recover.
const SHOW_MISSED_CALL_CALCULATOR = false;

export const metadata = publicMetadata({
  title: '24/7 Text Answering for HVAC and Plumbing Shops',
  description:
    '24/7 AI text answering for HVAC and plumbing shops in the Atlanta metro. Inflow Desk answers customer texts 24/7, asks follow-up questions, sorts urgent and routine work, and sends owners a clear summary.',
  path: '/',
});

const steps = [
  {
    number: '01',
    title: 'Inquiry in',
    copy: 'A customer reaches out, even after hours.',
    icon: MessageSquareText,
  },
  {
    number: '02',
    title: 'Details gathered',
    copy: 'AI asks follow-up questions and separates urgent requests from routine work.',
    icon: SlidersHorizontal,
  },
  {
    number: '03',
    title: 'Owner gets the job card',
    copy: 'You get a concise summary and decide how to follow up.',
    icon: ClipboardList,
  },
];

export default function HomePage() {
  return (
    <MotionKitProvider>
      <HomeJsonLd />
      <PublicHeader />
      <main>
        <section aria-labelledby="home-title" className="home-hero">
          <div className="home-hero__inner">
            <div className="home-hero__copy">
              <Reveal trigger="load" variant="fade-up" duration={0.55}>
                <p className="eyebrow eyebrow--copper">Atlanta metro · HVAC + plumbing</p>
                <h1 id="home-title">
                  Every no-heat call and burst-pipe text gets answered — even at 2 AM.
                </h1>
                <p className="home-hero__description">
                  24/7 AI customer intake for owner-operated shops. Inflow Desk answers inquiries,
                  asks follow-up questions, sorts urgent requests from routine work, and sends the
                  owner a concise job summary.
                </p>
                <div className="home-hero__actions">
                  <Button asChild className="brand-button">
                    <Link href="/book-demo">Book a demo</Link>
                  </Button>
                  <Link className="text-link" href="/demo">
                    Run the simulated demo
                  </Link>
                </div>
                <p className="home-hero__note">
                  Built for independent HVAC and plumbing shops in Atlanta and nearby communities.
                </p>
              </Reveal>
            </div>
            <Reveal className="home-hero__visual" trigger="load" variant="fade" duration={0.65}>
              <HeroFlowDiagram />
            </Reveal>
          </div>
          <div className="home-hero__footline">
            <span>24/7 AI CUSTOMER INTAKE</span>
            <span>OWNER-OPERATED SHOPS</span>
            <span>ATLANTA, GEORGIA</span>
          </div>
        </section>

        <section aria-labelledby="process-title" className="process-section" id="how-it-works">
          <div className="section-shell">
            <Reveal>
              <div className="section-heading section-heading--light">
                <p className="eyebrow eyebrow--copper">Three fittings, one clear handoff</p>
                <h2 id="process-title">From the first inquiry to the owner’s next step.</h2>
              </div>
            </Reveal>
            <ol className="process-list">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <li className="process-fitting" key={step.number}>
                    <span className="process-fitting__number">{step.number}</span>
                    <span aria-hidden="true" className="process-fitting__icon">
                      <Icon size={23} strokeWidth={1.7} />
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section aria-labelledby="offer-title" className="offer-section">
          <div className="section-shell offer-section__inner">
            <div className="offer-section__heading">
              <p className="eyebrow eyebrow--copper">What Inflow Desk does</p>
              <h2 id="offer-title">A clear first response for a busy shop.</h2>
            </div>
            <div className="offer-section__copy">
              <p>
                Inflow Desk provides 24/7 AI customer intake for owner-operated HVAC and plumbing
                shops in the Atlanta metro. It answers inquiries and asks follow-up questions so the
                owner gets the details in one concise job summary.
              </p>
              <ul className="offer-list">
                <li>Urgent requests are separated from routine work.</li>
                <li>The owner decides how to follow up on every request.</li>
                <li>The owner reviews the summary and decides how to follow up.</li>
              </ul>
              <Link className="text-link" href="/demo">
                See the three simulated examples
              </Link>
            </div>
          </div>
          <fieldset
            className="section-shell trade-rail"
            aria-label="Heating, cooling, and plumbing intake"
          >
            <span>HEATING</span>
            <i aria-hidden="true" />
            <span>COOLING</span>
            <i aria-hidden="true" />
            <span>PLUMBING</span>
            <i aria-hidden="true" />
            <span>OWNER REVIEW</span>
          </fieldset>
        </section>

        {SHOW_MISSED_CALL_CALCULATOR && (
          <div className="section-shell">
            <RoiCalculator />
          </div>
        )}

        <section aria-labelledby="examples-title" className="examples-section">
          <div className="section-shell examples-section__inner">
            <div>
              <p className="eyebrow eyebrow--copper">Scripted examples only</p>
              <h2 id="examples-title">Walk through an urgent call or routine request.</h2>
              <p>
                Try a no-heat emergency, an AC tune-up, or an after-hours burst pipe. Each one ends
                in an example job card; nothing here calls, texts, or contacts anyone.
              </p>
            </div>
            <div className="examples-section__actions">
              <Button asChild className="brand-button">
                <Link href="/demo">Open the simulated demo</Link>
              </Button>
              <Link className="text-link" href="/sample-summary">
                View five sample summaries
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="local-title" className="local-section">
          <div className="section-shell local-section__inner">
            <div>
              <p className="eyebrow eyebrow--copper">Around Atlanta</p>
              <h2 id="local-title">Made for the local shop, not a national call center.</h2>
            </div>
            <div className="local-section__copy">
              <p>
                Inflow Desk is for owner-operated HVAC and plumbing shops in the Atlanta metro,
                including:
              </p>
              <ul className="community-list">
                <li>
                  <Link href="/areas/east-point">East Point</Link>
                </li>
                <li>
                  <Link href="/areas/college-park">College Park</Link>
                </li>
                <li>
                  <Link href="/areas/hapeville">Hapeville</Link>
                </li>
                <li>
                  <Link href="/areas/atlanta">Atlanta</Link>
                </li>
              </ul>
              <Link className="text-link" href="/careers">
                Trade-school graduates and independent sales representatives
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="closing-title" className="closing-section">
          <div className="section-shell closing-section__inner">
            <div>
              <p className="eyebrow eyebrow--copper">Talk through your shop’s intake</p>
              <h2 id="closing-title">See whether Inflow Desk fits the way your shop works.</h2>
            </div>
            <Button asChild className="brand-button">
              <Link href="/book-demo">Book a demo</Link>
            </Button>
          </div>
        </section>
      </main>
      <PublicFooter />
    </MotionKitProvider>
  );
}
