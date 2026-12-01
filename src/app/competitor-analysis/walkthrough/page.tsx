import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager, Walkthrough } from "@/components/CompetitorAnalysis";
import { CA_WALKTHROUGH_HREF } from "@/lib/site-flags";

export const metadata = { title: "Hands-on walkthrough" };

export default function WalkthroughPage() {
  return (
    <PageFrame href={CA_WALKTHROUGH_HREF} showPrevNext={false}
      header={<ViewHeader n="2.1" section="Competitor analysis" title="Hands-on walkthrough" subtitle="What I actually did in each product on its free tier, step by step." />}>
      <Walkthrough />
      <ViewPager href={CA_WALKTHROUGH_HREF} />
    </PageFrame>
  );
}
