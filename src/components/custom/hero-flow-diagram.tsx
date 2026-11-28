// @polsia:user-owned — schematic customer-message routing illustration.
import { InflowMark } from '@/components/custom/inflow-mark';

export function HeroFlowDiagram() {
  return (
    <figure className="hero-schematic" aria-labelledby="hero-schematic-caption">
      <figcaption className="hero-schematic__topline" id="hero-schematic-caption">
        <span>Sample intake routing</span>
        <span className="hero-schematic__only">SIMULATED EXAMPLE</span>
      </figcaption>
      <div className="hero-schematic__canvas">
        <svg
          aria-hidden="true"
          className="hero-schematic__pipes hero-schematic__pipes--desktop"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1000 440"
        >
          <path className="pipe-run pipe-run--copper" d="M270 220H555" />
          <path className="pipe-run pipe-run--urgent" d="M555 220V108H600" />
          <path className="pipe-run pipe-run--routine" d="M555 220V332H600" />
          <path className="pipe-pulse pipe-pulse--copper" d="M270 220H555" />
          <path className="pipe-pulse pipe-pulse--urgent" d="M555 220V108H600" />
          <path className="pipe-pulse pipe-pulse--routine" d="M555 220V332H600" />
          <circle className="pipe-joint" cx="555" cy="220" r="12" />
        </svg>
        <svg
          aria-hidden="true"
          className="hero-schematic__pipes hero-schematic__pipes--mobile"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1000 700"
        >
          <path className="pipe-run pipe-run--copper" d="M500 65V255" />
          <path className="pipe-run pipe-run--urgent" d="M500 255H925V343H900" />
          <path className="pipe-run pipe-run--routine" d="M500 255H75V500H100" />
          <path className="pipe-pulse pipe-pulse--copper" d="M500 65V255" />
          <path className="pipe-pulse pipe-pulse--urgent" d="M500 255H925V343H900" />
          <path className="pipe-pulse pipe-pulse--routine" d="M500 255H75V500H100" />
          <circle className="pipe-joint" cx="500" cy="255" r="12" />
        </svg>
        <div className="hero-schematic__incoming">
          <span className="schematic-label">INCOMING MESSAGE</span>
          <p>“My furnace stopped heating. Can someone help?”</p>
        </div>
        <div className="hero-schematic__fitting">
          <InflowMark className="brand-mark" />
          <strong>inflow desk</strong>
          <span>AI intake fitting</span>
        </div>
        <article className="flow-ticket flow-ticket--urgent">
          <span className="flow-ticket__type">URGENT · HEAT</span>
          <strong>Urgent: no heat, 2:14 AM</strong>
          <span>Example ticket · owner review</span>
        </article>
        <article className="flow-ticket flow-ticket--routine">
          <span className="flow-ticket__type">ROUTINE · COOLING</span>
          <strong>Routine: AC tune-up, next week.</strong>
          <span>Example ticket · owner review</span>
        </article>
      </div>
      <p className="hero-schematic__caption">
        The owner gets the summary and decides how to follow up.
      </p>
    </figure>
  );
}
