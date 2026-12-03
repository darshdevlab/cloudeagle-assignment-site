import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import Deliverables from "@/components/Deliverables";
import { DELIVERABLES_PAGE_SUBTITLE, DELIVERABLES_PAGE_TITLE, DELIVERABLES_SECTIONS } from "@/lib/deliverables";
import { DELIVERABLES_HREF } from "@/lib/site-flags";

export const metadata = { title: "Deliverables" };

const toc = [
  { id: "index", title: "4. Index", depth: 2, num: "4" },
  ...DELIVERABLES_SECTIONS.flatMap((s) => [
    { id: s.id, title: s.title, depth: 2, num: s.n },
    ...(s.children ?? []).map((c) => ({ id: c.id, title: c.title, depth: 3, num: c.n })),
  ]),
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
