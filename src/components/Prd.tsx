import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight, Code, FlaskConical, Layers, ShieldCheck, Target, Users } from "lucide-react";
import {
  ARCH_ALT, ARCH_NOTE, ARCH_STEPS, BRIEF_QUOTE, CALENDLY_FACTS, COMP_LEAD, COMP_ROWS, COMP_ROW_NOTE, GLANCE, GOALS, JOURNEY,
  JOURNEY_CLOSE, JOURNEY_NOTE, KEY_BETS, OPEN_PROBLEMS, OPPORTUNITY_BODY, OPPORTUNITY_HEAD, PAIN, PRD_SECTIONS, SUMMARY_ONE_LINE,
  TARGET_USERS, WHAT_WE_BUILD, WHY_WE_BUILD, sub, type Glance,
} from "@/lib/prd";
import { CA_GAP_HREF, COMPETITOR_ANALYSIS_HREF, SOLUTION_HREF, caProductHref } from "@/lib/site-flags";
import FlowFigure from "@/components/FlowFigure";
import { getFlowImage } from "@/lib/flow-images";
import { PRD_SOLUTION_POINTER } from "@/lib/prd-solution";

const ICONS: Record<Glance["icon"], typeof Code> = { code: Code, scale: Layers, users: Users, shield: ShieldCheck, demo: FlaskConical, target: Target };
const ICON_STROKE = 1.75;

function SectionHead({ n, id, title, lede }: { n: number; id: string; title: string; lede?: string }) {
  return (
    <header className="prd-head">
      <p className="ca-kicker"><span className="num">Section {n}</span></p>
      <h2 id={`${id}-h`} className="display">{title}</h2>
      {lede && <p className="prd-lede">{lede}</p>}
    </header>
  );
}

function SubHead({ section, n, extra }: { section: number; n: string; extra?: string }) {
  const x = sub(section, n);
  return (
    <h3 id={x.id} className={`prd-h3 prd-sub ${extra ?? ""}`}>
      <span className="num prd-sub-n">{x.n}</span>
      <span>{x.title}</span>
    </h3>
  );
}

function Estimate() {
  return <span className="prd-tag prd-tag-est">Estimate</span>;
}

/** All sections. Written ones link to their anchors; the rest are marked as coming next. */
export function PrdContents() {
  return (
    <nav id="contents" aria-labelledby="contents-h" className="prd-contents scroll-mt-24">
      <div className="prd-contents-top">
        <h2 id="contents-h" className="overview-kicker">Contents: 23 sections</h2>
        <p className="prd-contents-key"><span className="prd-tag prd-tag-ready">Written</span> 1–8 <span className="prd-tag prd-tag-next">Coming next</span> 9 onwards</p>
      </div>
      <ol className="prd-contents-list">
        {PRD_SECTIONS.map((s) => {
          const onPage = s.ready;
          const row = (
            <>
              <span className="num prd-c-n">{String(s.n).padStart(2, "0")}</span>
              <span className="prd-c-t">{s.title}</span>
              {s.ready ? <span className="prd-tag prd-tag-ready">Written</span> : <span className="prd-tag prd-tag-next">Coming next</span>}
            </>
          );
          const item = (
            <li key={s.n} className={s.ready ? "prd-c-ready" : "prd-c-next"}>
              {onPage ? <a href={`#${s.id}`} className="prd-c-row">{row}</a> : <span className="prd-c-row">{row}</span>}
            </li>
          );
          if (s.n === 3) {
            return (
              <Fragment key="after-3">
                {item}
                <li className="prd-c-ready">
                  <a href={SOLUTION_HREF} className="prd-c-row">
                    <span className="num prd-c-n" aria-hidden="true">→</span>
                    <span className="prd-c-t">Solution and Deliverables (own page)</span>
                    <span className="prd-tag prd-tag-ready">Written</span>
                  </a>
                </li>
              </Fragment>
            );
          }
          return item;
        })}
      </ol>
    </nav>
  );
}

