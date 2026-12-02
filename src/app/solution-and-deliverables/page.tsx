import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import PrdSolution from "@/components/PrdSolution";
import { SOLUTION_FLOWS, SOLUTION_PAGE_SUBTITLE, SOLUTION_PAGE_TITLE } from "@/lib/prd-solution";
import { SOLUTION_HREF } from "@/lib/site-flags";

export const metadata = { title: "Solution and Deliverables" };

const toc = [
  ...SOLUTION_FLOWS.map((f) => ({ id: f.id, title: f.title, depth: 2, num: f.n })),
  { id: "deliverables", title: "Deliverables", depth: 2, num: "" },
];

export default function SolutionPage() {
  return (
    <PageFrame href={SOLUTION_HREF} showPrevNext={false} toc={toc} showMobileToc
      header={<ViewHeader n="04" section="Solution and Deliverables" title={SOLUTION_PAGE_TITLE} subtitle={SOLUTION_PAGE_SUBTITLE} />}>
      <PrdSolution />
      <ViewPager href={SOLUTION_HREF} />
    </PageFrame>
  );
}
