import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { FigmaOutcomeView } from "@/components/Deliverables";
import { FIGMA_OUTCOME } from "@/lib/deliverables";
import { DELIV_FIGMA_HREF } from "@/lib/site-flags";

export const metadata = { title: 'Figma Outcome' };

const page = FIGMA_OUTCOME.subtitle;

export default function Page() {
  return (
    <PageFrame href={DELIV_FIGMA_HREF} showPrevNext={false}
      header={<ViewHeader n="4.1" section="Deliverables" title='Figma Outcome' subtitle={page} />}>
      <FigmaOutcomeView />
      <ViewPager href={DELIV_FIGMA_HREF} />
    </PageFrame>
  );
}
