import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { AgentsAndModelsView } from "@/components/Deliverables";
import { AI_INTEGRATION } from "@/lib/deliverables";
import { DELIV_AGENTS_HREF } from "@/lib/site-flags";

export const metadata = { title: 'Agents and their model selection and reasoning' };

const page = AI_INTEGRATION.children![0].subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_AGENTS_HREF} showPrevNext={false}
      header={<ViewHeader n="4.2.1" section="AI Integration" title='Agents and their model selection and reasoning' subtitle={page} />}>
      <AgentsAndModelsView />
      <ViewPager href={DELIV_AGENTS_HREF} />
    </PageFrame>
  );
}
