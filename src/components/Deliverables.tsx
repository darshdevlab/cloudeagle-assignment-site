import { ExternalLink } from "lucide-react";
import FlowFigure from "@/components/FlowFigure";
import { AgentsGlance } from "@/components/PrdSolution";
import { getFlowImage } from "@/lib/flow-images";
import {
  DELIVERABLES_INTRO,
  DELIVERABLES_SECTIONS,
  FIGJAM_BOARD_URL,
  OVERVIEW_FLOW_ALT,
  type DeliverableBlock,
} from "@/lib/deliverables";

function BlockLinks({ links }: { links?: DeliverableBlock["links"] }) {
  if (!links?.length) return null;
  return (
    <p className="prd-deliv-links">
      {links.map((l) => (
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
  );
}

function BlockBody({ block, heading }: { block: DeliverableBlock; heading: "h2" | "h3" }) {
  const Tag = heading;
  return (
    <section key={block.id} id={block.id} aria-labelledby={`${block.id}-h`} className="prd-deliv-block scroll-mt-24">
      <Tag id={`${block.id}-h`} className={heading === "h2" ? "prd-h3 prd-sub prd-sub-first" : "prd-h3 prd-sub"}>
        <span className="num prd-sub-n">{block.n}</span>
        <span>{block.title}</span>
      </Tag>
      {block.empty || !block.body ? (
        <div className="prd-placeholder">
          <p>To be added</p>
        </div>
      ) : (
        <>
          <p className="prd-flow-intro">{block.body}</p>
          {block.notes?.map((note) => (
            <p key={note.slice(0, 40)} className="prd-flow-intro">{note}</p>
          ))}
        </>
      )}
      {block.showOverview ? (
        <>
          <FlowFigure
            file="4-0.png"
            alt={OVERVIEW_FLOW_ALT}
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
      {block.showAgents ? <AgentsGlance /> : null}
      <BlockLinks links={block.links} />
      {block.children?.map((child) => (
        <BlockBody key={child.id} block={child} heading="h3" />
      ))}
    </section>
  );
}

export default function Deliverables() {
  const items = DELIVERABLES_SECTIONS.flatMap((s) => [s, ...(s.children ?? [])]);
  return (
    <div className="prd-sol-body">
      <p className="prd-lede">{DELIVERABLES_INTRO}</p>

      <nav id="index" aria-labelledby="index-h" className="prd-contents scroll-mt-24">
        <div className="prd-contents-top">
          <h2 id="index-h" className="overview-kicker">4. Index</h2>
          <p className="prd-contents-key">
            <span className="prd-tag prd-tag-ready">Written</span>
            filled subsections
            <span className="prd-tag prd-tag-next">To be added</span>
            empty for now
          </p>
        </div>
        <ol className="prd-contents-list">
          {items.map((s) => (
            <li key={s.id} className={s.empty ? "prd-c-next" : "prd-c-ready"}>
              <a href={`#${s.id}`} className="prd-c-row">
                <span className="num prd-c-n">{s.n}</span>
                <span className="prd-c-t">{s.title}</span>
                {s.empty ? (
                  <span className="prd-tag prd-tag-next">To be added</span>
                ) : (
                  <span className="prd-tag prd-tag-ready">Written</span>
                )}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {DELIVERABLES_SECTIONS.map((section) => (
        <BlockBody key={section.id} block={section} heading="h2" />
      ))}
    </div>
  );
}
