import { PageFrame } from "@/components/Page";
import CompetitorAnalysis, { CompetitorHeader } from "@/components/CompetitorAnalysis";
import { COMPETITORS, SECTION_IDS } from "@/lib/competitor-analysis";
import { COMPETITOR_ANALYSIS_HREF } from "@/lib/site-flags";

export const metadata = { title: "Competitor analysis" };

export default function CompetitorAnalysisPage() {
  const toc = [
    { id: SECTION_IDS.walkthrough, title: "Hands-on walkthrough", depth: 2 },
    { id: SECTION_IDS.competitors, title: "Competitor by competitor", depth: 2 },
    ...COMPETITORS.map((c) => ({ id: `comp-${c.id}`, title: c.name, depth: 3 })),
    { id: SECTION_IDS.gap, title: "Conclusion: the gap", depth: 2 },
  ];
  return (
    <PageFrame href={COMPETITOR_ANALYSIS_HREF} toc={toc} showPrevNext={false} header={<CompetitorHeader />}>
      <CompetitorAnalysis />
    </PageFrame>
  );
}
