// @polsia:user-owned — three selectable, replayable scripts with sample service tickets.
'use client';

import { useState } from 'react';

type Message = {
  id: string;
  from: 'customer' | 'inflow';
  text: string;
};

type ScenarioId = 'no-heat' | 'tune-up' | 'burst-pipe';

type Scenario = {
  id: ScenarioId;
  tabLabel: string;
  headline: string;
  messages: Message[];
  ticket: {
    number: string;
    trade: string;
    urgency: 'Urgent' | 'Routine';
    area: string;
    details: string;
    nextStep: string;
  };
};

const scenarios: Record<ScenarioId, Scenario> = {
  'no-heat': {
    id: 'no-heat',
    tabLabel: 'No heat · urgent',
    headline: 'A heating system has stopped working.',
    messages: [
      {
        id: 'no-heat-customer-1',
        from: 'customer',
        text: 'Our furnace stopped heating. Can someone help?',
      },
      {
        id: 'no-heat-inflow-1',
        from: 'inflow',
        text: 'Is the system completely without heat, and is there an immediate safety concern?',
      },
      {
        id: 'no-heat-customer-2',
        from: 'customer',
        text: 'No heat at all. No immediate safety concern.',
      },
      {
        id: 'no-heat-inflow-2',
        from: 'inflow',
        text: 'What part of town are you in, and when is a good time for the owner to follow up?',
      },
      { id: 'no-heat-customer-3', from: 'customer', text: 'East Point. Any time before 10 AM.' },
    ],
    ticket: {
      number: 'SAMPLE-021',
      trade: 'HVAC',
      urgency: 'Urgent',
      area: 'East Point, GA',
      details: 'Furnace is completely without heat; no immediate safety concern reported.',
      nextStep: 'Owner reviews the request and decides how to follow up.',
    },
  },
  'tune-up': {
    id: 'tune-up',
    tabLabel: 'AC tune-up · routine',
    headline: 'A customer is planning routine AC maintenance.',
    messages: [
      { id: 'tune-up-customer-1', from: 'customer', text: 'I’d like an AC tune-up.' },
      {
        id: 'tune-up-inflow-1',
        from: 'inflow',
        text: 'Is the system running normally, or have you noticed a problem?',
      },
      {
        id: 'tune-up-customer-2',
        from: 'customer',
        text: 'It is running normally. I’m looking for routine maintenance.',
      },
      {
        id: 'tune-up-inflow-2',
        from: 'inflow',
        text: 'What area are you in, and what day or time usually works for you?',
      },
      {
        id: 'tune-up-customer-3',
        from: 'customer',
        text: 'College Park. A weekday afternoon is best.',
      },
    ],
    ticket: {
      number: 'SAMPLE-044',
      trade: 'HVAC',
      urgency: 'Routine',
      area: 'College Park, GA',
      details: 'AC is running normally; customer prefers a weekday afternoon.',
      nextStep: 'Owner reviews the request and confirms any available next step.',
    },
  },
  'burst-pipe': {
    id: 'burst-pipe',
    tabLabel: 'Burst pipe · urgent',
    headline: 'An after-hours plumbing request needs owner review.',
    messages: [
      {
        id: 'burst-pipe-customer-1',
        from: 'customer',
        text: 'A pipe burst under our kitchen sink after hours.',
      },
      {
        id: 'burst-pipe-inflow-1',
        from: 'inflow',
        text: 'Is water still running, or were you able to shut it off?',
      },
      {
        id: 'burst-pipe-customer-2',
        from: 'customer',
        text: 'The fixture shutoff stopped the water.',
      },
      {
        id: 'burst-pipe-inflow-2',
        from: 'inflow',
        text: 'What part of town are you in so the owner has the area for review?',
      },
      { id: 'burst-pipe-customer-3', from: 'customer', text: 'Hapeville.' },
    ],
    ticket: {
      number: 'SAMPLE-058',
      trade: 'Plumbing',
      urgency: 'Urgent',
      area: 'Hapeville, GA',
      details:
        'After-hours pipe burst under the kitchen sink; customer reports the fixture shutoff stopped the water.',
      nextStep: 'Owner reviews the urgent request and decides how to follow up.',
    },
  },
};

