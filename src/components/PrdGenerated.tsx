import { CALENDLY_DOCS_URL, GENERATED_INTRO, GEN_SECTIONS } from "@/lib/prd-generated";

export default function PrdGenerated() {
  return (
    <div className="prd-generated">
      <p className="prd-gen-intro">
        {GENERATED_INTRO}{" "}
        <a href={CALENDLY_DOCS_URL} target="_blank" rel="noreferrer" className="prd-prod">
          Calendly API docs
        </a>
        .
      </p>
      {GEN_SECTIONS.map((sec) => (
        <section key={sec.id} id={sec.id} aria-labelledby={`${sec.id}-h`} className="prd-section scroll-mt-24">
          <header className="prd-head">
            <p className="ca-kicker"><span className="num">Section {sec.n}</span></p>
            <h2 id={`${sec.id}-h`} className="display">{sec.title}</h2>
            <p className="prd-lede">{sec.lead}</p>
          </header>
          {sec.subs.map((sub) => (
            <div key={sub.id} id={sub.id} className="prd-gen-block scroll-mt-24">
              <h3 className="prd-h3 prd-sub">
                <span className="num prd-sub-n">{sub.n}</span>
                <span>{sub.title}</span>
              </h3>
              <p className="prd-gen-body">{sub.body}</p>
            </div>
          ))}
          <div id={sec.n === 5 ? "auth-example" : sec.n === 6 ? "usage-example" : sec.n === 7 ? "errors-example" : sec.n === 8 ? "pagination-example" : "logging-example"} className="prd-gen-block scroll-mt-24">
            <h3 className="prd-h3 prd-sub">
              <span className="num prd-sub-n">{sec.n}.5</span>
              <span>Example</span>
            </h3>
            <p className="ca-note prd-note">{sec.codeCaption}</p>
            <pre className="prd-code"><code>{sec.code}</code></pre>
          </div>
        </section>
      ))}
    </div>
  );
}
