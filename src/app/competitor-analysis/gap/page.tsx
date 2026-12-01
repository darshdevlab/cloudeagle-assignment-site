import { PageFrame } from "@/components/Page";
import { Gap, ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { CA_GAP_HREF } from "@/lib/site-flags";

export const metadata = { title: "Conclusion: the gap" };

export default function GapPage() {
  return (
    <PageFrame href={CA_GAP_HREF} showPrevNext={false}
      header={<ViewHeader n="2.3" section="Competitor analysis" title="Conclusion: the gap" subtitle="What none of them offers." />}>
      <Gap />
      <ViewPager href={CA_GAP_HREF} />
    </PageFrame>
  );
}
