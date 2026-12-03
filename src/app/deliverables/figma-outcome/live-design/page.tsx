import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { LiveDesignView } from "@/components/Deliverables";
import { FIGMA_OUTCOME } from "@/lib/deliverables";
import { DELIV_LIVE_DESIGN_HREF } from "@/lib/site-flags";

export const metadata = { title: 'Live design and user journey' };

const page = FIGMA_OUTCOME.children![2].subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_LIVE_DESIGN_HREF} showPrevNext={false}
      header={<ViewHeader n="4.1.3" section="Figma Outcome" title='Live design and user journey' subtitle={page} />}>
      <LiveDesignView />
      <ViewPager href={DELIV_LIVE_DESIGN_HREF} />
    </PageFrame>
  );
}
