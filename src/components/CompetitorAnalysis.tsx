import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ZoomShot from "./ZoomShot";
import Gallery from "./Gallery";
import Video from "./Video";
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
  WALK_NOTE,
  WALK_STEPS,
  type Competitor,
} from "@/lib/competitor-analysis";
import { JOURNEY_VIDEOS } from "@/lib/journey";
import { coverShot, shotsFor } from "@/lib/shots";
import { CA_COMPETITORS_HREF, CA_GAP_HREF, CA_WALKTHROUGH_HREF, COMPETITOR_ANALYSIS_HREF, PRD_HREF, caProductHref } from "@/lib/site-flags";
import { DELIVERABLES_SEQUENCE } from "@/lib/deliverables";

const SECTION_SIZES = "(min-width: 3840px) 1400px, (min-width: 2560px) 1100px, (min-width: 1920px) 900px, (min-width: 1280px) 800px, (min-width: 1024px) 900px, (min-width: 768px) 700px, calc(100vw - 40px)";
const CARD_SIZES = SECTION_SIZES;


/** One linear order through the section, for the prev/next links at the foot of every view. */
const SEQUENCE: { href: string; title: string }[] = [
  { href: COMPETITOR_ANALYSIS_HREF, title: "Competitor analysis" },
  { href: CA_WALKTHROUGH_HREF, title: "Hands-on walkthrough" },
  { href: CA_COMPETITORS_HREF, title: "Competitor by competitor" },
  ...COMPETITORS.map((c) => ({ href: caProductHref(c.id), title: c.name })),
  { href: CA_GAP_HREF, title: "Conclusion: the gap" },
  { href: PRD_HREF, title: "PRD" },
  ...DELIVERABLES_SEQUENCE,
];

export function ViewPager({ href }: { href: string }) {
  const i = SEQUENCE.findIndex((s) => s.href === href);
  const prev = i > 0 ? SEQUENCE[i - 1] : null;
  const next = i >= 0 && i < SEQUENCE.length - 1 ? SEQUENCE[i + 1] : null;
  return (
    <nav aria-label="Previous and next view" className="mt-16 border-t border-rule pt-6">
      <div className="grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={prev.href} rel="prev" className="group flex min-h-[76px] flex-col justify-center rounded-lg border border-rule bg-surface px-5 py-4 hover:border-ink-3">
            <span className="flex items-center gap-1.5 text-[13px] text-ink-3"><ArrowLeft size={14} aria-hidden />Previous</span>
            <span className="mt-1 font-semibold text-ink group-hover:text-link">{prev.title}</span>
          </Link>
        ) : <span className="hidden sm:block" />}
        {next && (
          <Link href={next.href} rel="next" className="group flex min-h-[76px] flex-col justify-center rounded-lg border border-primary bg-primary px-5 py-4 text-right text-on-primary hover:bg-primary-hover hover:border-primary-hover sm:items-end">
            <span className="flex items-center justify-end gap-1.5 text-[13px] text-on-primary/80">Next<ArrowRight size={14} aria-hidden /></span>
            <span className="mt-1 font-semibold">{next.title}</span>
          </Link>
        )}
      </div>
    </nav>
  );
}

/** Page title and subtitle in the Overview's style. The section number is printed once, in the kicker. */
export function ViewHeader({ n, section, title, subtitle }: { n?: string; section?: string; title: string; subtitle?: string }) {
  return (
    <header className="overview-header ca-header">
      {n && (
        <p className="ca-kicker">
          <span className="num">{n}</span>
          <span>{section}</span>
        </p>
      )}
      <h1 className="display">{title}</h1>
      {subtitle && <p className="overview-subtitle ca-lede">{subtitle}</p>}
    </header>
  );
}

