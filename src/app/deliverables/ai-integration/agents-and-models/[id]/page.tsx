import { notFound } from "next/navigation";
import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { AgentView } from "@/components/Harness";
import { AGENT_PAGES } from "@/lib/harness";

export const dynamicParams = false;

export function generateStaticParams() {
  return AGENT_PAGES.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meta = AGENT_PAGES.find((m) => m.id === id);
  return { title: meta?.title ?? "Not found" };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meta = AGENT_PAGES.find((m) => m.id === id);
  if (!meta) notFound();
  return (
    <PageFrame href={meta.href} showPrevNext={false}
      header={<ViewHeader n={meta.n} section="Agents and models" title={meta.title} subtitle={meta.subtitle} />}>
      <AgentView id={meta.id} />
      <ViewPager href={meta.href} />
    </PageFrame>
  );
}
