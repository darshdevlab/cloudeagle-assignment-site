import type { ReactNode } from "react";
import {
  AppWindow,
  Check,
  ChevronRight,
  Code,
  Database,
  FlaskConical,
  Gauge,
  Key,
  Layers,
  Lock,
  Plug,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import {
  BRIEF_DETAILS,
  BRIEF_GENERATE,
  BRIEF_INTRODUCTION,
  BRIEF_TITLE,
  CALENDLY_DOC_URL,
  EXISTING_ARCHITECTURE_BLURB,
  EXISTING_DESIGN_BLURB,
  EXISTING_FLOW,
  EXISTING_LEDE,
  EXISTING_SAFEGUARDS_BLURB,
  OVERVIEW_LEDE,
  EXISTING_SOLUTION_FLOW,
  EXISTING_TITLE,
  OVERVIEW_POINTS,
  type OverviewPoint,
} from "@/lib/overview";

const STROKE = 1.75;

const ICONS: Record<OverviewPoint["kind"], LucideIcon> = {
  intro: Layers,
  generate: Code,
  look: AppWindow,
  safeguards: ShieldCheck,
  prototype: FlaskConical,
};

/** Condensed from the existing seven-step flow; Human gate only where that flow already marks a gate. */
const GEN_CHIPS = [
  { t: "Docs", full: "Connect docs", gate: false },
  { t: "Map", full: "Parse + mapping review", gate: true },
  { t: "Review", full: "Code review / diff", gate: true },
  { t: "Sandbox", full: "Sandbox test", gate: false },
  { t: "Prod", full: "Promote to prod", gate: true },
] as const;

const SAFEGUARD_ITEMS = [
  { t: "Sandbox first", icon: ShieldCheck },
  { t: "Human gates", icon: Check },
  { t: "Secrets", icon: Lock },
  { t: "Audit", icon: Check },
  { t: "Kill switch", icon: Check },
] as const;

function Takeaway({ children }: { children: ReactNode }) {
  return (
    <p className="overview-takeaway">
      <span className="overview-kicker">What we understood</span>
      <span className="overview-takeaway-text">{children}</span>
    </p>
  );
}

function BriefMore({ children }: { children: ReactNode }) {
  return (
    <details className="overview-more">
      <summary>The brief, in full</summary>
      <div className="overview-more-body">{children}</div>
    </details>
  );
}

const TODAY_PARTS = [
  { t: "APIs", Icon: Plug },
  { t: "authentication model", Icon: Key },
  { t: "rate limits", Icon: Gauge },
  { t: "data structures", Icon: Database },
] as const;

function IntroVisual() {
  return (
    <div className="overview-visual overview-today">
      <p className="overview-kicker">each application has its own</p>
      <ul>
        {TODAY_PARTS.map(({ t, Icon }) => (
          <li key={t}>
            <Icon size={16} strokeWidth={STROKE} aria-hidden />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GenerateVisual() {
  return (
    <div className="overview-visual overview-flow">
      <ol className="overview-chips" aria-label="Docs to production flow" aria-describedby="overview-gate-legend">
        {GEN_CHIPS.map((c, i) => (
          <li key={c.t} className={c.gate ? "is-gate" : undefined}>
            {i > 0 && (
              <span className="overview-chip-arrow" aria-hidden>
                <ChevronRight size={16} strokeWidth={2.25} />
              </span>
            )}
            <span className="overview-chip">
              {c.gate && <Lock size={13} strokeWidth={STROKE} className="overview-chip-lock" aria-hidden />}
              <span className="overview-chip-label">{c.t}</span>
            </span>
          </li>
        ))}
      </ol>
      <p id="overview-gate-legend" className="overview-chip-legend">
        <Lock size={13} strokeWidth={STROKE} aria-hidden />
        human gate
      </p>
    </div>
  );
}

function LookVisual() {
  return (
    <div className="overview-visual overview-mock" aria-label="A compact layout of the seven-screen flow, starting at Connect docs.">
      <div className="overview-mock-bar">
        <span className="overview-mock-dots" aria-hidden>
          <span /><span /><span />
        </span>
        <span className="overview-mock-title">Connect docs</span>
      </div>
      <div className="overview-mock-body">
        <p className="overview-kicker">API docs URL</p>
        <p className="overview-mock-field">{CALENDLY_DOC_URL.replace("https://", "")}</p>
        <ol className="overview-mock-steps">
          {EXISTING_FLOW.map((s, i) => (
            <li key={s.t}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <span>{s.t}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function SafeguardsVisual() {
  return (
    <ul className="overview-visual overview-checks">
      {SAFEGUARD_ITEMS.map((s) => {
        const Icon = s.icon;
        return (
          <li key={s.t}>
            <Icon size={16} strokeWidth={STROKE} aria-hidden />
            <span>{s.t}</span>
          </li>
        );
      })}
    </ul>
  );
}

function PrototypeVisual() {
  return (
    <div className="overview-visual overview-tiles">
      <div>
        <p className="overview-kicker">Prototype</p>
        <p>Paste any app’s API docs, with Calendly as the prototype.</p>
      </div>
      <div>
        <p className="overview-kicker">Model</p>
        <p>{EXISTING_ARCHITECTURE_BLURB}</p>
      </div>
    </div>
  );
}

function PointVisual({ kind }: { kind: OverviewPoint["kind"] }) {
  switch (kind) {
    case "intro":
      return <IntroVisual />;
    case "generate":
      return <GenerateVisual />;
    case "look":
      return <LookVisual />;
    case "safeguards":
      return <SafeguardsVisual />;
    case "prototype":
      return <PrototypeVisual />;
  }
}

function PointCopy({ point }: { point: OverviewPoint }) {
  switch (point.kind) {
    case "intro":
      return (
        <>
          <blockquote className="overview-quote">
            “CloudEagle wants to dramatically simplify how customers integrate with SaaS applications.”
          </blockquote>
          <Takeaway>{EXISTING_TITLE}</Takeaway>
          <PointVisual kind={point.kind} />
          <BriefMore>
            <p>{BRIEF_INTRODUCTION}</p>
          </BriefMore>
        </>
      );
    case "generate":
      return (
        <>
          <blockquote className="overview-quote">“{BRIEF_DETAILS}”</blockquote>
          <Takeaway>Paste any app’s API docs, with Calendly as the prototype.</Takeaway>
          <PointVisual kind={point.kind} />
          <BriefMore>
            <p>{BRIEF_DETAILS}</p>
            <p>
              E.g. I can point to calendly API doc{" "}
              <a href={CALENDLY_DOC_URL} target="_blank" rel="noopener noreferrer">
                {CALENDLY_DOC_URL}
              </a>
            </p>
            <p>And then ask it to generate the code to get:</p>
            <ul>
              {BRIEF_GENERATE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="overview-more-note">{EXISTING_LEDE}</p>
          </BriefMore>
        </>
      );
    case "look":
      return (
        <>
          <blockquote className="overview-quote">“Can you generate the figma on how this will look?”</blockquote>
          <Takeaway>
            {EXISTING_SOLUTION_FLOW}. {EXISTING_DESIGN_BLURB}
          </Takeaway>
          <PointVisual kind={point.kind} />
          <BriefMore>
            <p>Can you generate the figma on how this will look?</p>
          </BriefMore>
        </>
      );
    case "safeguards":
      return (
        <>
          <blockquote className="overview-quote">
            “should we ask them to run it on a sandbox first and then run on prod”
          </blockquote>
          <Takeaway>{EXISTING_SAFEGUARDS_BLURB}</Takeaway>
          <PointVisual kind={point.kind} />
          <BriefMore>
            <p>
              What are some of the safe guards one needs to put in here - essentially we are asking customers to be developers - so should we ask them to run it on a sandbox first and then run on prod
            </p>
            <p className="overview-more-note">
              A human reviews the mapping and the code, it runs in a sandbox, then it is promoted to production and monitored for doc drift, with a kill switch.
            </p>
          </BriefMore>
        </>
      );
    case "prototype":
      return (
        <>
          <blockquote className="overview-quote">“Can you create a prototype - what AI model will you use?”</blockquote>
          <Takeaway>Paste any app’s API docs, with Calendly as the prototype.</Takeaway>
          <PointVisual kind={point.kind} />
          <BriefMore>
            <p>Can you create a prototype - what AI model will you use?</p>
            <p className="overview-more-note">{EXISTING_ARCHITECTURE_BLURB}</p>
          </BriefMore>
        </>
      );
  }
}

export default function OverviewBreakdown() {
  return (
    <ol className="overview-points">
      {OVERVIEW_POINTS.map((point, i) => {
        const Icon = ICONS[point.kind];
        const last = i === OVERVIEW_POINTS.length - 1;
        return (
          <li key={point.id} id={point.id} className="overview-point scroll-mt-24">
            <div className="overview-rail" aria-hidden="true" {...(i === 0 ? { "data-tour": "step-rail" } : {})}>
              <span className="overview-rail-node">
                <span className="num">{point.n}</span>
                <Icon size={16} strokeWidth={STROKE} />
              </span>
              {!last && <span className="overview-rail-line" />}
            </div>
            <div className="overview-point-body">
              <h2>
                <span className="sr-only">{point.n} </span>
                {point.title}
              </h2>
              <PointCopy point={point} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function OverviewHeader() {
  return (
    <header className="overview-header">
      <p className="eyebrow">{BRIEF_TITLE}</p>
      <h1 className="display">Assignment Overview</h1>
      <p className="overview-lede">
        {OVERVIEW_LEDE}
      </p>
    </header>
  );
}
