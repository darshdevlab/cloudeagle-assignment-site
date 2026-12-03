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
  PROTOTYPE_FIGMA_EMBED_URL,
  PROTOTYPE_VIDEO_EMBED_URL,
  type DeliverableLink,
  type DeliverablePage,
} from "@/lib/deliverables";
import { AgentsIndexView, SafeguardsIndexView, WorkflowsIndexView } from "@/components/Harness";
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

function MediaSlot({ id, title, note, url, frameTitle, ratio }: { id: string; title: string; note: string; url: string; frameTitle: string; ratio: string }) {
  return (
    <section id={id} className="hn-slot" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="hn-h">{title}</h2>
      {url ? (
        <div className="hn-slot-frame" style={{ aspectRatio: ratio }}>
          <iframe src={url} title={frameTitle} loading="lazy" allowFullScreen />
        </div>
      ) : (
        <div className="hn-slot-empty" style={{ aspectRatio: ratio }} role="note">
          <p>{note}</p>
        </div>
      )}
    </section>
  );
}

function PageBody({ page }: { page: DeliverablePage }) {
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
      {page.steps?.length ? (
        <ol className="hn-steps hn-steps-who">
          {page.steps.map((st) => (
            <li key={st.does}><strong>{st.who}.</strong> {st.does}</li>
          ))}
        </ol>
      ) : null}
      {page.screens?.length ? (
        <ul className="hn-screens" aria-label="Screens from the Nest app">
          {page.screens.map((sc) => (
            <li key={sc.file}>
              <a href={`/nest-screens/${sc.file}.webp`} target="_blank" rel="noreferrer" className="hn-screen">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/nest-screens/${sc.file}.webp`} width={1440} height={900} loading="lazy" decoding="async" alt={`Nest screen: ${sc.caption}`} />
                <span>{sc.caption}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      {page.showAgents ? <AgentsGlance /> : null}
      {page.mediaSlots ? (
        <>
          <MediaSlot
            id="video"
            title="End-to-end walkthrough video"
            note="A recorded walkthrough of Nest from sign-in to a merged pull request, in Test and in Live mode, will be embedded here."
            url={PROTOTYPE_VIDEO_EMBED_URL}
            frameTitle="Nest end-to-end walkthrough"
            ratio="16 / 9"
          />
          <MediaSlot
            id="figma-screens"
            title="Figma screens"
            note="The Figma screens for these journeys will be embedded here, next to the screenshots of the running app."
            url={PROTOTYPE_FIGMA_EMBED_URL}
            frameTitle="Nest Figma screens"
            ratio="16 / 10"
          />
        </>
      ) : null}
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
  return <AgentsIndexView />;
}
export function HarnessingView() {
  return <SafeguardsIndexView />;
}
export function PromptsView() {
  return <WorkflowsIndexView />;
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
