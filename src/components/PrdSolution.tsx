import { ExternalLink } from "lucide-react";
import FlowFigure from "@/components/FlowFigure";
import { getFlowImage } from "@/lib/flow-images";
import { PRD_SECTIONS } from "@/lib/prd";
import {
  AGENTS_AT_A_GLANCE,
  BRAINSTORM_INTRO,
  BRAINSTORM_OPTIONS,
  BRAINSTORM_WHY,
  FIGJAM_BOARD_URL,
  OVERVIEW_ALT,
  OVERVIEW_INTRO,
  SOLUTION_DETAIL_FLOWS,
  SOLUTION_LEDE,
} from "@/lib/prd-solution";

export default function PrdSolution() {
  const sec = PRD_SECTIONS.find((s) => s.id === "solution-deep-dive")!;
  return (
    <section id={sec.id} aria-labelledby={`${sec.id}-h`} className="prd-section scroll-mt-24">
      <header className="prd-head">
        <p className="ca-kicker"><span className="num">Section {sec.n}</span></p>
        <h2 id={`${sec.id}-h`} className="display">{sec.title}</h2>
        <p className="prd-lede">{SOLUTION_LEDE}</p>
      </header>

      <div id="solution-brainstorming" className="prd-flow scroll-mt-24">
        <h3 className="prd-h3 prd-sub">
          <span className="num prd-sub-n">4.0</span>
          <span>Solution brainstorming</span>
        </h3>
        <p className="prd-flow-intro">{BRAINSTORM_INTRO}</p>
        <ul className="prd-options">
          {BRAINSTORM_OPTIONS.map((o) => (
            <li key={o.n} className={`prd-option${o.chosen ? " is-chosen" : ""}`}>
              <p className="prd-option-top">
                <span className="prd-option-n">Option {o.n}</span>
                {o.chosen ? <span className="prd-tag prd-tag-ready">Chosen</span> : null}
              </p>
              <h4 className="prd-option-title">{o.title}</h4>
              <p className="prd-option-what">{o.what}</p>
              <p className="prd-step-row">
                <span className="prd-step-k">Pros</span>
                <span>{o.pros}</span>
              </p>
              <p className="prd-step-row">
                <span className="prd-step-k">Cons</span>
                <span>{o.cons}</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="prd-flow-intro prd-brainstorm-why">{BRAINSTORM_WHY}</p>

        <p className="prd-flow-intro">{OVERVIEW_INTRO}</p>
        <FlowFigure
          file="4-0.png"
          alt={OVERVIEW_ALT}
          caption="4.0 Solution overview"
          image={getFlowImage("4-0.png")}
        />
        <p className="prd-flow-actions">
          <a href={FIGJAM_BOARD_URL} target="_blank" rel="noreferrer" className="prd-btn">
            Open in FigJam
            <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </p>
        <AgentsGlance />
      </div>

      {SOLUTION_DETAIL_FLOWS.map((flow) => (
        <div key={flow.id} id={flow.id} className="prd-flow scroll-mt-24">
          <h3 className="prd-h3 prd-sub">
            <span className="num prd-sub-n">{flow.n}</span>
            <span>{flow.title}</span>
          </h3>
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
    </section>
  );
}

export function AgentsGlance() {
  return (
    <div className="prd-agents" aria-labelledby="agents-at-a-glance-h">
      <h4 id="agents-at-a-glance-h" className="prd-agents-title">Agents at a glance</h4>
      <ul className="prd-agents-grid">
        {AGENTS_AT_A_GLANCE.map((a) => (
          <li key={a.name} className="prd-agent">
            <div className="prd-agent-fig">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/prd/agents/${a.slug}.webp`}
                width={512}
                height={512}
                alt={a.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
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
