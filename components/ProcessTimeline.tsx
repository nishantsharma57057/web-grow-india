import Reveal from "./Reveal";
import { processSteps } from "@/lib/site";

export default function ProcessTimeline() {
  return (
    <section className="ag-section ag-process">
      <div className="ag-shell">
        <Reveal>
          <span className="ag-eyebrow">How we work</span>
          <h2 className="ag-h2">Four steps, no surprises</h2>
          <p className="ag-lede">
            This is the whole process. Scope and price are agreed in writing
            before design starts, and you review the website before it goes live.
          </p>
        </Reveal>

        <div className="ag-steps-grid">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 80} className="ag-cell">
              <article className="ag-step">
                <span className="ag-step-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
