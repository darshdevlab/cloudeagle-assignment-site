import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import FlowFigure from "@/components/FlowFigure";
import { AgentsGlance } from "@/components/PrdSolution";
import { getFlowImage } from "@/lib/flow-images";
import {
  AI_INTEGRATION,
  DELIVERABLES_INTRO,
  DELIVERABLES_SECTIONS,
  FIGJAM_BOARD_URL,
  FIGMA_OUTCOME,
  OVERVIEW_FLOW_ALT,
  PROTOTYPE,
  type DeliverableLink,
  type DeliverablePage,
} from "@/lib/deliverables";
import { DELIVERABLES_HREF } from "@/lib/site-flags";

function Links({ links }: { links?: DeliverableLink[] }) {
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

function PageBody({ page }: { page: DeliverablePage }) {
  if (page.empty) {
    return (
      <div className="prd-placeholder">
        <p>To be added</p>
      </div>
    );
  }
  return (
    <>
      {page.body ? <p className="prd-flow-intro">{page.body}</p> : null}
      {page.notes?.map((note) => (
        <p key={note.slice(0, 48)} className="prd-flow-intro">{note}</p>
      ))}
      {page.showOverview ? (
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
      {page.showAgents ? <AgentsGlance /> : null}
      <Links links={page.links} />
    </>
  );
}

/** Tiles for a section landing, same pattern as Competitor analysis SectionTiles / ProductTiles. */
export function DeliverableTiles({ pages, variant = "section" }: { pages: DeliverablePage[]; variant?: "section" | "sub" }) {
  return (
    <ul className={variant === "sub" ? "ca-tiles ca-tiles-products" : "ca-tiles"}>
      {pages.map((t) => (
        <li key={t.href}>
          <Link href={t.href} className="ca-tile">
            <span className="ca-tile-n num">{t.n}</span>
            <span className="ca-tile-title">{t.title}</span>
            <span className="ca-tile-line">{t.tileLine}</span>
            {t.empty ? <span className="prd-tag prd-tag-next">To be added</span> : null}
            <span className="ca-tile-go">Open <ArrowRight size={14} aria-hidden="true" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <p className="ca-note ca-foot">
      <Link className="ca-back" href={href}>{label}</Link>
    </p>
  );
}

/** /deliverables: short intro and the 4.1 to 4.3 index tiles. */
export function DeliverablesIndex() {
  return (
    <>
      <p className="prd-lede">{DELIVERABLES_INTRO}</p>
      <p className="overview-kicker ca-index-kicker">4. Index</p>
      <DeliverableTiles pages={DELIVERABLES_SECTIONS} />
    </>
  );
}

/** A 4.1 / 4.2 / 4.3 landing: existing intro, then tiles for its subsections. */
export function DeliverableSection({ page }: { page: DeliverablePage }) {
  return (
    <>
      <PageBody page={page} />
      {page.children?.length ? (
        <div className="prd-deliv-block">
          <DeliverableTiles pages={page.children} variant="sub" />
        </div>
      ) : null}
      <BackLink href={DELIVERABLES_HREF} label="All Deliverables" />
    </>
  );
}

/** A 4.1.1-style leaf page, with a back link to its parent, like "All competitors". */
export function DeliverableLeaf({ page, parent }: { page: DeliverablePage; parent: DeliverablePage }) {
  return (
    <>
      <PageBody page={page} />
      <BackLink href={parent.href} label={`All of ${parent.title}`} />
    </>
  );
}

export function FigmaOutcomeView() {
  return <DeliverableSection page={FIGMA_OUTCOME} />;
}
export function WorkflowsView() {
  return <DeliverableLeaf page={FIGMA_OUTCOME.children![0]} parent={FIGMA_OUTCOME} />;
}
export function TestDesignView() {
  return <DeliverableLeaf page={FIGMA_OUTCOME.children![1]} parent={FIGMA_OUTCOME} />;
}
export function LiveDesignView() {
  return <DeliverableLeaf page={FIGMA_OUTCOME.children![2]} parent={FIGMA_OUTCOME} />;
}
export function AiIntegrationView() {
  return <DeliverableSection page={AI_INTEGRATION} />;
}
export function AgentsAndModelsView() {
  return <DeliverableLeaf page={AI_INTEGRATION.children![0]} parent={AI_INTEGRATION} />;
}
export function HarnessingView() {
  return <DeliverableLeaf page={AI_INTEGRATION.children![1]} parent={AI_INTEGRATION} />;
}
export function PromptsView() {
  return <DeliverableLeaf page={AI_INTEGRATION.children![2]} parent={AI_INTEGRATION} />;
}
export function PrototypeView() {
  return <DeliverableSection page={PROTOTYPE} />;
}
export function TestHowToView() {
  return <DeliverableLeaf page={PROTOTYPE.children![0]} parent={PROTOTYPE} />;
}
export function LiveHowToView() {
  return <DeliverableLeaf page={PROTOTYPE.children![1]} parent={PROTOTYPE} />;
}
