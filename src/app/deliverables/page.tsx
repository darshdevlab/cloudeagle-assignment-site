import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { DeliverablesIndex } from "@/components/Deliverables";
import { DELIVERABLES_PAGE_SUBTITLE, DELIVERABLES_PAGE_TITLE } from "@/lib/deliverables";
import { DELIVERABLES_HREF } from "@/lib/site-flags";

export const metadata = { title: "Deliverables" };

export default function DeliverablesPage() {
  return (
    <PageFrame href={DELIVERABLES_HREF} showPrevNext={false}
      header={<ViewHeader title={DELIVERABLES_PAGE_TITLE} subtitle={DELIVERABLES_PAGE_SUBTITLE} />}>
      <DeliverablesIndex />
      <ViewPager href={DELIVERABLES_HREF} />
    </PageFrame>
  );
}
