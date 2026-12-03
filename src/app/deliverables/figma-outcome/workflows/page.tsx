import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { WorkflowsView } from "@/components/Deliverables";
import { FIGMA_OUTCOME } from "@/lib/deliverables";
import { DELIV_WORKFLOWS_HREF } from "@/lib/site-flags";

export const metadata = { title: 'Workflows' };

const page = FIGMA_OUTCOME.children![0].subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_WORKFLOWS_HREF} showPrevNext={false}
      header={<ViewHeader n="4.1.1" section="Figma Outcome" title='Workflows' subtitle={page} />}>
      <WorkflowsView />
      <ViewPager href={DELIV_WORKFLOWS_HREF} />
    </PageFrame>
  );
}
