import { ExternalLink } from "lucide-react";
import FlowFigure from "@/components/FlowFigure";
import { AgentsGlance } from "@/components/PrdSolution";
import { getFlowImage } from "@/lib/flow-images";
import {
  DELIVERABLES_FINAL_LINKS,
  DELIVERABLES_FINAL_NOTE,
  DELIVERABLES_INTRO,
  FIGJAM_BOARD_URL,
  OVERVIEW_ALT,
  SOLUTION_DELIVERABLES,
} from "@/lib/prd-solution";

export default function Deliverables() {
  return (
    <div className="prd-sol-body">
      <p className="prd-lede">{DELIVERABLES_INTRO}</p>
      {SOLUTION_DELIVERABLES.map((d) => (
        <section key={d.id} id={d.id} aria-labelledby={`${d.id}-h`} className="prd-deliv-block scroll-mt-24">
          <h2 id={`${d.id}-h`} className="prd-h3 prd-sub">
            <span className="num prd-sub-n">{d.n}</span>
            <span>{d.title}</span>
          </h2>
          {d.status ? <p className="prd-deliv-status"><span className="prd-tag prd-tag-next">{d.status}</span></p> : null}
          <p className="prd-flow-intro">{d.body}</p>
          {d.showOverview ? (
            <>
              <FlowFigure
                file="4-0.png"
                alt={OVERVIEW_ALT}
                caption="Solution overview"
                image={getFlowImage("4-0.png")}
              />
              <p className="prd-flow-actions">
                <a href={FIGJAM_BOARD_URL} target="_blank" rel="noreferrer" className="prd-btn">
                  Open the workflow board in FigJam
                  <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </p>
            </>
          ) : null}
          {d.showRoster ? <AgentsGlance /> : null}
          <p className="prd-deliv-links">
            {d.links.map((l) => (
              <a
                key={l.href + l.label}
                href={l.href}
                className="prd-btn"
                {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {l.label}
                {l.external ? <ExternalLink size={15} strokeWidth={2} aria-hidden="true" /> : null}
              </a>
            ))}
          </p>
        </section>
      ))}

      <section id="final-links" aria-labelledby="final-links-h" className="prd-final scroll-mt-24">
        <h2 id="final-links-h" className="prd-final-title">Open the deliverables</h2>
        <p className="prd-final-note">{DELIVERABLES_FINAL_NOTE}</p>
        <p className="prd-final-actions">
          {DELIVERABLES_FINAL_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="prd-final-btn"
              target="_blank"
              rel="noreferrer"
            >
              {l.label}
              <ExternalLink size={18} strokeWidth={2} aria-hidden="true" />
            </a>
          ))}
        </p>
      </section>
    </div>
  );
}