export function Walkthrough() {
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

export function Card({ c }: { c: Competitor }) {
  const rows: [string, string, boolean?][] = [
    ["What it does", c.does],
    ["Who it is for", c.who],
    ["How integrations get built", c.built],
    ["Gap against CloudEagle's need", c.gap, true],
  ];
  const shots = shotsFor(c.id);
  const cover = shots.length ? (c.coverFile ? shots.find((s) => s.file === c.coverFile) ?? coverShot(c.id, shots) : coverShot(c.id, shots)) : null;
  const video = JOURNEY_VIDEOS[c.id];
  return (
    <article id={c.id} className="ca-card scroll-mt-24" aria-label={`${c.name}: summary`}>
      <header className="ca-card-head">
        <div className="ca-card-id">
          <span className="ca-card-cat">{c.category}</span>
          <p className="ca-card-product">{c.product}</p>
        </div>
        <p className="ca-stat">
          <span className="ca-stat-v">{c.stat.value}</span>
          <span className="ca-stat-l">{c.stat.label}</span>
        </p>
      </header>
      <figure className="ca-card-fig">
        {c.imgKey && IMG[c.imgKey] ? (
          <ZoomShot k={c.imgKey} alt={c.imgAlt} caption={`${c.name}: ${c.imgCaption}`} sizes={CARD_SIZES} className="ca-card-shot" {...IMG[c.imgKey]} />
        ) : cover ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={cover.thumb} srcSet={`${cover.thumb} ${cover.tw}w, ${cover.src} ${cover.w}w`} sizes={CARD_SIZES} width={cover.tw} height={cover.th} alt={c.imgAlt} loading="lazy" decoding="async" className="ca-cover" />
        ) : null}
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
      {video && (
        <section className="ca-evidence" aria-labelledby={`${c.id}-recording`}>
          <h2 id={`${c.id}-recording`}>Walkthrough recording</h2>
          <p className="ca-note">Screen recording from the free-tier trial on 1 December 2026. No audio. No payment details were entered.</p>
          <Video slug={c.id} title={c.name} duration={video.duration} partial={video.partial} />
        </section>
      )}
      {shots.length > 0 && (
        <section className="ca-evidence" aria-labelledby={`${c.id}-journey`}>
          <h2 id={`${c.id}-journey`}>User journey</h2>
          <p className="ca-note">{shots.length} screens from the free-tier trial on 1 December 2026, in order. Select a frame to open it full size.</p>
          <Gallery shots={shots} label={`${c.name} user journey`} initial={6} />
        </section>
      )}
    </article>
  );
}

/** The 2.2 index: one tile per product, each opening its own view. */
export function ProductTiles() {
  return (
    <>
      <ul className="ca-tiles ca-tiles-products">
        {COMPETITORS.map((c) => {
          const video = JOURNEY_VIDEOS[c.id];
          return (
          <li key={c.id} className={c.id === "cloudeagle" ? "ca-tile-us" : undefined}>
            <Link href={caProductHref(c.id)} className="ca-tile">
              <span className="ca-card-cat">{c.category}</span>
              <span className="ca-tile-title">{c.name}</span>
              <span className="ca-tile-line">{c.product}</span>
              <span className="ca-tile-stat">
                <span className="ca-stat-v">{c.stat.value}</span>
                <span className="ca-stat-l">{c.stat.label}</span>
              </span>
              {video && (
                <span className="ca-tile-media">{shotsFor(c.id).length} screens · {video.duration} recording{video.partial ? " (partial)" : ""}</span>
              )}
              <span className="ca-tile-go">Open <ArrowRight size={14} aria-hidden="true" /></span>
            </Link>
          </li>
          );
        })}
      </ul>
      <p className="ca-note ca-foot">{FACTS_NOTE}</p>
    </>
  );
}

/** The section landing: three tiles, one per subsection. */
export function SectionTiles() {
  const tiles = [
    { n: "2.1", href: CA_WALKTHROUGH_HREF, title: "Hands-on walkthrough", line: "What I actually did in each product on its free tier, step by step." },
    { n: "2.2", href: CA_COMPETITORS_HREF, title: "Competitor by competitor", line: "Nine products, one view each: what it does, who it is for, how integrations get built, the gap, and, where I had a trial, the recording and full user journey." },
    { n: "2.3", href: CA_GAP_HREF, title: "Conclusion: the gap", line: "What none of them offers." },
  ];
  return (
    <ul className="ca-tiles">
      {tiles.map((t) => (
        <li key={t.n}>
          <Link href={t.href} className="ca-tile">
            <span className="ca-tile-n num">{t.n}</span>
            <span className="ca-tile-title">{t.title}</span>
            <span className="ca-tile-line">{t.line}</span>
            <span className="ca-tile-go">Open <ArrowRight size={14} aria-hidden="true" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Gap() {
  return (
    <>
      <p className="overview-takeaway ca-statement">
        <span className="overview-kicker">The gap</span>
        <span className="overview-takeaway-text">{GAP_STATEMENT}</span>
      </p>

      <div className="ca-matrix" role="region" aria-label="Who does what">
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

      <div className="ca-matrix-cards">
        {MATRIX_ROWS.map((r) => (
          <section key={r.label} className="ca-matrix-card" aria-label={r.label}>
            <h3>{r.label}</h3>
            <dl>
              {MATRIX_COLS.map((c, i) => (
                <div key={c}>
                  <dt>{c}</dt>
                  <dd className={r.cells[i].yes ? "ca-yes" : "ca-no"}>{r.cells[i].v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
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


export { PAGE_SUBTITLE, PAGE_TITLE };
