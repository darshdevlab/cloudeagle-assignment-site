import type { ReactNode } from "react";
import { Route, Target, Users, type LucideIcon } from "lucide-react";
import ChipRow from "./ChipRow";
import ZoomShot from "./ZoomShot";
import {
  COMPETITORS,
  FACTS_NOTE,
  GAP_CLOSING,
  GAP_POINTS,
  GAP_STATEMENT,
  IMG,
  MATRIX_COLS,
  MATRIX_ROWS,
  PAGE_SUBTITLE,
  PAGE_TITLE,
  SECTION_IDS,
  WALK_NOTE,
  WALK_STEPS,
  type Competitor,
} from "@/lib/competitor-analysis";

const STROKE = 1.75;

const SECTION_SIZES = "(min-width: 1280px) 720px, (min-width: 1024px) 640px, (min-width: 768px) 600px, calc(100vw - 100px)";
const CARD_SIZES = SECTION_SIZES;

function Section({
  id, badge, Icon, title, subtitle, last, tour, children,
}: {
  id: string; badge: string; Icon: LucideIcon; title: string; subtitle: string; last?: boolean; tour?: string; children: ReactNode;
}) {
  return (
    <li id={id} className="overview-point scroll-mt-24">
      <div className="overview-rail" aria-hidden="true" {...(tour ? { "data-tour": tour } : {})}>
        <span className="overview-rail-node">
          <span className="num">{badge}</span>
          <Icon size={16} strokeWidth={STROKE} />
        </span>
        {!last && <span className="overview-rail-line" />}
      </div>
      <div className="overview-point-body">
        <h2>{title}</h2>
        <p className="overview-subtitle">{subtitle}</p>
        {children}
      </div>
    </li>
  );
}

function Walkthrough() {
  return (
    <>
      <p className="ca-note">{WALK_NOTE}</p>
      <ol className="ca-steps">
        {WALK_STEPS.map((s, i) => (
          <li key={s.key} className="ca-step">
            <figure>
              <ZoomShot k={s.key} alt={s.alt} caption={`Step ${i + 1} · ${s.product}: ${s.caption}`} sizes={SECTION_SIZES} className="ca-shot" {...IMG[s.key]} />
              <figcaption>
                <span className="ca-step-meta">
                  <span className="ca-step-n">Step {i + 1}</span>
                  <span className="ca-tag">{s.product}</span>
                </span>
                <span className="ca-cap">{s.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </>
  );
}

function Card({ c }: { c: Competitor }) {
  const rows: [string, string, boolean?][] = [
    ["What it does", c.does],
    ["Who it is for", c.who],
    ["How integrations get built", c.built],
    ["Gap against CloudEagle's need", c.gap, true],
  ];
  return (
    <li>
      <article id={c.id} className="ca-card scroll-mt-24" aria-labelledby={`${c.id}-h`}>
        <header className="ca-card-head">
          <div className="ca-card-id">
            <span className="ca-card-cat">{c.category}</span>
            <h3 id={`${c.id}-h`}>{c.name}</h3>
            <p className="ca-card-product">{c.product}</p>
          </div>
          <p className="ca-stat">
            <span className="ca-stat-v">{c.stat.value}</span>
            <span className="ca-stat-l">{c.stat.label}</span>
          </p>
        </header>
        <figure className="ca-card-fig">
          <ZoomShot k={c.imgKey} alt={c.imgAlt} caption={`${c.name}: ${c.imgCaption}`} sizes={CARD_SIZES} className="ca-card-shot" {...IMG[c.imgKey]} />
          <figcaption>{c.imgCaption}</figcaption>
        </figure>
        <dl className="ca-facts">
          {rows.map(([dt, dd, gap]) => (
            <div key={dt} className={`ca-fact${gap ? " ca-fact-gap" : ""}`}>
              <dt className="overview-kicker">{dt}</dt>
              <dd>{dd}</dd>
            </div>
          ))}
        </dl>
      </article>
    </li>
  );
}

function Competitors() {
  return (
    <>
      <nav className="ca-jump" aria-label="Jump to a product">
        <ChipRow>
          {COMPETITORS.map((c) => (
            <li key={c.id}>
              <a className="ca-chip" href={`#${c.id}`}>{c.chip}</a>
            </li>
          ))}
        </ChipRow>
      </nav>
      <ul className="ca-cards">
        {COMPETITORS.map((c) => <Card key={c.id} c={c} />)}
      </ul>
      <p className="ca-note ca-foot">{FACTS_NOTE}</p>
    </>
  );
}

function Gap() {
  return (
    <>
      <p className="overview-takeaway ca-statement">
        <span className="overview-kicker">The gap</span>
        <span className="overview-takeaway-text">{GAP_STATEMENT}</span>
      </p>

      <div className="ca-matrix" role="region" aria-label="Who does what, scrollable table" tabIndex={0}>
        <table>
          <caption>Who does what, from my side-by-side summary of the teardowns.</caption>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Capability</span></th>
              {MATRIX_COLS.map((c) => <th key={c} scope="col">{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {MATRIX_ROWS.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {r.cells.map((cell, i) => (
                  <td key={MATRIX_COLS[i]} className={cell.yes ? "ca-yes" : "ca-no"}>{cell.v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ol className="ca-findings" aria-label="Findings">
        {GAP_POINTS.map((p) => (
          <li key={p.lead} className="ca-finding">
            <span className="ca-finding-n" aria-hidden="true" />
            <div>
              <h3>{p.lead}</h3>
              <p>{p.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="overview-takeaway ca-closing">
        <span className="overview-kicker">The whitespace</span>
        <span className="overview-takeaway-text">{GAP_CLOSING.replace(/^That is the whitespace: a/, "A")}</span>
      </p>
    </>
  );
}

export default function CompetitorAnalysis() {
  return (
    <ol className="overview-points">
      <Section id={SECTION_IDS.walkthrough} badge="2.1" Icon={Route} title="Hands-on walkthrough"
        subtitle="What I actually did in each product on its free tier, step by step." tour="ca-rail">
        <Walkthrough />
      </Section>
      <Section id={SECTION_IDS.competitors} badge="2.2" Icon={Users} title="Competitor by competitor"
        subtitle="Four AI builders I tried hands-on, two SaaS-management peers, and CloudEagle today.">
        <Competitors />
      </Section>
      <Section id={SECTION_IDS.gap} badge="2.3" Icon={Target} title="Conclusion: the gap"
        subtitle="What none of them offers." last>
        <Gap />
      </Section>
    </ol>
  );
}

export function CompetitorHeader() {
  return (
    <header className="overview-header ca-header">
      <h1 className="display">{PAGE_TITLE}</h1>
      <p className="overview-subtitle ca-lede">{PAGE_SUBTITLE}</p>
    </header>
  );
}

