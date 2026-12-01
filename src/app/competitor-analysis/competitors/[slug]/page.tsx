import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/Page";
import { Card, ProductChips, ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { COMPETITORS } from "@/lib/competitor-analysis";
import { CA_COMPETITORS_HREF, caProductHref } from "@/lib/site-flags";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COMPETITORS.find((x) => x.id === slug);
  return { title: c ? c.name : "Competitor" };
}

export default async function CompetitorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COMPETITORS.find((x) => x.id === slug);
  if (!c) notFound();
  return (
    <PageFrame href={caProductHref(c.id)} showPrevNext={false}
      header={<ViewHeader n="2.2" section="Competitor by competitor" title={c.name} subtitle={c.product} />}>
      <ProductChips current={c.id} />
      <Card c={c} />
      <p className="ca-note ca-foot">
        <Link className="ca-back" href={CA_COMPETITORS_HREF}>All competitors</Link>
      </p>
      <ViewPager href={caProductHref(c.id)} />
    </PageFrame>
  );
}
