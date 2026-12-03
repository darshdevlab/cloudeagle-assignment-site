import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { PrdCompetitors, PrdContents, PrdProblem, PrdSummary } from "@/components/Prd";
import PrdGenerated from "@/components/PrdGenerated";
import PrdMore from "@/components/PrdMore";
import PrdSolution from "@/components/PrdSolution";
import { PRD_SECTIONS, PRD_SUBS, PRD_SUBTITLE, PRD_TITLE } from "@/lib/prd";
import { PRD_HREF } from "@/lib/site-flags";

export const metadata = { title: "PRD" };

const toc = [
  { id: "contents", title: "Contents (all sections)", depth: 2, num: "" },
  ...PRD_SECTIONS.filter((s) => s.ready).flatMap((s) => [
    { id: s.id, title: s.title.split(",")[0], depth: 2, num: String(s.n) },
    ...(PRD_SUBS[s.n] ?? []).map((x) => ({ id: x.id, title: x.title, depth: 3, num: x.n })),
  ]),
];

export default function PrdPage() {
  return (
    <PageFrame href={PRD_HREF} showPrevNext={false} toc={toc} showMobileToc
      header={<ViewHeader n="03" section="Product requirements" title={PRD_TITLE} subtitle={PRD_SUBTITLE} />}>
      <PrdContents />
      <PrdSummary />
      <PrdCompetitors />
      <PrdProblem />
      <PrdSolution />
      <PrdGenerated />
      <PrdMore />
      <ViewPager href={PRD_HREF} />
    </PageFrame>
  );
}
