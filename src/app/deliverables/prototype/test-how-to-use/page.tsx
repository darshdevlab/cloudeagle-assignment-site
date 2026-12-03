import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { TestHowToView } from "@/components/Deliverables";
import { PROTOTYPE } from "@/lib/deliverables";
import { DELIV_TEST_USE_HREF } from "@/lib/site-flags";

export const metadata = { title: 'Test: how to use' };

const page = PROTOTYPE.children![0].subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_TEST_USE_HREF} showPrevNext={false}
      header={<ViewHeader n="4.3.1" section="Prototype" title='Test: how to use' subtitle={page} />}>
      <TestHowToView />
      <ViewPager href={DELIV_TEST_USE_HREF} />
    </PageFrame>
  );
}