export function PrdSummary() {
  const sec = PRD_SECTIONS[0];
  return (
    <section id={sec.id} aria-labelledby={`${sec.id}-h`} className="prd-section scroll-mt-24">
      <SectionHead n={sec.n} id={sec.id} title={sec.title} />
      <SubHead section={1} n="1.1" extra="prd-sub-first" />
      <p className="overview-takeaway prd-oneline">
        <span className="overview-kicker">Nest in one line</span>
        <span className="overview-takeaway-text">{SUMMARY_ONE_LINE}</span>
      </p>

      <ul className="prd-glance" aria-label="Summary at a glance">
        {GLANCE.map((g) => {
          const Icon = ICONS[g.icon];
          return (
            <li key={g.kicker} className="prd-glance-card">
              <span className="prd-glance-ic" aria-hidden="true"><Icon size={20} strokeWidth={ICON_STROKE} /></span>
              <span className="overview-kicker">{g.kicker}{g.estimate && <> <Estimate /></>}</span>
              <span className="prd-glance-head">{g.head}</span>
              <span className="prd-glance-line">{g.line}</span>
            </li>
          );
        })}
      </ul>

      <SubHead section={1} n="1.2" />
      <div className="prd-blocks">
        <div className="prd-block">
          <h4>What we build</h4>
          {WHAT_WE_BUILD.map((t) => <p key={t}>{t}</p>)}
        </div>
        <div className="prd-block">
          <h4>Why we build it</h4>
          {WHY_WE_BUILD.map((t) => <p key={t}>{t}</p>)}
        </div>
      </div>

      <SubHead section={1} n="1.3" />
      <div className="prd-blocks">
        <div className="prd-block">
          <h4>Goals</h4>
          <ol className="prd-ol">{GOALS.map((t) => <li key={t}>{t}</li>)}</ol>
        </div>
        <div className="prd-block">
          <h4>Target users</h4>
          <ul className="prd-ul">
            {TARGET_USERS.map((u) => <li key={u.who}><strong>{u.who}.</strong> {u.why}</li>)}
          </ul>
        </div>
      </div>

      <SubHead section={1} n="1.4" />
      <ol className="prd-bets">
        {KEY_BETS.map((b, i) => (
          <li key={b.t}>
            <span className="num prd-bet-n" aria-hidden="true">{i + 1}</span>
            <span><strong>{b.t}.</strong> {b.d}</span>
          </li>
        ))}
      </ol>

      <SubHead section={1} n="1.5" />
      <div className="prd-arch">
        <figure className="prd-arch-fig">
          <a href="/prd/nest-architecture.jpg" target="_blank" rel="noreferrer" aria-label="Open the architecture diagram full size in a new tab">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/prd/nest-architecture.jpg" width={1280} height={210} alt={ARCH_ALT} decoding="async" />
          </a>
          <figcaption>The Nest flow, left to right. Optional human review is the dashed step: it is skipped unless a check fails, a threshold trips, or the customer turns it on. Select the image to open it full size.</figcaption>
        </figure>
        <ol className="prd-arch-steps" aria-label="How to read the diagram">
          {ARCH_STEPS.map((s, i) => (
            <li key={s.t} className={s.optional ? "prd-arch-optional" : undefined}>
              <span className="num prd-arch-n" aria-hidden="true">{i + 1}</span>
              <span className="prd-arch-t">{s.t}{s.optional && <> <span className="prd-tag prd-tag-next">Optional</span></>}</span>
              <span className="prd-arch-d">{s.d}</span>
            </li>
          ))}
        </ol>
        <p className="prd-arch-note"><ShieldCheck size={16} strokeWidth={ICON_STROKE} aria-hidden="true" /><span>{ARCH_NOTE}</span></p>
      </div>
    </section>
  );
}

