import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import Deliverables from "@/components/Deliverables";
import { DELIVERABLES_PAGE_SUBTITLE, DELIVERABLES_PAGE_TITLE, SOLUTION_DELIVERABLES } from "@/lib/prd-solution";
import { DELIVERABLES_HREF } from "@/lib/site-flags";

export const metadata = { title: "Deliverables" };

const toc = [
  ...SOLUTION_DELIVERABLES.map((d) => ({ id: d.id, title: d.title, depth: 2, num: d.n })),
  { id: "final-links", title: "Open the deliverables", depth: 2, num: "" },
];

export default function DeliverablesPage() {
  return (
    <PageFrame href={DELIVERABLES_HREF} showPrevNext={false} toc={toc} showMobileToc
      header={<ViewHeader n="04" section="Deliverables" title={DELIVERABLES_PAGE_TITLE} subtitle={DELIVERABLES_PAGE_SUBTITLE} />}>
      <Deliverables />
      <ViewPager href={DELIVERABLES_HREF} />
    </PageFrame>
  );
}
