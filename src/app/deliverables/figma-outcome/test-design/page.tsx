import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { TestDesignView } from "@/components/Deliverables";
import { FIGMA_OUTCOME } from "@/lib/deliverables";
import { DELIV_TEST_DESIGN_HREF } from "@/lib/site-flags";

export const metadata = { title: 'Test design and user journey' };

const page = FIGMA_OUTCOME.children![1].subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_TEST_DESIGN_HREF} showPrevNext={false}
      header={<ViewHeader n="4.1.2" section="Figma Outcome" title='Test design and user journey' subtitle={page} />}>
      <TestDesignView />
      <ViewPager href={DELIV_TEST_DESIGN_HREF} />
    </PageFrame>
  );
}
