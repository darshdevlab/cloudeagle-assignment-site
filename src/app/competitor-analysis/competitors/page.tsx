import { PageFrame } from "@/components/Page";
import { ProductTiles, ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { CA_COMPETITORS_HREF } from "@/lib/site-flags";

export const metadata = { title: "Competitor by competitor" };

export default function CompetitorsPage() {
  return (
    <PageFrame href={CA_COMPETITORS_HREF} showPrevNext={false}
      header={<ViewHeader n="2.2" section="Competitor analysis" title="Competitor by competitor" subtitle="Four AI builders I tried hands-on, two SaaS-management peers, and CloudEagle today." />}>
      <ProductTiles />
      <ViewPager href={CA_COMPETITORS_HREF} />
    </PageFrame>
  );
}
