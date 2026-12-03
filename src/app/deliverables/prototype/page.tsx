import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { PrototypeView } from "@/components/Deliverables";
import { PROTOTYPE } from "@/lib/deliverables";
import { DELIV_PROTOTYPE_HREF } from "@/lib/site-flags";

export const metadata = { title: 'Prototype' };

const page = PROTOTYPE.subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_PROTOTYPE_HREF} showPrevNext={false}
      header={<ViewHeader n="4.3" section="Deliverables" title='Prototype' subtitle={page} />}>
      <PrototypeView />
      <ViewPager href={DELIV_PROTOTYPE_HREF} />
    </PageFrame>
  );
}
