import { notFound } from "next/navigation";
import { PageFrame } from "@/components/Page";
import { ViewHeader, ViewPager } from "@/components/CompetitorAnalysis";
import { AccessView, GuardrailsView, HarnessView, SandboxToProdView } from "@/components/Harness";
import { SAFEGUARD_PAGES } from "@/lib/harness";

export const dynamicParams = false;

const VIEWS: Record<string, () => React.ReactElement> = {
  harness: () => <HarnessView />,
  "access-and-tools": () => <AccessView />,
  guardrails: () => <GuardrailsView />,
  "sandbox-to-production": () => <SandboxToProdView />,
};

export function generateStaticParams() {
  return SAFEGUARD_PAGES.map((m) => ({ slug: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: SAFEGUARD_PAGES.find((m) => m.id === slug)?.title ?? "Not found" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = SAFEGUARD_PAGES.find((m) => m.id === slug);
  const View = VIEWS[slug];
  if (!meta || !View) notFound();
  return (
    <PageFrame href={meta.href} showPrevNext={false}
      header={<ViewHeader n={meta.n} section="Harnessing and safeguards" title={meta.title} subtitle={meta.subtitle} />}>
      <View />
      <ViewPager href={meta.href} />
    </PageFrame>
  );
}
