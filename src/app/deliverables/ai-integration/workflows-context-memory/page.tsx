import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { PromptsView } from "@/components/Deliverables";
import { AI_INTEGRATION } from "@/lib/deliverables";
import { DELIV_PROMPTS_HREF } from "@/lib/site-flags";

export const metadata = { title: 'Workflows, context, memory, instructions and prompts' };

const page = AI_INTEGRATION.children![2].subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_PROMPTS_HREF} showPrevNext={false}
      header={<ViewHeader n="4.2.3" section="AI Integration" title='Workflows, context, memory, instructions and prompts' subtitle={page} />}>
      <PromptsView />
      <ViewPager href={DELIV_PROMPTS_HREF} />
    </PageFrame>
  );
}
