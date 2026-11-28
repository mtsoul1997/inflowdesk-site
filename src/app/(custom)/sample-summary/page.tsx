// @polsia:user-owned — fictional sample ticket summaries for the public demo.
import { publicMetadata } from '@/lib/public-metadata';

export const metadata = publicMetadata({
  title: 'Sample Call Summaries',
  description:
    'Five fictional HVAC and plumbing intake examples showing urgency, issue details, and suggested owner next steps.',
  path: '/sample-summary',
});

const tickets = [
  {
    id: 'no-heat',
    title: 'Urgent no-heat · 2:14 AM',
    urgency: 'Urgent',
    issue: 'Caller reports the home has no heat and the indoor temperature is dropping.',
    nextStep: 'Owner to review the urgent summary promptly and choose the callback approach.',
  },
  {
    id: 'burst-pipe',
    title: 'Burst pipe',
    urgency: 'Urgent',
    issue: 'Caller reports water spraying from a burst pipe beneath the kitchen sink.',
    nextStep: 'Owner to review promptly and follow the shop’s emergency process.',
  },
  {
    id: 'ac-tune-up',
    title: 'AC tune-up request',
    urgency: 'Routine',
    issue: 'Caller wants to arrange a seasonal air-conditioning tune-up.',
    nextStep: 'Owner to review the request and decide when to follow up.',
  },
  {
    id: 'water-heater-quote',
    title: 'Water heater quote',
    urgency: 'Routine',
    issue: 'Caller asks for a quote to replace a water heater.',
    nextStep: 'Owner to review the details and decide whether to arrange a quote.',
  },
  {
    id: 'spam-filtered',
    title: 'Spam call filtered',
    urgency: 'Filtered',
    issue: 'Recorded solicitation contains no HVAC or plumbing service request.',
    nextStep: 'No customer callback suggested; owner can review the filtered item if needed.',
  },
];

export default function SampleSummaryPage() {
  return (
    <main className="interior-page sample-summary-page">
      <section className="section-shell">
        <header className="page-intro page-intro--wide">
          <p className="eyebrow eyebrow--copper">Scripted examples only</p>
          <h1>What a call summary could include.</h1>
          <p>
            These examples are fictional. They do not represent real customers or include customer
            contact details.
          </p>
        </header>
        <div className="sample-summary-grid">
          {tickets.map((ticket) => (
            <article className="sample-ticket" key={ticket.id}>
              <div className="sample-ticket__topline">
                <span className="sample-ticket__sample">Sample — example data</span>
                <span
                  className={`sample-ticket__urgency sample-ticket__urgency--${ticket.urgency.toLowerCase()}`}
                >
                  Urgency: {ticket.urgency}
                </span>
              </div>
              <h2>{ticket.title}</h2>
              <dl>
                <div>
                  <dt>Issue</dt>
                  <dd>{ticket.issue}</dd>
                </div>
                <div>
                  <dt>Suggested next step</dt>
                  <dd>{ticket.nextStep}</dd>
                </div>
                {ticket.id === 'burst-pipe' ? (
                  <div>
                    <dt>Photo received</dt>
                    <dd>
                      <div className="sample-photo-placeholder">Customer photo (example)</div>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </article>
          ))}
        </div>
        <p className="sample-summary-disclaimer">
          Each ticket is sample — example data. The issue descriptions are fictional and contain no
          customer contact details.
        </p>
      </section>
    </main>
  );
}
