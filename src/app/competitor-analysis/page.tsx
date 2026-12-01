import { PageFrame } from "@/components/Page";
import { PAGE_SUBTITLE, PAGE_TITLE, SectionTiles, ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { COMPETITOR_ANALYSIS_HREF } from "@/lib/site-flags";

export const metadata = { title: "Competitor analysis" };

export default function CompetitorAnalysisPage() {
  return (
    <PageFrame href={COMPETITOR_ANALYSIS_HREF} showPrevNext={false} header={<ViewHeader title={PAGE_TITLE} subtitle={PAGE_SUBTITLE} />}>
      <SectionTiles />
      <ViewPager href={COMPETITOR_ANALYSIS_HREF} />
    </PageFrame>
  );
}
