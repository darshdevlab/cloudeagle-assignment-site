import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { competitors } from "@/lib/nav";
import { chunk, lesson, keyFrames, render } from "@/lib/teardown";
import { shotsFor, coverShot } from "@/lib/shots";
import { PageFrame, PageHeader } from "@/components/Page";

export const metadata = { title: "Competitor analysis and teardown" };

export default async function CompetitorIndex() {
  const hands = chunk("13. Side-by-side").body.split("### What hands-on use showed")[1];
  const findings = [...hands.matchAll(/^- \*\*(.+?)\*\*\s*(.+)$/gm)].map((m) => ({ lead: m[1].replace(/\*\*/g, ""), rest: m[2] }));
  const rows = competitors.map((c) => {
    const body = chunk(c.heading).body;
    const keys = keyFrames(body);
    const shots = shotsFor(c.slug, keys);
    const cover = coverShot(c.slug, shots);
    return { c, verdict: lesson(body) ?? "", cover, count: shots.length };
  });
  const findingHtml = await Promise.all(findings.map((f) => render(f.rest)));
  const toc = [
    { id: "findings", title: "What hands-on use showed", depth: 2 },
    { id: "teardowns", title: "Hands-on teardowns", depth: 2 },
    { id: "more", title: "Comparison and gaps", depth: 2 },
    { id: "method", title: "Method", depth: 2 },
  ];

  return (
    <PageFrame href="/competitors" toc={toc}
      header={<PageHeader dataTour="competitor-index" eyebrow="Competitor analysis and teardown" title="Who already turns API docs into connectors, and what none of them do"
        lede="Six products tried hands-on on a free tier on 1 December 2026, plus three adjacent tools — Merge, Zylo and Zluri — for market context. Every claim has a source URL or a dated observation."
        meta={<ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-ink-2">
          <li><span className="num mr-1.5 text-ink">6</span>hands-on trials</li>
          <li><span className="num mr-1.5 text-ink">{rows.reduce((a, r) => a + r.count, 0)}</span>real screenshots</li>
          <li><span className="num mr-1.5 text-ink">34m</span>of walkthrough video</li>
          <li><span className="num mr-1.5 text-ink">9</span>products compared</li>
        </ul>} />}>

      <section id="findings" aria-labelledby="findings-h" className="scroll-mt-24">
        <h2 id="findings-h" className="eyebrow">What hands-on use showed</h2>
        <ol className="mt-4 divide-y divide-rule border-y border-rule">
          {findings.map((f, i) => (
            <li key={i} className="grid gap-x-6 gap-y-1 py-5 md:grid-cols-[44px_minmax(0,1fr)]">
              <span className="num text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="display text-[clamp(1.5rem,1.25rem+.7vw,1.85rem)] !leading-snug">{f.lead.replace(/\.$/, "")}</p>
                <details className="group mt-2">
                  <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1 text-[14px] font-medium text-accent [&::-webkit-details-marker]:hidden"><span className="group-open:hidden">Read the evidence</span><span className="hidden group-open:inline">Hide the evidence</span></summary>
                  <div className="prose section-body mt-1 text-base text-ink-2" dangerouslySetInnerHTML={{ __html: findingHtml[i].html }} />
                </details>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="teardowns" aria-labelledby="teardowns-h" className="mt-16 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-ink pb-3">
          <h2 id="teardowns-h" className="display text-[1.62rem]">Hands-on teardowns</h2>
          <p className="num hidden text-[12px] text-ink-3 sm:block">Recording · screens</p>
        </div>
        <ol>
          {rows.map(({ c, verdict, cover, count }, i) => (
            <li key={c.slug} className="border-b border-rule">
              <Link href={`/competitors/${c.slug}`} className="group grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-4 py-6 hover:bg-surface sm:grid-cols-[200px_minmax(0,1fr)] sm:px-3 md:grid-cols-[220px_minmax(0,1fr)_auto]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cover.thumb} alt="" width={cover.tw} height={cover.th} loading="lazy" className="aspect-[16/10] w-full rounded border border-rule object-cover object-top" />
                <div className="min-w-0">
                  <p className="num text-[12px] text-ink-3">{String(i + 1).padStart(2, "0")} · {c.category}</p>
                  <h3 className="mt-1 text-[1.25rem] font-semibold text-ink group-hover:text-link">{c.name} <span className="font-normal text-ink-2">— {c.product}</span></h3>
                  <p className="section-body mt-2 max-w-[64ch] text-base leading-relaxed text-ink-2"><span className="font-medium text-ink">Lesson: </span>{verdict}</p>
                  <p className="num mt-3 text-[12px] text-ink-3 md:hidden">{c.video.duration}{c.video.partial ? " partial" : ""} recording · {count} screens</p>
                </div>
                <div className="hidden flex-col items-end justify-between md:flex">
                  <p className="num text-right text-[12px] leading-relaxed text-ink-3">{c.video.duration}{c.video.partial ? " partial" : ""}<br />{count} screens</p>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rule-strong text-ink transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary"><ArrowRight size={18} aria-hidden /></span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section id="more" aria-labelledby="more-h" className="mt-16 scroll-mt-24">
        <h2 id="more-h" className="display text-[1.62rem]">Comparison and gaps</h2>
        <ul className="section-cards mt-5 grid gap-px overflow-hidden rounded-lg border border-rule bg-rule md:grid-cols-3">
          {[
            { href: "/competitors/adjacent", t: "Adjacent tools", d: "Merge, Zylo and Zluri: the unified API and the SMAT incumbents." },
            { href: "/competitors/comparison", t: "Comparison table", d: "Nine products across 15 dimensions, from input to pricing." },
            { href: "/competitors/market-gaps", t: "Market problems and gaps", d: "Eight problems no one solves well, and where CloudEagle fits." },
          ].map((x) => (
            <li key={x.href} className="bg-surface">
              <Link href={x.href} className="group flex h-full min-h-[132px] flex-col justify-between gap-4 p-5 hover:bg-paper">
                <span><span className="block font-semibold text-ink group-hover:text-link">{x.t}</span><span className="section-body mt-1 block text-base text-ink-2">{x.d}</span></span>
                <ArrowRight size={18} className="text-ink-3 group-hover:text-link" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="method" aria-labelledby="method-h" className="mt-16 scroll-mt-24 max-w-[68ch]">
        <h2 id="method-h" className="display text-[1.62rem]">Method</h2>
        <p className="section-body mt-3 text-base text-ink-2">Each full teardown follows the same twelve parts: snapshot, users and buyer, problem, solution, workflow (with the hands-on write-up), technology, trust and safeguards, market, pricing, strengths, weaknesses, and one lesson for CloudEagle. Numbers are not invented; where no reliable public figure was found the page says <em>not public</em>, and conflicts between sources are recorded with a preferred source.</p>
      </section>
    </PageFrame>
  );
}
