import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { LiveHowToView } from "@/components/Deliverables";
import { PROTOTYPE } from "@/lib/deliverables";
import { DELIV_LIVE_USE_HREF } from "@/lib/site-flags";

export const metadata = { title: 'Live: how to use' };

const page = PROTOTYPE.children![1].subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_LIVE_USE_HREF} showPrevNext={false}
      header={<ViewHeader n="4.3.2" section="Prototype" title='Live: how to use' subtitle={page} />}>
      <LiveHowToView />
      <ViewPager href={DELIV_LIVE_USE_HREF} />
    </PageFrame>
  );
}
