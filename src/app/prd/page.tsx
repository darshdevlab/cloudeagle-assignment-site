import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { PrdCompetitors, PrdContents, PrdProblem, PrdSummary } from "@/components/Prd";
import { PRD_SECTIONS, PRD_SUBTITLE, PRD_TITLE } from "@/lib/prd";
import { PRD_HREF } from "@/lib/site-flags";

export const metadata = { title: "PRD" };

const toc = [
  { id: "contents", title: "Contents", depth: 2, num: "" },
  ...PRD_SECTIONS.filter((s) => s.ready).map((s) => ({ id: s.id, title: s.title.split(",")[0], depth: 2, num: String(s.n) })),
  { id: "current-state-journey", title: "Current-state user journey", depth: 3, num: "" },
];

export default function PrdPage() {
  return (
    <PageFrame href={PRD_HREF} showPrevNext={false} toc={toc} showMobileToc={false}
      header={<ViewHeader n="03" section="Product requirements" title={PRD_TITLE} subtitle={PRD_SUBTITLE} />}>
      <PrdContents />
      <PrdSummary />
      <PrdCompetitors />
      <PrdProblem />
      <ViewPager href={PRD_HREF} />
    </PageFrame>
  );
}
