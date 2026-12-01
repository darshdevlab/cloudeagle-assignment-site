import { notFound } from "next/navigation";
import { competitors } from "@/lib/nav";
import { chunk, render, snapshot, lesson, keyFrames, partsOf, scorecard } from "@/lib/teardown";
import { shotsFor } from "@/lib/shots";
import { PageFrame, PageHeader } from "@/components/Page";
import Gallery from "@/components/Gallery";
import Video from "@/components/Video";
import StatusTag from "@/components/StatusTag";

export const dynamicParams = false;
export function generateStaticParams() { return competitors.map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = competitors.find((x) => x.slug === slug);
  return { title: c ? `${c.name} teardown` : "Teardown" };
}

export default async function CompetitorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = competitors.find((x) => x.slug === slug);
  if (!c) notFound();
  const { body } = chunk(c.heading);
  const snap = snapshot(body);
  const verdict = lesson(body);
  const keys = keyFrames(body);
  const shots = shotsFor(slug, keys);
  const parts = partsOf(body);
  const scores = scorecard(slug);
  const rendered = await Promise.all(parts.map(async (p) => ({
    ...p,
    html: p.bodyMd ? (await render(p.bodyMd, { shift: 1 })).html : "",
    evidenceHtml: p.evidence.bodyMd ? (await render(p.evidence.bodyMd, { shift: 1 })).html : "",
  })));
  const workflowId = parts.find((t) => t.id.startsWith("5-user-workflow"))?.id ?? "flow";
  const fullToc = [
    { id: "verdict", title: "Lesson for CloudEagle", depth: 2 },
    { id: "walkthrough", title: "Walkthrough video", depth: 2 },
    { id: "flow", title: "Step-by-step flow", depth: 2 },
    ...parts.map((t) => ({ id: t.id, title: t.title, depth: 2, num: t.num })),
  ];
  const facts = [
    ["Company", snap.company ?? "See snapshot"],
    ["Category", c.category],
    ["Launch", snap.launch?.split(". ")[0].replace(/\.$/, "") ?? "See snapshot"],
    ["Hands-on", `Free tier, 1 Dec 2026 · ${shots.length} screens · ${c.video.duration}${c.video.partial ? " · Partial recording" : ""}`],
  ];

  return (
    <PageFrame href={`/competitors/${slug}`} toc={fullToc}
      header={
        <PageHeader
          eyebrow="Hands-on teardown"
          title={c.name}
          lede={<><span className="font-semibold text-ink">{snap.product ?? c.product}.</span> {snap.pitch ?? ""}</>}
          meta={
            <>
              <dl className="grid grid-cols-2 gap-x-4 border-y border-rule lg:grid-cols-4 lg:gap-x-0">
                {facts.map(([k, v], i) => (
                  <div key={k} className={`border-rule py-3.5 ${i >= 2 ? "border-t lg:border-t-0" : ""} lg:px-4 ${i ? "lg:border-l" : "lg:pl-0"}`}>
                    <dt className="eyebrow">{k}</dt>
                    <dd className="section-body mt-1 text-base leading-snug text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              {scores.length > 0 && (
                <div className="mt-5 rounded-lg border border-rule bg-surface">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule px-4 py-2.5">
                    <p className="eyebrow">Scorecard</p>
                    <p className="num text-[12px] text-ink-3">{shots.length} screens · {c.video.duration}{c.video.partial ? " · Partial recording" : ""}</p>
                  </div>
                  <ul className="grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
                    {scores.map((s) => (
                      <li key={s.label} className="flex items-start justify-between gap-3 bg-surface px-4 py-3">
                        <span>
                          <span className="block text-[13.5px] font-medium text-ink">{s.label.replace(/\?$/, "")}</span>
                          {s.rest && <span className="mt-0.5 block text-[12.5px] leading-snug text-ink-2">{s.rest}</span>}
                        </span>
                        {s.status && <StatusTag status={s.status} className="shrink-0 mt-0.5" />}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          }
        />
      }>
      <section id="verdict" aria-labelledby="verdict-h" className="scroll-mt-24 rounded-lg bg-ink px-6 py-5">
        <h2 id="verdict-h" className="eyebrow !text-inverse after:mt-2 after:block after:h-px after:w-8 after:bg-primary after:content-['']">Lesson for CloudEagle</h2>
        <p className="display mt-2 text-[1.5rem] leading-8 text-inverse lg:text-[1.875rem] lg:!leading-[2.375rem]">{verdict}</p>
      </section>

      <section id="walkthrough" aria-labelledby="walkthrough-h" className="mt-14 scroll-mt-24">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="walkthrough-h" className="display text-[1.62rem]">Walkthrough video</h2>
        </div>
        <Video slug={slug} title={c.name} duration={c.video.duration} partial={c.video.partial} />
        <p className="section-body mt-3 max-w-[68ch] text-base text-ink-2">Text alternative: the hands-on write-up under <a className="text-accent underline underline-offset-2" href={`#${workflowId}`}>User workflow</a> describes every step shown.</p>
      </section>

      <section id="flow" aria-labelledby="flow-h" className="mt-14 scroll-mt-24">
        <h2 id="flow-h" className="display text-[1.62rem]">Step-by-step flow</h2>
        <p className="section-body mb-6 mt-2 max-w-[68ch] text-base text-ink-2">Real screenshots from the 1 Dec 2026 free-tier trial. Three or four key frames are shown first; use Show all to open the rest. Select any step to enlarge it; use the arrow keys to move through the flow.</p>
        <Gallery shots={shots} label={c.name} />
      </section>

      {rendered.map((p) => (
        <section key={p.id} id={p.id} aria-labelledby={`${p.id}-h`} className="prose-part mt-14 scroll-mt-24 border-t border-rule pt-8">
          {p.num && <p className="num text-[12px] text-accent">{p.num}</p>}
          <h2 id={`${p.id}-h`} className="display mt-1 text-[1.62rem]">{p.title}</h2>
          {p.takeaway && <p className="display mt-3 max-w-[68ch] text-[1.22rem] !leading-[1.35] text-ink">{p.takeaway}</p>}
          {p.html && <div className="prose mt-5" dangerouslySetInnerHTML={{ __html: p.html }} />}
          {(p.evidence.sources.length > 0 || p.evidence.notes.length > 0 || p.evidence.bodyMd) && (
            <details className="group mt-5 max-w-[68ch] rounded-md border border-rule bg-surface">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 px-4 text-[14px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                Evidence
                <span className="num text-[12px] font-normal text-ink-3 group-open:hidden">Show</span>
                <span className="num hidden text-[12px] font-normal text-ink-3 group-open:inline">Hide</span>
              </summary>
              <div className="section-body border-t border-rule px-4 py-3 text-base text-ink-2">
                {p.evidenceHtml && <div className="prose mb-3" dangerouslySetInnerHTML={{ __html: p.evidenceHtml }} />}
                {p.evidence.notes.map((n) => <p key={n} className="mb-2 last:mb-0">{n}</p>)}
                {p.evidence.sources.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {p.evidence.sources.map((s) => (
                      <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">{s.label}</a></li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          )}
        </section>
      ))}
    </PageFrame>
  );
}
