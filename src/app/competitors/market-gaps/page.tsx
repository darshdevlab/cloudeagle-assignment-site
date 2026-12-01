import { chunk, render } from "@/lib/teardown";
import { PageFrame, PageHeader } from "@/components/Page";

export const metadata = { title: "Market problems and gaps" };

export default async function Gaps() {
  const problemsBody = chunk("14. Problems").body.replace(
    /^\s*These are gaps that \*\*no player in this set solves well\*\*, including the closest AI builders and the SMAT incumbents\.\s*/,
    "",
  );
  const problems = await render("### Problems no one solves well\n\n" + problemsBody);
  const opp = await render("### Opportunity for CloudEagle\n\n" + chunk("15. Opportunity").body);
  return (
    <PageFrame href="/competitors/market-gaps" toc={[...problems.toc, ...opp.toc]}
      header={<PageHeader dataTour="market-gaps" title="Market problems and gaps" lede="Gaps that no player in this set solves well, including the closest AI builders and the SMAT incumbents, and where CloudEagle can win." />}>
      <article className="prose [&>h2:first-child]:mt-0 [&>h2:first-child]:border-0 [&>h2:first-child]:pt-0 [&_ol>li]:pl-1 [&_ol>li+li]:mt-4" dangerouslySetInnerHTML={{ __html: problems.html }} />
      <article className="prose" dangerouslySetInnerHTML={{ __html: opp.html }} />
    </PageFrame>
  );
}
