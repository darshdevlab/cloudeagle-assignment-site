import { ExternalLink } from "lucide-react";
import FlowFigure from "@/components/FlowFigure";
import { getFlowImage } from "@/lib/flow-images";
import {
  AGENTS_AT_A_GLANCE,
  DELIVERABLES_INTRO,
  FIGJAM_BOARD_URL,
  SOLUTION_DELIVERABLES,
  SOLUTION_FLOWS,
  SOLUTION_LEDE,
} from "@/lib/prd-solution";

export default function PrdSolution() {
  return (
    <div className="prd-sol-body">
      <p className="prd-lede">{SOLUTION_LEDE}</p>

      {SOLUTION_FLOWS.map((flow) => (
        <div key={flow.id} id={flow.id} className="prd-flow scroll-mt-24">
          <h2 className="prd-h3 prd-sub">
            <span className="num prd-sub-n">{flow.n}</span>
            <span>{flow.title}</span>
          </h2>
          <p className="prd-flow-intro">{flow.intro}</p>
          <FlowFigure
            file={flow.file}
            alt={flow.alt}
            caption={`${flow.n} ${flow.title}`}
            image={getFlowImage(flow.file)}
          />
          <p className="prd-flow-actions">
            <a href={FIGJAM_BOARD_URL} target="_blank" rel="noreferrer" className="prd-btn">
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
      ))}

      <SolutionDeliverables />
    </div>
  );
}

function AgentsGlance() {
  return (
    <div className="prd-agents" aria-labelledby="agents-at-a-glance-h">
      <h3 id="agents-at-a-glance-h" className="prd-agents-title">Agents at a glance</h3>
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

function SolutionDeliverables() {
  return (
    <section id="deliverables" aria-labelledby="deliverables-h" className="prd-deliv scroll-mt-24">
      <h2 id="deliverables-h" className="prd-h3 prd-sub">
        <span>Deliverables</span>
      </h2>
      <p className="prd-deliv-intro">{DELIVERABLES_INTRO}</p>
      <ul className="prd-deliv-grid">
        {SOLUTION_DELIVERABLES.map((d) => (
          <li key={d.n} className="prd-deliv-card">
            <p className="prd-deliv-k">Deliverable {d.n}</p>
            <h3>{d.title}</h3>
            {d.status ? <p><span className="prd-tag prd-tag-next">{d.status}</span></p> : null}
            <p>{d.body}</p>
            <p className="prd-deliv-links">
              {d.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="prd-btn"
                  {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {l.label}
                  {l.external ? <ExternalLink size={15} strokeWidth={2} aria-hidden="true" /> : null}
                </a>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
