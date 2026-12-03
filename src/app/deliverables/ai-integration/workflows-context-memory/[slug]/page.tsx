import { notFound } from "next/navigation";
import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { ContextView, PromptsView, WorkflowsView } from "@/components/Harness";
import { WORKFLOW_PAGES } from "@/lib/harness";

export const dynamicParams = false;

const VIEWS: Record<string, () => React.ReactElement> = {
  workflows: () => <WorkflowsView />,
  "context-and-memory": () => <ContextView />,
  prompts: () => <PromptsView />,
};

export function generateStaticParams() {
  return WORKFLOW_PAGES.map((m) => ({ slug: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: WORKFLOW_PAGES.find((m) => m.id === slug)?.title ?? "Not found" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = WORKFLOW_PAGES.find((m) => m.id === slug);
  const View = VIEWS[slug];
  if (!meta || !View) notFound();
  return (
    <PageFrame href={meta.href} showPrevNext={false}
      header={<ViewHeader n={meta.n} section="Workflows, context, memory and prompts" title={meta.title} subtitle={meta.subtitle} />}>
      <View />
      <ViewPager href={meta.href} />
    </PageFrame>
  );
}
