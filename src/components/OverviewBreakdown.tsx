import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  Code,
  FlaskConical,
  Layers,
  ListChecks,
  Lock,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import {
  ASSIGNMENT_DOC_URL,
  BRIEF_DETAILS,
  BRIEF_GENERATE,
  BRIEF_INTRODUCTION,
  CALENDLY_DOC_URL,
  DELIVERABLES,
  EXISTING_ARCHITECTURE_BLURB,
  EXISTING_SAFEGUARDS_BLURB,
  UNDERSTOOD_INTRO,
  UNDERSTOOD_PLATFORM,
  visiblePoints,
  type OverviewPoint,
} from "@/lib/overview";
import { SHOW_EXTRA_POINTS } from "@/lib/site-flags";

const STROKE = 1.75;

const ICONS: Record<OverviewPoint["kind"], LucideIcon> = {
  intro: Layers,
  platform: Code,
  deliverables: ListChecks,
  safeguards: ShieldCheck,
  prototype: FlaskConical,
};

/** Every point and sub-item reads: What I understood, then The brief (CloudEagle's own words). */
function Understood({ children }: { children: ReactNode }) {
  return (
    <p className="overview-takeaway">
      <span className="overview-kicker">What I understood</span>
      <span className="overview-takeaway-text">{children}</span>
    </p>
  );
}

function Brief({ children }: { children: ReactNode }) {
  return (
    <div className="overview-brief">
      <span className="overview-kicker">The brief</span>
      <div className="overview-brief-body">{children}</div>
    </div>
  );
}

function Subtitle({ children }: { children: ReactNode }) {
  return <p className="overview-subtitle">{children}</p>;
}

/* ---- Legacy points 04 and 05: kept, hidden behind SHOW_EXTRA_POINTS ---- */
const SAFEGUARD_ITEMS = [
  { t: "Sandbox first", icon: ShieldCheck },
  { t: "Human gates", icon: Check },
  { t: "Secrets", icon: Lock },
  { t: "Audit", icon: Check },
  { t: "Kill switch", icon: Check },
] as const;

function ExtraPoint({ point }: { point: OverviewPoint }) {
  if (point.kind === "safeguards") {
    return (
      <>
        <Understood>{EXISTING_SAFEGUARDS_BLURB}</Understood>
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
      </>
    );
  }
  return <Understood>{EXISTING_ARCHITECTURE_BLURB}</Understood>;
}

function PointBody({ point }: { point: OverviewPoint }) {
  switch (point.kind) {
    case "intro":
      return (
        <>
          <Understood>{UNDERSTOOD_INTRO}</Understood>
          <Brief>
            <p>{BRIEF_INTRODUCTION}</p>
          </Brief>
        </>
      );
    case "platform":
      return (
        <>
          <Understood>{UNDERSTOOD_PLATFORM}</Understood>
          <Brief>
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
          </Brief>
        </>
      );
    case "deliverables":
      return (
        <ol className="overview-subs">
          {DELIVERABLES.map((d) => (
            <li key={d.id} id={d.id} className="overview-sub scroll-mt-24">
              <h3>
                <span className="overview-sub-n">{d.n}</span>
                {d.title}
              </h3>
              <Understood>{d.understood}</Understood>
              <Brief>
                <p>{d.brief}</p>
              </Brief>
            </li>
          ))}
        </ol>
      );
    default:
      return <ExtraPoint point={point} />;
  }
}

export default function OverviewBreakdown() {
  const points = visiblePoints(SHOW_EXTRA_POINTS);
  return (
    <ol className="overview-points">
      {points.map((point, i) => {
        const Icon = ICONS[point.kind];
        const last = i === points.length - 1;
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
              {point.subtitle && <Subtitle>{point.subtitle}</Subtitle>}
              <PointBody point={point} />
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
      <h1 className="display">Assignment Overview</h1>
      <p className="overview-doc">
        <a className="overview-doc-link" href={ASSIGNMENT_DOC_URL} target="_blank" rel="noopener noreferrer">
          Assignment
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
          <span className="sr-only"> (opens the brief in a new tab)</span>
        </a>
      </p>
    </header>
  );
}
