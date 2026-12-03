import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { AiIntegrationView } from "@/components/Deliverables";
import { AI_INTEGRATION } from "@/lib/deliverables";
import { DELIV_AI_HREF } from "@/lib/site-flags";

export const metadata = { title: 'AI Integration' };

const page = AI_INTEGRATION.subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_AI_HREF} showPrevNext={false}
      header={<ViewHeader n="4.2" section="Deliverables" title='AI Integration' subtitle={page} />}>
      <AiIntegrationView />
      <ViewPager href={DELIV_AI_HREF} />
    </PageFrame>
  );
}
