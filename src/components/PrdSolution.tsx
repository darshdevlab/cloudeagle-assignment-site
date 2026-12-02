import { ExternalLink } from "lucide-react";
import FlowFigure from "@/components/FlowFigure";
import { getFlowImage } from "@/lib/flow-images";
import { PRD_SECTIONS, sub } from "@/lib/prd";
import {
  AGENTS_AT_A_GLANCE,
  FIGJAM_BOARD_URL,
  SOLUTION_FLOWS,
  SOLUTION_LEDE,
} from "@/lib/prd-solution";

export default function PrdSolution() {
  const sec = PRD_SECTIONS.find((s) => s.id === "solution-workflow")!;
  return (
    <section id={sec.id} aria-labelledby={`${sec.id}-h`} className="prd-section scroll-mt-24">
      <header className="prd-head">
        <p className="ca-kicker"><span className="num">Section {sec.n}</span></p>
        <h2 id={`${sec.id}-h`} className="display">{sec.title}</h2>
        <p className="prd-lede">{SOLUTION_LEDE}</p>
      </header>

      {SOLUTION_FLOWS.map((flow) => {
        const x = sub(4, flow.n);
        return (
          <div key={flow.id} id={x.id} className="prd-flow scroll-mt-24">
            <h3 className="prd-h3 prd-sub">
              <span className="num prd-sub-n">{x.n}</span>
              <span>{x.title}</span>
            </h3>
            <p className="prd-flow-intro">{flow.intro}</p>
            <FlowFigure
              file={flow.file}
              alt={flow.alt}
              caption={`${flow.n} ${flow.title}`}
              image={getFlowImage(flow.file)}
            />
            <p className="prd-flow-actions">
              <a
                href={FIGJAM_BOARD_URL}
                target="_blank"
                rel="noreferrer"
                className="prd-btn"
              >
                Open in FigJam
                <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </p>
            {flow.showAgents ? <AgentsGlance /> : null}
            <ol className="prd-steps">
              {flow.steps.map((step) => (
                <li key={step.n} className="prd-step">
                  <span className="prd-step-n" aria-hidden="true">{step.n}</span>
                  <div className="prd-step-body">
                    <p className="prd-step-row">
                      <span className="prd-step-k">Who</span>
                      <span>{step.who}</span>
                    </p>
                    <p className="prd-step-row">
                      <span className="prd-step-k">What it does</span>
                      <span>{step.does}</span>
                    </p>
                    <p className="prd-step-row">
                      <span className="prd-step-k">On failure</span>
                      <span>{step.fail}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        );
      })}
    </section>
  );
}

function AgentsGlance() {
  return (
    <div className="prd-agents" aria-labelledby="agents-at-a-glance-h">
      <h4 id="agents-at-a-glance-h" className="prd-agents-title">Agents at a glance</h4>
      <ul className="prd-agents-grid">
        {AGENTS_AT_A_GLANCE.map((a) => (
          <li key={a.name} className="prd-agent">
            <p className="prd-agent-name">{a.name}</p>
            <p className="prd-agent-family">
              <span className="prd-agent-fam">{a.family}</span>
              <span className="prd-agent-model">{a.model}</span>
            </p>
            <p className="prd-agent-row">
              <span className="prd-step-k">Can</span>
              <span>{a.can}</span>
            </p>
            <p className="prd-agent-row">
              <span className="prd-step-k">Cannot</span>
              <span>{a.cannot}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
