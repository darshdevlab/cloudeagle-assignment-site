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
  EXISTING_SOLUTION_FLOW,
  EXISTING_TITLE,
  OVERVIEW_POINTS,
  type OverviewPoint,
} from "@/lib/overview";

function AskLabel({ children }: { children: string }) {
  return <p className="overview-kicker">{children}</p>;
}

function IntroAsk() {
  return (
    <>
      <AskLabel>What the brief asks</AskLabel>
      <p className="overview-copy">{BRIEF_INTRODUCTION}</p>
    </>
  );
}

function IntroGot() {
  return (
    <>
      <AskLabel>What we understood</AskLabel>
      <p className="overview-understood-title">{EXISTING_TITLE}</p>
    </>
  );
}

function GenerateAsk() {
  return (
    <>
      <AskLabel>What the brief asks</AskLabel>
      <p className="overview-copy">{BRIEF_DETAILS}</p>
      <p className="overview-copy">
        E.g. I can point to calendly API doc{" "}
        <a href={CALENDLY_DOC_URL} target="_blank" rel="noopener noreferrer">
          {CALENDLY_DOC_URL}
        </a>
      </p>
      <p className="overview-copy">And then ask it to generate the code to get:</p>
      <ol className="overview-inventory">
        {BRIEF_GENERATE.map((item, i) => (
          <li key={item}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function GenerateGot() {
  return (
    <>
      <AskLabel>What we understood</AskLabel>
      <p className="overview-copy">{EXISTING_LEDE}</p>
      <ol className="overview-flow">
        {EXISTING_FLOW.map((s, i) => (
          <li key={s.t} className={"gate" in s && s.gate ? "is-gate" : undefined}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3>
                {s.t}
                {"gate" in s && s.gate && (
                  <span className="overview-gate">
                    <span className="overview-gate-dot" aria-hidden />
                    Human gate
                  </span>
                )}
              </h3>
              <p>{s.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

function LookAsk() {
  return (
    <>
      <AskLabel>What the brief asks</AskLabel>
      <p className="overview-copy">Can you generate the figma on how this will look?</p>
    </>
  );
}

function LookGot() {
  return (
    <>
      <AskLabel>What we understood</AskLabel>
      <p className="overview-copy">
        {EXISTING_SOLUTION_FLOW}. {EXISTING_DESIGN_BLURB}
      </p>
      <ol className="overview-screens">
        {EXISTING_FLOW.map((s, i) => (
          <li key={s.t}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <span>{s.t}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function SafeguardsAsk() {
  return (
    <>
      <AskLabel>What the brief asks</AskLabel>
      <p className="overview-copy">
        What are some of the safe guards one needs to put in here - essentially we are asking customers to be developers - so should we ask them to run it on a sandbox first and then run on prod
      </p>
    </>
  );
}

function SafeguardsGot() {
  return (
    <>
      <AskLabel>What we understood</AskLabel>
      <p className="overview-copy">{EXISTING_SAFEGUARDS_BLURB}</p>
      <p className="overview-copy">
        A human reviews the mapping and the code, it runs in a sandbox, then it is promoted to production and monitored for doc drift, with a kill switch.
      </p>
    </>
  );
}

function PrototypeAsk() {
  return (
    <>
      <AskLabel>What the brief asks</AskLabel>
      <p className="overview-copy">Can you create a prototype - what AI model will you use?</p>
    </>
  );
}

function PrototypeGot() {
  return (
    <>
      <AskLabel>What we understood</AskLabel>
      <p className="overview-copy">{EXISTING_LEDE.split(".")[0]}.</p>
      <p className="overview-copy">{EXISTING_ARCHITECTURE_BLURB}</p>
    </>
  );
}

function PointBody({ point }: { point: OverviewPoint }) {
  switch (point.kind) {
    case "intro":
      return (
        <>
          <div className="overview-ask"><IntroAsk /></div>
          <div className="overview-got"><IntroGot /></div>
        </>
      );
    case "generate":
      return (
        <>
          <div className="overview-ask"><GenerateAsk /></div>
          <div className="overview-got"><GenerateGot /></div>
        </>
      );
    case "look":
      return (
        <>
          <div className="overview-ask"><LookAsk /></div>
          <div className="overview-got"><LookGot /></div>
        </>
      );
    case "safeguards":
      return (
        <>
          <div className="overview-ask"><SafeguardsAsk /></div>
          <div className="overview-got"><SafeguardsGot /></div>
        </>
      );
    case "prototype":
      return (
        <>
          <div className="overview-ask"><PrototypeAsk /></div>
          <div className="overview-got"><PrototypeGot /></div>
        </>
      );
  }
}

export default function OverviewBreakdown() {
  return (
    <ol className="overview-points">
      {OVERVIEW_POINTS.map((point) => (
        <li key={point.id} id={point.id} className="overview-point scroll-mt-24">
          <header className="overview-point-head">
            <span className="num overview-point-n">{point.n}</span>
            <h2>{point.title}</h2>
          </header>
          <div className="overview-split">
            <PointBody point={point} />
          </div>
        </li>
      ))}
    </ol>
  );
}

export function OverviewHeader() {
  return (
    <header className="overview-header">
      <p className="eyebrow">{BRIEF_TITLE}</p>
      <h1 className="display">Assignment Overview</h1>
      <p className="overview-lede">{BRIEF_INTRODUCTION}</p>
    </header>
  );
}