export function PrdCompetitors() {
  const sec = PRD_SECTIONS[1];
  return (
    <section id={sec.id} aria-labelledby={`${sec.id}-h`} className="prd-section scroll-mt-24">
      <SectionHead n={sec.n} id={sec.id} title={sec.title} lede={COMP_LEAD} />

      <div className="prd-cta">
        <Link href={COMPETITOR_ANALYSIS_HREF} className="prd-btn prd-btn-primary">Open the full competitor analysis <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link href={CA_GAP_HREF} className="prd-btn">See the gap table <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>

      <SubHead section={2} n="2.1" />
      <div className="prd-table-wrap" role="region" aria-label="Competitor comparison">
        <table className="prd-table">
          <caption className="sr-only">Competitor comparison: who builds connectors with AI, who it is for, and what I found.</caption>
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">AI docs to connector</th>
              <th scope="col">Built for</th>
              <th scope="col">Users, usage, licences</th>
              <th scope="col">What I found</th>
            </tr>
          </thead>
          <tbody>
            {COMP_ROWS.map((r) => (
              <tr key={r.slug}>
                <th scope="row">
                  <Link href={caProductHref(r.slug)} className="prd-prod">{r.name}</Link>
                  <span className="prd-kind">{r.kind}</span>
                </th>
                <td className={r.aiYes ? "ca-yes" : "ca-no"}>{r.ai}</td>
                <td>{r.builtFor}</td>
                <td className={r.usageYes ? "ca-yes" : "ca-no"}>{r.usage}</td>
                <td>{r.found}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="prd-comp-cards" aria-label="Competitor comparison, as cards">
        {COMP_ROWS.map((r) => (
          <li key={r.slug} className="prd-comp-card">
            <p className="prd-comp-top">
              <Link href={caProductHref(r.slug)} className="prd-prod">{r.name}</Link>
              <span className="prd-kind">{r.kind}</span>
            </p>
            <dl>
              <div><dt>AI docs to connector</dt><dd className={r.aiYes ? "ca-yes" : "ca-no"}>{r.ai}</dd></div>
              <div><dt>Built for</dt><dd>{r.builtFor}</dd></div>
              <div><dt>Users, usage, licences</dt><dd className={r.usageYes ? "ca-yes" : "ca-no"}>{r.usage}</dd></div>
              <div><dt>What I found</dt><dd>{r.found}</dd></div>
            </dl>
          </li>
        ))}
      </ul>
      <p className="ca-note prd-note">{COMP_ROW_NOTE}</p>

      <SubHead section={2} n="2.2" />
      <ol className="prd-problems">
        {OPEN_PROBLEMS.map((p) => (
          <li key={p.t}>
            <span className="num prd-problem-n" aria-hidden="true" />
            <div><h4>{p.t}</h4><p>{p.d}</p></div>
          </li>
        ))}
      </ol>

      <SubHead section={2} n="2.3" />
      <div className="prd-opportunity">
        <span className="overview-kicker">{OPPORTUNITY_HEAD}</span>
        <p className="prd-opp-text">{OPPORTUNITY_BODY}</p>
        <Link href={COMPETITOR_ANALYSIS_HREF} className="prd-btn prd-btn-primary">Read the full overview <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export function PrdProblem() {
  const sec = PRD_SECTIONS[2];
  return (
    <section id={sec.id} aria-labelledby={`${sec.id}-h`} className="prd-section scroll-mt-24">
      <SectionHead n={sec.n} id={sec.id} title={sec.title} />
      <blockquote className="overview-quote prd-quote">
        <p>{BRIEF_QUOTE}</p>
        <footer>CloudEagle&rsquo;s assignment brief</footer>
      </blockquote>

      <SubHead section={3} n="3.1" />
      <ol className="prd-pain">
        {PAIN.map((p, i) => (
          <li key={p.t} className="prd-pain-card">
            <span className="num prd-pain-n" aria-hidden="true">{i + 1}</span>
            <h4>{p.t}</h4>
            <p>{p.d}</p>
            {p.note && <p className="prd-pain-note">{p.note}</p>}
          </li>
        ))}
      </ol>

      <SubHead section={3} n="3.2" />
      <div className="prd-calendly">
        <p className="overview-kicker">Calendly, the demo app</p>
        <dl>
          {CALENDLY_FACTS.map((f) => (
            <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
          ))}
        </dl>
      </div>

      <SubHead section={3} n="3.3" />
      <p className="ca-note prd-note prd-journey-note">{JOURNEY_NOTE}</p>
      <p className="ca-note prd-journey-hint">Scroll or swipe sideways to see all seven steps.</p>
      <ol className="prd-journey" aria-label="Current-state user journey, seven steps">
        {JOURNEY.map((s) => (
          <li key={s.n} className="prd-jstep">
            <span className="prd-jrail" aria-hidden="true"><span className="num prd-jn">{s.n}</span></span>
            <article className="prd-jcard" aria-label={`Step ${s.n}: ${s.step}`}>
              <div className="prd-jf prd-jf-step"><span className="overview-kicker">Step</span><h4>{s.step}</h4></div>
              <div className="prd-jf"><span className="overview-kicker">Action</span><p>{s.action}</p></div>
              <div className="prd-jf"><span className="overview-kicker">Result</span><p>{s.result}</p></div>
              <div className="prd-jf prd-jf-opp"><span className="overview-kicker">Opportunity</span><p>{s.opportunity}</p></div>
              <div className="prd-jf prd-jf-gap"><span className="overview-kicker">Gap</span><p>{s.gap}</p></div>
            </article>
          </li>
        ))}
      </ol>
      <p className="overview-takeaway prd-close">
        <span className="overview-kicker">What changes</span>
        <span className="overview-takeaway-text">{JOURNEY_CLOSE}</span>
      </p>
    </section>
  );
}

/** A one-line pointer, plus the 4.0 overview, sitting where Solution used to be in the PRD. */
export function PrdSolutionPointer() {
  const image = getFlowImage("4-0.png");
  return (
    <aside id="solution-and-deliverables" aria-labelledby="solution-and-deliverables-h" className="prd-sol-pointer scroll-mt-24">
      <h2 id="solution-and-deliverables-h" className="prd-h3 prd-sub">
        <span>Solution and Deliverables</span>
      </h2>
      <p className="prd-sol-pointer-line">
        {PRD_SOLUTION_POINTER}{" "}
        <a href={SOLUTION_HREF}>Open Solution and Deliverables</a>.
      </p>
      <FlowFigure
        file="4-0.png"
        alt="End-to-end Nest workflow: sign-in, Orchestrator, Doc Reader, Architect, Developer, Tester in a Vercel Sandbox, QA, automatic gates, optional human review, DevOps, production runner, Neon data, dashboard, Monitor with rollback, and the Tool Gateway."
        caption="4.0 Solution overview"
        image={image}
      />
      <p className="prd-sol-pointer-actions">
        <a href={SOLUTION_HREF} className="prd-btn">Open the Solution and Deliverables page</a>
      </p>
    </aside>
  );
}