const scenarioList = Object.values(scenarios);

export function IntakeDemo() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('no-heat');
  const [visibleCount, setVisibleCount] = useState(scenarios['no-heat'].messages.length);
  const scenario = scenarios[scenarioId];
  const complete = visibleCount >= scenario.messages.length;

  function selectScenario(next: ScenarioId) {
    setScenarioId(next);
    setVisibleCount(scenarios[next].messages.length);
  }

  function advance() {
    setVisibleCount((count) => Math.min(count + 1, scenario.messages.length));
  }

  function replay() {
    setVisibleCount(1);
  }

  return (
    <section className="demo-stage" aria-label="Interactive simulated intake examples">
      <div className="demo-stage__controls">
        <div>
          <span className="eyebrow eyebrow--copper">Choose an example</span>
          <p className="demo-stage__scenario-title">{scenario.headline}</p>
        </div>
        <fieldset className="scenario-tabs" aria-label="Intake scenarios">
          {scenarioList.map((item) => (
            <button
              aria-pressed={item.id === scenarioId}
              className={item.id === scenarioId ? 'scenario-tab is-active' : 'scenario-tab'}
              key={item.id}
              onClick={() => selectScenario(item.id)}
              type="button"
            >
              {item.tabLabel}
            </button>
          ))}
        </fieldset>
      </div>
      <div className="demo-stage__body">
        <section className="chat-window" aria-label={`${scenario.tabLabel} scripted conversation`}>
          <div className="chat-window__bar">
            <span className="chat-window__dot" aria-hidden="true" />
            <span>Example intake conversation</span>
            <span className="chat-window__mode">SIMULATED</span>
          </div>
          <div className="chat-window__messages" aria-live="polite">
            {scenario.messages.slice(0, visibleCount).map((message) => (
              <div className={`chat-message chat-message--${message.from}`} key={message.id}>
                <span className="chat-message__sender">
                  {message.from === 'customer' ? 'Customer · sample' : 'Inflow Desk · sample'}
                </span>
                <p>{message.text}</p>
              </div>
            ))}
          </div>
          <div className="chat-window__bottom">
            <p>No real calls, texts, or outreach are made.</p>
            <button className="text-button" onClick={complete ? replay : advance} type="button">
              {complete ? 'Replay this example' : 'Continue the example'}
            </button>
          </div>
        </section>
        {complete ? (
          <aside
            aria-label={`${scenario.tabLabel} sample job ticket`}
            className={`job-ticket job-ticket--${scenario.ticket.urgency.toLowerCase()}`}
          >
            <div className="job-ticket__top">
              <span className="job-ticket__number">Ticket {scenario.ticket.number}</span>
              <span className="job-ticket__sample">EXAMPLE ONLY</span>
            </div>
            <h2>Owner job card</h2>
            <dl>
              <div>
                <dt>Trade</dt>
                <dd>{scenario.ticket.trade}</dd>
              </div>
              <div>
                <dt>Urgency</dt>
                <dd>{scenario.ticket.urgency}</dd>
              </div>
              <div>
                <dt>Address area</dt>
                <dd>{scenario.ticket.area}</dd>
              </div>
              <div>
                <dt>Details</dt>
                <dd>{scenario.ticket.details}</dd>
              </div>
              <div>
                <dt>Next step</dt>
                <dd>{scenario.ticket.nextStep}</dd>
              </div>
            </dl>
            <p className="job-ticket__disclaimer">
              Sample summary only. No appointment or response is confirmed.
            </p>
          </aside>
        ) : (
          <aside aria-label="Sample job ticket preview" className="job-ticket job-ticket--pending">
            <span className="eyebrow">Owner view · example</span>
            <h2>Job card</h2>
            <p>Continue the scripted example to see its sample ticket.</p>
          </aside>
        )}
      </div>
      <p className="demo-stage__disclaimer">
        All conversations and tickets are scripted examples. They do not create real leads or
        contact anyone.
      </p>
    </section>
  );
}
