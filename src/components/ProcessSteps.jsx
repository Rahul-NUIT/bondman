import { processSteps } from '../config/site';

/** Three-step Assessment → Execution → Tracking process. Horizontal on desktop, stacked on mobile. */
export default function ProcessSteps({ detailed = false }) {
  return (
    <ol className="process">
      {processSteps.map((step) => {
        return (
          <li key={step.number} className="process__step">
            <div className="process__marker">
              <span className="process__number">{step.number}</span>
              <span className="process__line" aria-hidden="true" />
            </div>
            <div className="process__body">
              <h3 className="process__title">{step.title}</h3>
              <p className="process__text">{step.description}</p>
              {detailed && <p className="process__detail">{step.detail}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
