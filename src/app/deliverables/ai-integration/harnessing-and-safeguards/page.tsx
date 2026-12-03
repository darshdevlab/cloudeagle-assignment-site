import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { HarnessingView } from "@/components/Deliverables";
import { AI_INTEGRATION } from "@/lib/deliverables";
import { DELIV_SAFEGUARDS_HREF } from "@/lib/site-flags";

export const metadata = { title: 'Harnessing and safeguards' };

const page = AI_INTEGRATION.children![1].subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_SAFEGUARDS_HREF} showPrevNext={false}
      header={<ViewHeader n="4.2.2" section="AI Integration" title='Harnessing and safeguards' subtitle={page} />}>
      <HarnessingView />
      <ViewPager href={DELIV_SAFEGUARDS_HREF} />
    </PageFrame>
  );
}
