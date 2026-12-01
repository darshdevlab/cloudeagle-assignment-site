import { comparison } from "@/lib/teardown";
import { PageFrame, PageHeader } from "@/components/Page";
import Comparison from "@/components/Comparison";

export const metadata = { title: "Comparison table" };

export default function ComparisonPage() {
  const { intro, head, rows } = comparison();
  return (
    <PageFrame href="/competitors/comparison"
      header={<PageHeader eyebrow="Section 02 · Comparison table" title="Nine products, side by side"
        lede="Five docs-to-connector builders and four adjacent tools, compared on what goes in, what comes out, who can use it, and how safely it reaches production." />}>
      <Comparison head={head} rows={rows} />
      <p className="mt-4 max-w-[68ch] text-[13.5px] text-ink-3">{intro}</p>
      <p className="mt-4 max-w-[68ch] text-[15px] text-ink-2">Read across a row to compare products on one dimension. Only Zylo and Zluri produce users, usage and licence records, and they are vendor-built catalogues, not builders. That gap is the subject of the next page.</p>
    </PageFrame>
  );
}
