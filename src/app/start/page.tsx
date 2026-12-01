import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { sections } from "@/lib/nav";
import { SHOW_EXTRA_POINTS, SHOW_FULL_SITE } from "@/lib/site-flags";
import { visiblePoints } from "@/lib/overview";
import { PageFrame } from "@/components/Page";
import OverviewBreakdown, { OverviewHeader } from "@/components/OverviewBreakdown";

export const metadata = { title: "Assignment Overview" };

export default function Home() {
  const toc = visiblePoints(SHOW_EXTRA_POINTS).map((p) => ({ id: p.id, title: p.title, depth: 2 }));

  return (
    <PageFrame
      href="/start"
      toc={toc}
      showPrevNext={SHOW_FULL_SITE}
      header={<OverviewHeader />}
    >
      <div data-tour="start-answer">
        <OverviewBreakdown />
      </div>

      {SHOW_FULL_SITE && (
        <section id="map" aria-labelledby="map-h" className="mt-16 scroll-mt-24">
          <h2 id="map-h" className="display text-[1.62rem]">How this site is organised</h2>
          <ol className="section-cards mt-5 grid gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-2 xl:grid-cols-3">
            {sections.map((s) => (
              <li key={s.n} className="bg-surface">
                <Link href={s.href} className="group flex h-full min-h-[150px] flex-col justify-between gap-4 p-5 hover:bg-paper">
                  <span>
                    <span className="flex items-baseline justify-between">
                      <span className="num text-[13px] text-accent">{s.n}</span>
                      {s.status === "ready" ? <span className="num text-[12px] text-success">Ready</span> : <span />}
                    </span>
                    <span className="mt-2 block font-semibold text-ink group-hover:text-link">{s.title}</span>
                    <span className="mt-1 block text-[14.5px] text-ink-2">{s.blurb}</span>
                  </span>
                  <ArrowRight size={18} aria-hidden className="text-ink-3 group-hover:text-link" />
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </PageFrame>
  );
}
