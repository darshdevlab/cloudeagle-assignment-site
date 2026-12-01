import type { ReactNode } from "react";
import { Route, Target, Users, type LucideIcon } from "lucide-react";
import {
  COMPETITORS,
  FACTS_NOTE,
  GAP_CLOSING,
  GAP_POINTS,
  GAP_STATEMENT,
  IMG_HEIGHT,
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

/** Responsive WebP: 640w and 1200w, lazy-loaded, intrinsic size set so nothing shifts. */
function Shot({ k, alt, sizes }: { k: string; alt: string; sizes: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/analysis/${k}-1200.webp`}
      srcSet={`/analysis/${k}-640.webp 640w, /analysis/${k}-1200.webp 1200w`}
      sizes={sizes}
      width={1200}
      height={IMG_HEIGHT[k]}
      loading="lazy"
      decoding="async"
      alt={alt}
    />
  );
}

const SECTION_SIZES = "(min-width: 1024px) 684px, (min-width: 768px) 600px, calc(100vw - 150px)";
const CARD_SIZES = "(min-width: 1024px) 684px, (min-width: 768px) 600px, calc(100vw - 150px)";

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
        {WALK_STEPS.map((s, i) => {
          const full = `/analysis/${s.key}-1200.webp`;
          return (
            <li key={s.key} className="ca-step">
              <figure>
                <a className="ca-shot" href={full} target="_blank" rel="noopener noreferrer">
                  <Shot k={s.key} alt={s.alt} sizes={SECTION_SIZES} />
                  <span className="sr-only"> (opens the screenshot in a new tab)</span>
                </a>
                <figcaption>
                  <span className="ca-step-meta">
                    <span className="ca-step-n">Step {i + 1}</span>
                    <span className="ca-tag">{s.product}</span>
                  </span>
                  <span className="ca-cap">{s.caption}</span>
                </figcaption>
              </figure>
            </li>
          );
        })}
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
      <article id={`comp-${c.id}`} className="ca-card scroll-mt-24" aria-labelledby={`comp-${c.id}-h`}>
        <header className="ca-card-head">
          <div className="ca-card-id">
            <span className="ca-card-cat">{c.category}</span>
            <h3 id={`comp-${c.id}-h`}>{c.name}</h3>
            <p className="ca-card-product">{c.product}</p>
          </div>
          <p className="ca-stat">
            <span className="ca-stat-v">{c.stat.value}</span>
            <span className="ca-stat-l">{c.stat.label}</span>
          </p>
        </header>
        <figure className="ca-card-fig">
          <Shot k={c.imgKey} alt={c.imgAlt} sizes={CARD_SIZES} />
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
        <ul className="ca-chips">
          {COMPETITORS.map((c) => (
            <li key={c.id}>
              <a className="ca-chip" href={`#comp-${c.id}`}>{c.chip}</a>
            </li>
          ))}
        </ul>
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

      <ul className="ca-points">
        {GAP_POINTS.map((p) => (
          <li key={p.lead} className="ca-point">
            <strong>{p.lead}</strong>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>

      <p className="overview-takeaway ca-closing">
        <span className="overview-kicker">The whitespace</span>
        <span className="overview-takeaway-text">{GAP_CLOSING.replace(/^That is the whitespace: /, "")}</span>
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

