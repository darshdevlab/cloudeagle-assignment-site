import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { sections } from "@/lib/nav";
import { PageFrame, PageHeader } from "@/components/Page";

export const metadata = { title: "Start here" };

const flow = [
  { t: "Connect docs", d: "Paste the API docs URL (Calendly prefilled); optional OpenAPI upload." },
  { t: "Parse + mapping review", d: "Auth, endpoints, scopes and rate limits mapped to Users and Usage with confidence; remap or drop before code is written.", gate: true },
  { t: "Auth setup", d: "OAuth or PAT; least-privilege scopes only; secrets in a vault, never in code or logs." },
  { t: "Code review / diff", d: "Client, auth, users + usage, pagination, errors, logging. Nothing runs until this gate passes.", gate: true },
  { t: "Sandbox test", d: "Isolated run with logs, status codes, rate-limit headers and pass/fail assertions." },
  { t: "Promote to prod", d: "Checklist (sandbox green, scopes, owner, rollback) plus human approval.", gate: true },
  { t: "Monitoring", d: "Health, errors, remaining quota, last sync, doc-drift alerts, version history, kill switch." },
];

export default function Home() {
  return (
    <PageFrame href="/start" toc={[{ id: "answer", title: "The answer in one page", depth: 2 }, { id: "map", title: "How this site is organised", depth: 2 }]}
      header={<PageHeader eyebrow="Start here" title="An AI builder for users, usage and licences, safe enough for an IT admin"
        lede="Paste any app’s API docs, with Calendly as the prototype. AI maps users and usage, a human reviews the mapping and the code, it runs in a sandbox, then it is promoted to production and monitored for doc drift, with a kill switch." />}>

      <section id="answer" aria-labelledby="answer-h" className="scroll-mt-24">
        <div data-tour="start-answer" className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-ink pb-3">
          <h2 id="answer-h" className="display text-[1.62rem]">The answer in one page</h2>
          <p className="num text-[12px] text-ink-3"><span className="mr-1 inline-block h-2 w-2 rounded-full bg-warning align-middle" aria-hidden />Human gate</p>
        </div>
        <ol className="relative mt-2">
          {flow.map((s, i) => (
            <li key={s.t} className="grid grid-cols-[52px_minmax(0,1fr)] gap-x-3 border-b border-rule py-5 md:grid-cols-[64px_220px_minmax(0,1fr)] md:gap-x-6">
              <span className="num pt-0.5 text-[13px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-semibold text-ink">{s.t}{s.gate && <span className="num ml-2 inline-flex items-center gap-1 rounded-sm bg-tint px-1.5 py-px align-[2px] text-[12px] font-medium text-ink"><span className="h-1.5 w-1.5 rounded-full bg-warning" aria-hidden />Human gate</span>}</h3>
              <p className="section-body col-start-2 mt-1 text-base text-ink-2 md:col-start-3 md:mt-0">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="map" aria-labelledby="map-h" className="mt-16 scroll-mt-24">
        <h2 id="map-h" className="display text-[1.62rem]">How this site is organised</h2>
        <ol className="section-cards mt-5 grid gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-2 xl:grid-cols-3">
          {sections.map((s) => (
            <li key={s.n} className="bg-surface">
              <Link href={s.href} className="group flex h-full min-h-[150px] flex-col justify-between gap-4 p-5 hover:bg-paper">
                <span>
                  <span className="flex items-baseline justify-between"><span className="num text-[13px] text-accent">{s.n}</span>
                    {s.status === "ready" ? <span className="num text-[12px] text-success">Ready</span> : <span />}</span>
                  <span className="mt-2 block font-semibold text-ink group-hover:text-link">{s.title}</span>
                  <span className="mt-1 block text-[14.5px] text-ink-2">{s.blurb}</span>
                </span>
                <ArrowRight size={18} aria-hidden className="text-ink-3 group-hover:text-link" />
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </PageFrame>
  );
}
