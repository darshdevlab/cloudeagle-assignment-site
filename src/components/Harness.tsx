import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FlowFigure from "@/components/FlowFigure";
import { getFlowImage } from "@/lib/flow-images";
import { SOLUTION_FLOWS } from "@/lib/prd-solution";
import {
  AGENT_PAGES,
  CONNECTIONS,
  GUARDRAILS,
  KIND_LABEL,
  MCP_STATEMENT,
  MODEL_TOOL_STATEMENT,
  PROFILES,
  ROLE_LABEL,
  SAFEGUARD_PAGES,
  SHARED_PIPELINE_PROMPT,
  STATUS_LABEL,
  WORKFLOW_PAGES,
  guardrailCounts,
  type DeepMeta,
  type Guardrail,
  type Profile,
} from "@/lib/harness";
import { DELIV_AGENTS_HREF, DELIV_AI_HREF, DELIV_PROMPTS_HREF, DELIV_SAFEGUARDS_HREF } from "@/lib/site-flags";

const NEST_ARMY_URL = "https://nest.darshdave.com/army";

function Tiles({ pages }: { pages: DeepMeta[] }) {
  return (
    <ul className="ca-tiles ca-tiles-products">
      {pages.map((t) => (
        <li key={t.href}>
          <Link href={t.href} className="ca-tile">
            <span className="ca-tile-n num">{t.n}</span>
            <span className="ca-tile-title">{t.title}</span>
            <span className="ca-tile-line">{t.tileLine}</span>
            <span className="ca-tile-go">Open <ArrowRight size={14} aria-hidden="true" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Back({ href, label }: { href: string; label: string }) {
  return (
    <p className="ca-note ca-foot">
      <Link className="ca-back" href={href}>{label}</Link>
    </p>
  );
}

function Pill({ status }: { status: Guardrail["status"] }) {
  return <span className={`hn-pill hn-pill-${status}`}>{STATUS_LABEL[status]}</span>;
}

function Block({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="hn-block" aria-labelledby={id ? `${id}-h` : undefined}>
      <h2 id={id ? `${id}-h` : undefined} className="hn-h">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="hn-list">
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

function Prompt({ text, label }: { text: string; label: string }) {
  return (
    <pre className="hn-prompt" tabIndex={0} aria-label={label}>
      <code>{text}</code>
    </pre>
  );
}

function Table({ head, rows, label }: { head: string[]; rows: React.ReactNode[][]; label: string }) {
  return (
    <div className="hn-table-wrap" role="region" aria-label={label}>
      <table className="hn-table">
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => <td key={j} data-label={head[j]}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const short = (m: string) => m.replace(/^[^/]+\//, "");
const fallbackText = (p: Profile) => {
  if (p.liveRole === "code") return "Not applicable, no model call on Live";
  const chain = p.liveChain.slice(1).map(short);
  return chain.length ? chain.join(", then ") : "None on Live";
};

/* ---------------------------------------------------------------- 4.2.1 */

export function AgentsIndexView() {
  const liveSum = ["doc-reader", "architect", "developer"].reduce((a, id) => a + PROFILES.find((p) => p.id === id)!.budgetUsd, 0);
  const total = PROFILES.reduce((a, p) => a + p.budgetUsd, 0);
  return (
    <>
      <p className="prd-lede">
        Nest has eight roles. On a Live run, three of them are model agents (Doc Reader, Architect and Developer), one uses a model only to word chat replies (Orchestrator), and four are plain code that does one job the same way every time (Tester, QA, DevOps and Monitor). That is deliberate: a model is used where judgement on unstructured input is needed, and code decides everything that has to be certain.
      </p>
      <p className="hn-source">
        Everything on these pages is read from the Nest code (<code>packages/agents/src/profiles.ts</code>, the same file that drives the Agents screen in Nest at <a href={NEST_ARMY_URL} target="_blank" rel="noreferrer">nest.darshdave.com/army</a>). The prompts are the exact constants the runtime sends. Where the code does not do something, the page says so.
      </p>

      <Block id="roster" title="The roster">
        <Table
          label="Agents, models and fallbacks"
          head={["Agent", "Model", "Fallbacks used on Live", "On a Live run", "Plan budget"]}
          rows={PROFILES.map((p, i) => [
            <Link key="a" href={AGENT_PAGES[i].href}>{p.name}</Link>,
            <code key="m">{p.model}</code>,
            fallbackText(p),
            ROLE_LABEL[p.liveRole],
            `$${p.budgetUsd.toFixed(2)}`,
          ])}
        />
        <p className="hn-note">
          Developer escalates to <code>openai/gpt-6.1-terra</code> from the second repair attempt. Each agent also has a longer roster fallback list (including free models), shown on its own page. Plan budgets are estimates that add up to ${total.toFixed(2)} for the full pipeline. A Live run only spends on the three model agents (Doc Reader, Architect and Developer), whose plan budgets add up to ${liveSum.toFixed(2)} against a Live cap of the lower of the Settings cap (default $2.50) and the safety ceiling (default $5), plus the Orchestrator&apos;s chat wording.
        </p>
      </Block>

      <Block id="why" title="Why these models">
        <ul className="hn-cards">
          <li>
            <h3>Cheap and fast for reading</h3>
            <p>Doc Reader turns pages of docs into a typed spec. It is a summarising job with a narrow output, so it runs on <code>anthropic/claude-haiku-5.5</code>, the smallest model in the roster, at a plan budget of $0.08.</p>
          </li>
          <li>
            <h3>A strong writer for the design</h3>
            <p>Architect writes the technical requirements, high-level design, low-level design and the plan. Mistakes here cost the most downstream, so it gets <code>openai/gpt-6.2-sol</code> and the largest planned share outside the Developer ($0.48).</p>
          </li>
          <li>
            <h3>A code specialist that is cheap to repeat</h3>
            <p>Developer writes four files and may rewrite them up to five times, so it runs on <code>qwen/qwen3-coder</code>, which costs far less per attempt than a frontier model. If the cheap attempts do not pass, it escalates to <code>openai/gpt-6.1-terra</code> from the second repair.</p>
          </li>
          <li>
            <h3>Code, not a model, for the checks</h3>
            <p>Tester, QA, DevOps and Monitor are deterministic on Live. A pass or fail from a compiler, a test runner or a firewall is more trustworthy than a model opinion, and it costs nothing.</p>
          </li>
        </ul>
      </Block>

      <Block id="choice" title="Model choice, in short">
        <List items={[
          "Different model families for the writer and the reviewers. The roster puts Developer on Qwen, Tester on OpenAI and QA on Google so one model's blind spot is not repeated at every check. On Live, Tester and QA are code, so the cross-family review applies on the Gateway pipeline path only. That is stated on each agent page.",
          "Every model call goes through OpenRouter with a fallback chain, so one provider outage does not stop a run. If every model in a chain fails, the run stops with the error and what it cost, and asks a person.",
          "Cost is capped in code, not by hope. A Live run stops at the lower of the Settings spend cap (default $2.50) and the safety ceiling (default $5). The Gateway pipeline has a $5 hard stop and a $2.50 review line. Repairs are capped at 3 in the contract stage and 5 in the live-read stage.",
          "Temperature is 0.1 and every call sends a title header to OpenRouter. Models are stateless: nothing carries over from one call to the next except what the code puts into the next prompt.",
          "The estimate in the early design work was about $3.60 per Calendly run on quality models and about $1.45 on a lean mix. The model mix has changed since. The repo's current estimate is about $1.96 per full run (about $1.30 with prompt caching). Real spend is recorded per call in the run record, and the Agents screen in Nest shows it.",
        ]} />
      </Block>

      <Block id="agents" title="Open an agent">
        <p className="hn-note">Each page shows the model and why, where it runs, exactly what it can and cannot touch, its rules, its tools, how it keeps context, how it decides, its guardrails, and its full system prompt.</p>
        <Tiles pages={AGENT_PAGES} />
      </Block>
      <Back href={DELIV_AI_HREF} label="All of AI Integration" />
    </>
  );
}

function ChainList({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="hn-chain">
      <p className="hn-k">{title}</p>
      <ol>
        {items.map((m) => <li key={m}><code>{m}</code></li>)}
      </ol>
    </div>
  );
}

export function AgentView({ id }: { id: string }) {
  const p = PROFILES.find((x) => x.id === id);
  if (!p) return null;
  const guards = GUARDRAILS.filter((g) => p.guardrails.includes(g.id));
  return (
    <>
      <p className="prd-lede">{p.summary}</p>
      <ul className="hn-facts" aria-label={`${p.name} at a glance`}>
        <li><span className="hn-k">Model</span><code>{p.model}</code></li>
        <li><span className="hn-k">On a Live run</span>{ROLE_LABEL[p.liveRole]}</li>
        <li><span className="hn-k">Plan budget</span>${p.budgetUsd.toFixed(2)} per run (estimate)</li>
        <li><span className="hn-k">Tools</span>{p.tools.length ? `${p.tools.length}, listed below` : "None"}</li>
      </ul>

      <Block id="model" title="Model and why">
        <p>{p.why}</p>
        <p className="hn-note">{p.fit}</p>
        <div className="hn-chains">
          <ChainList title="Chain used on a Live run" items={p.liveChain} />
          <ChainList title="Roster fallbacks" items={p.rosterFallbacks} />
          {p.escalation ? <ChainList title="Escalation" items={[p.escalation]} /> : null}
        </div>
      </Block>

      <Block id="runs" title="Where it runs">
        <List items={p.runsIn} />
      </Block>

      <Block id="access" title="Access">
        <div className="hn-two">
          <div>
            <h3 className="hn-h3">Has</h3>
            <List items={p.canDo} />
          </div>
          <div>
            <h3 className="hn-h3">Does not have</h3>
            <List items={p.cannotDo} />
          </div>
        </div>
        <h3 className="hn-h3">Connections</h3>
        <List items={p.connections} />
      </Block>

      <Block id="tools" title="Tools">
        {p.tools.length ? (
          <Table
            label={`${p.name} tools`}
            head={["Tool", "What it does", "Access", "Kind"]}
            rows={p.tools.map((t) => [
              <code key="n">{t.name}</code>,
              <span key="d">{t.does}<span className="hn-sub">{t.note}</span></span>,
              t.access === "write" ? "Write" : "Read",
              KIND_LABEL[t.kind],
            ])}
          />
        ) : (
          <p>This agent has no tools.</p>
        )}
        <p className="hn-note">{MODEL_TOOL_STATEMENT} {MCP_STATEMENT}</p>
      </Block>

      <Block id="rules" title="Rules">
        <List items={p.rules} />
      </Block>

      <Block id="context" title="How it keeps context and memory">
        <dl className="hn-dl">
          <dt>What it receives</dt>
          <dd>{p.context.receives}</dd>
          <dt>What it keeps</dt>
          <dd>{p.context.keeps}</dd>
          <dt>Memory</dt>
          <dd>{p.context.memory}</dd>
        </dl>
      </Block>

      <Block id="decisions" title="How it decides">
        <List items={p.decisions} />
      </Block>

      <Block id="guardrails" title="Guardrails that apply">
        <ul className="hn-guard-list">
          {guards.map((g) => (
            <li key={g.id}>
              <div className="hn-guard-top"><strong>{g.name}</strong><Pill status={g.status} /></div>
              <p>{g.prevents}</p>
              <p className="hn-sub">Enforced by {g.enforcedBy}. {g.where}</p>
            </li>
          ))}
        </ul>
        <p className="hn-note"><Link href={`${DELIV_SAFEGUARDS_HREF}/guardrails`}>Open the full guardrail catalogue</Link></p>
      </Block>

      <Block id="prompt" title={p.prompt.kind === "system" ? "System prompt, verbatim from the code" : "System prompt"}>
        {p.prompt.kind === "system" ? (
          <>
            <Prompt text={p.prompt.text} label={`${p.name} system prompt`} />
            <p className="hn-sub">Source: <code>{p.prompt.source}</code>. {p.prompt.note}</p>
          </>
        ) : (
          <p>{p.prompt.note}</p>
        )}
      </Block>
      <Back href={DELIV_AGENTS_HREF} label="All agents" />
    </>
  );
}

/* ---------------------------------------------------------------- 4.2.2 */

export function SafeguardsIndexView() {
  const c = guardrailCounts();
  return (
    <>
      <p className="prd-lede">
        CloudEagle asked what safeguards are needed when customers act, in effect, as developers, and whether generated code should run in a sandbox first and then on production. The answer in Nest: yes, sandbox first, and the customer never has to write, host or run code at all. They paste a docs URL and a read-only token, and approve when asked.
      </p>
      <Block id="principles" title="Three principles">
        <ul className="hn-cards">
          <li>
            <h3>Models propose, code decides</h3>
            <p>A model writes a spec, a design or four files. Strict schemas, a compiler, tests, a static review and a firewall decide whether any of it is accepted. A model cannot approve its own work.</p>
          </li>
          <li>
            <h3>No model ever holds a credential</h3>
            <p>The customer token is stored encrypted and attached to outgoing requests by the sandbox firewall. It is never in a prompt, in the sandbox files or in the model output, and the output is scanned for it.</p>
          </li>
          <li>
            <h3>Nothing ships on a model&apos;s say-so</h3>
            <p>A pull request must pass the repository checks and, when the customer chose review, a person approves it. A spend cap, a call cap and an API-only kill switch can stop a run at any point.</p>
          </li>
        </ul>
      </Block>
      <Block id="status" title="How much of this is built">
        <p>
          The catalogue lists {c.total} guardrails. {c.live} are enforced on Live runs today, {c.pipeline} exist in code on the Gateway pipeline path only, and {c.none} are not implemented yet. Each is labelled that way on its page. Nothing is described as enforced unless the code enforces it.
        </p>
      </Block>
      <Block id="pages" title="The four pages">
        <Tiles pages={SAFEGUARD_PAGES} />
      </Block>
      <Back href={DELIV_AI_HREF} label="All of AI Integration" />
    </>
  );
}

export function HarnessView() {
  return (
    <>
      <p className="prd-lede">
        The harness is the code around the models: what they are shown, what they can touch, what is checked afterwards, and when the run stops. Nest has two paths through that code, and this site says which one each claim belongs to.
      </p>
      <Block id="two-paths" title="Two code paths">
        <div className="hn-two">
          <div className="hn-card">
            <h3 className="hn-h3">Live product path</h3>
            <p>Used when an admin starts a run from New integration in Live mode. It reads the docs, writes a spec and a design, writes the four connector files, tests them in a Vercel Sandbox, reads the real API with the customer token, opens a pull request on GitHub and waits for the checks. Doc Reader, Architect and Developer are the only agents that call a model. This is what runs in production.</p>
          </div>
          <div className="hn-card">
            <h3 className="hn-h3">Gateway pipeline</h3>
            <p>The scripted scenario pipeline, with a tool allowlist, a canary, strict schemas, budget caps, gates run through Vercel Workflow, and rollback. It is implemented and covered by tests, but the Live product path does not call it. Guardrails that live only here are labelled &quot;Gateway pipeline only&quot;.</p>
          </div>
        </div>
      </Block>
      <Block id="layers" title="Six layers around every model call">
        <ol className="hn-steps">
          <li><strong>Narrow input.</strong> Each model gets only what it needs for one job: docs text for the Doc Reader, a spec for the Architect, a spec plus design (and failures, on a repair) for the Developer. No tokens, no other runs, no history.</li>
          <li><strong>One job, one output shape.</strong> Every call asks for a single JSON object. The code parses it and rejects anything that does not fit the schema. A model cannot return a command.</li>
          <li><strong>No tools for the models.</strong> {MODEL_TOOL_STATEMENT}</li>
          <li><strong>Deterministic checks on the output.</strong> A static review of the generated files (no write calls, no secrets, a retry, pagination and a readable error), strict TypeScript, unit tests, and a live read that must return at least one real user.</li>
          <li><strong>A sandbox with a firewall.</strong> Generated code runs in a throwaway Vercel Sandbox. The first stage has no vendor network at all. The second allows one host, GET and HEAD only, with the token added by the firewall.</li>
          <li><strong>Limits and a stop.</strong> A spend cap, repair caps, a request time window with a saved run record, an API-only kill switch, and an audit trail of every step and every dollar.</li>
        </ol>
      </Block>
      <Block id="influence" title="What a model can and cannot influence">
        <Table
          label="Model influence"
          head={["A model can", "A model cannot"]}
          rows={[
            ["Write the text of the spec, the design and four files", "Decide whether its own output is accepted"],
            ["Suggest which endpoints return users and usage", "Add a host to the allowlist or open another network route"],
            ["Be asked to repair its files, up to the repair cap", "Raise a cap, skip a stage or resume a stopped run"],
            ["Word a chat reply about the run state", "Change the run state, spend, approvals or the audit log"],
            ["Be replaced by a fallback or escalation model by the code", "See, store or echo a customer token without the output scan catching it"],
          ]}
        />
      </Block>
      <Block id="state" title="Where state lives">
        <p>The run record in the database is the single source of truth: state, stage, spend lines, repair counts, files and logs. Models hold no state. Because every request has a limited time window (about 280 seconds), the run saves its record and resumes from the next stage when the admin presses Ready or approves, rather than keeping a long process alive.</p>
      </Block>
      <Block id="more" title="Related pages">
        <Tiles pages={SAFEGUARD_PAGES.filter((s) => s.id !== "harness")} />
      </Block>
      <Back href={DELIV_SAFEGUARDS_HREF} label="All of Harnessing and safeguards" />
    </>
  );
}

export function AccessView() {
  return (
    <>
      <p className="prd-lede">
        This page lists, for every agent, the tools it has and whether each reads or writes, then every outside connection Nest makes, then how a customer token travels. It is the answer to &quot;what can each agent touch&quot;.
      </p>
      <Block id="mcp" title="MCP and function calling">
        <p><strong>{MCP_STATEMENT}</strong></p>
        <p>{MODEL_TOOL_STATEMENT}</p>
        <p className="hn-note">So the tool lists below are of two honest kinds: server steps (code the platform runs after an agent returns) and Gateway allowlist entries (the pipeline path). None is a tool a model calls on its own.</p>
      </Block>
      <Block id="by-agent" title="Tools by agent">
        {PROFILES.map((p) => (
          <div key={p.id} className="hn-agent-tools">
            <h3 className="hn-h3"><Link href={`${DELIV_AGENTS_HREF}/${p.id}`}>{p.name}</Link></h3>
            {p.tools.length ? (
              <Table
                label={`${p.name} tools`}
                head={["Tool", "What it does", "Access", "Kind"]}
                rows={p.tools.map((t) => [
                  <code key="n">{t.name}</code>,
                  t.does,
                  t.access === "write" ? "Write" : "Read",
                  KIND_LABEL[t.kind],
                ])}
              />
            ) : (
              <p className="hn-note">No tools.</p>
            )}
          </div>
        ))}
      </Block>
      <Block id="connections" title="Every outside connection">
        <Table
          label="Connections"
          head={["Connection", "Used for", "What it sees", "Access"]}
          rows={CONNECTIONS.map((c) => [<strong key="n">{c.name}</strong>, c.use, c.sees, c.access])}
        />
      </Block>
      <Block id="token" title="How a customer token is handled">
        <ol className="hn-steps">
          <li><strong>Entered once, by the admin,</strong> into the credential card in Nest. It is never typed into chat or a prompt.</li>
          <li><strong>Stored encrypted</strong> in the database. Only the last four characters are ever shown back.</li>
          <li><strong>Attached by the firewall.</strong> At the live-read stage the Vercel Sandbox network policy allows the vendor host only, for GET and HEAD, and adds the Authorization header to outgoing requests. The code in the sandbox never contains the token.</li>
          <li><strong>Scanned on the way out.</strong> Sandbox output and logs are checked for the token value before they are saved or shown.</li>
          <li><strong>The sandbox is deleted</strong> when the stage ends (one vCPU, five minute limit, not persistent).</li>
        </ol>
      </Block>
      <Block id="limits" title="What Nest cannot control">
        <List items={[
          "The scope of the vendor token. Nest cannot narrow a token at the vendor. It asks the admin for a read-only token and enforces GET and HEAD at the firewall, so even a broader token cannot be used to write through Nest.",
          "Vendor rate limits. The generated connector retries on a rate limit and honours Retry-After. Nest has no per-user API rate limiting of its own yet.",
          "A vendor that publishes no endpoint for users or usage. The run stops with that finding and asks a person.",
        ]} />
      </Block>
      <Back href={DELIV_SAFEGUARDS_HREF} label="All of Harnessing and safeguards" />
    </>
  );
}

export function GuardrailsView() {
  const c = guardrailCounts();
  const groups: { status: Guardrail["status"]; blurb: string }[] = [
    { status: "live", blurb: "In the code path that runs in production today." },
    { status: "pipeline", blurb: "Implemented and tested, on the Gateway pipeline. The Live product path does not call it yet." },
    { status: "none", blurb: "Not built. Listed so nothing is implied." },
  ];
  return (
    <>
      <p className="prd-lede">
        {c.total} guardrails: {c.live} enforced on Live runs, {c.pipeline} in code on the Gateway pipeline only, {c.none} not implemented. Each says what it prevents, who enforces it and where in the code.
      </p>
      {groups.map((g) => (
        <Block key={g.status} id={`g-${g.status}`} title={`${STATUS_LABEL[g.status]} (${GUARDRAILS.filter((x) => x.status === g.status).length})`}>
          <p className="hn-note">{g.blurb}</p>
          <ul className="hn-guard-list">
            {GUARDRAILS.filter((x) => x.status === g.status).map((x) => (
              <li key={x.id}>
                <div className="hn-guard-top"><strong>{x.name}</strong><Pill status={x.status} /></div>
                <p><span className="hn-k">Prevents</span> {x.prevents}</p>
                <p><span className="hn-k">Enforced by</span> {x.enforcedBy}</p>
                <p><span className="hn-k">Where</span> <code>{x.where}</code></p>
              </li>
            ))}
          </ul>
        </Block>
      ))}
      <Back href={DELIV_SAFEGUARDS_HREF} label="All of Harnessing and safeguards" />
    </>
  );
}

export function SandboxToProdView() {
  const stages: [string, string, string, string][] = [
    ["1. Intake", "Admin pastes a docs URL (or text or a file), names the integration and chooses review: automatic checks, or human review on.", "Nest checks the URL and fetches the docs. The docs host is called from Nest's side, never from a sandbox.", "A bad URL or an unreadable page stops the run with a message and nothing is spent."],
    ["2. Spec and design", "Admin approves the plan if review is on.", "Doc Reader writes the spec, Architect writes the design. Both are checked against strict schemas.", "No users endpoint in the docs stops the run and asks a person. Unparsable model output uses the fallback chain, then stops."],
    ["3. Build", "Nothing.", "Developer writes four files. A static review runs seven checks: no write calls, no secrets, retry on rate limit, pagination, readable errors, standard fields and the allowed file set.", "A failed check sends the failures back to Developer. After the repair cap the run stops for a person."],
    ["4. Sandbox, contract", "Nothing.", "Strict TypeScript, unit tests and the harness run in a Vercel Sandbox with no vendor network at all.", "Failures go to Developer, up to 3 repairs. Platform errors stop the run and are not sent back to the model."],
    ["5. Credential", "Admin pastes a read-only token into the credential card.", "Token is encrypted at rest. Only the last four characters are shown.", "No token: the run waits in a clear state. A rejected token (401) asks for a new one, it is not a code failure."],
    ["6. Sandbox, live read", "Nothing.", "The real API is read for users and usage. The firewall allows the vendor host, GET and HEAD only, and adds the token. At least one real user must come back.", "A code bug goes to Developer with the real error, up to 5 repairs. A rejected token, a sandbox platform error or a token that sees no records stops the run in a waiting state (needs an API token) with the reason, and is not sent back to the Developer."],
    ["7. Pull request", "Nothing.", "The integration goes into one repository under integrations/<name>/ as a pull request, and the repository's checks run.", "Failing checks stop the run for a person. Nest does not merge on red or while checks are running."],
    ["8. Merge", "If review is on, admin approves. If automatic, none.", "With all checks green and an automatic policy, Nest merges. Otherwise it asks.", "A rejected review stops the run. Nothing is merged."],
    ["9. Production", "Admin sees the real records in the dashboard.", "The integration is marked Live using the records from the real read, and the version is recorded.", "Automatic rollback exists on the Gateway pipeline path only. On the Live path a person reverts the pull request."],
    ["Always", "An operator can stop any run through the API kill switch. There is no button for it in Settings.", "Spend cap (the lower of the Settings cap and the safety ceiling on Live), API-only kill switch, audit trail of every step and dollar.", "A cap or the kill switch ends the run in a stopped state with the reason."],
  ];
  return (
    <>
      <p className="prd-lede">
        The brief asks what safeguards are needed when customers act as developers, and whether to run in a sandbox first and then production. Nest removes the developer role from the customer. The customer supplies a docs URL and a read-only token and makes decisions. Code is written, run and checked on CloudEagle&apos;s side, in a sandbox, before anything reaches a repository.
      </p>
      <Block id="who" title="What the customer does, and what Nest does">
        <div className="hn-two">
          <div className="hn-card">
            <h3 className="hn-h3">The customer</h3>
            <List items={["Pastes a docs URL.", "Pastes a read-only token into the credential card.", "Chooses automatic checks or human review.", "Approves or rejects when asked.", "Never writes, hosts or runs the generated code."]} />
          </div>
          <div className="hn-card">
            <h3 className="hn-h3">Nest</h3>
            <List items={["Reads the docs and designs the integration.", "Writes the connector and tests it in a sandbox.", "Reads the real API with GET only.", "Opens a pull request and waits for green checks.", "Merges, records spend and keeps the audit trail."]} />
          </div>
        </div>
      </Block>
      <Block id="stages" title="Stage by stage">
        <Table
          label="Sandbox to production stages"
          head={["Stage", "Customer decides", "Nest does", "On failure"]}
          rows={stages}
        />
      </Block>
      <Block id="answer" title="The answer to the brief">
        <List items={[
          "Run in a sandbox first: yes. Two sandbox stages come before any pull request, and the second reads the real API through a read-only firewall.",
          "Then production: only through a pull request that passes the repository checks and, if the customer chose review, a person's approval.",
          "Customers do not need developer permissions anywhere. The only privilege they hand over is a read-only vendor token, held encrypted and never given to a model.",
          "Honest gaps: no write-scope approval gate (writes are blocked outright instead), no drift monitor on a live integration, no per-user API rate limiting. These are in the catalogue as not implemented.",
        ]} />
      </Block>
      <Back href={DELIV_SAFEGUARDS_HREF} label="All of Harnessing and safeguards" />
    </>
  );
}

/* ---------------------------------------------------------------- 4.2.3 */

export function WorkflowsIndexView() {
  return (
    <>
      <p className="prd-lede">
        How a run moves, how each agent decides, what each model call is given, and the exact prompts. Every statement is from the code. The pictures of the flows are in the Figma and FigJam files and in PRD section 4.
      </p>
      <Block id="pages" title="The three pages">
        <Tiles pages={WORKFLOW_PAGES} />
      </Block>
      <Block id="short" title="In short">
        <List items={[
          "A run moves through named states and the run record in the database is the only memory.",
          "Each model call is stateless and sees only the input the code builds for that one job.",
          "Agents hand off in a fixed order. A failure goes back to Developer a limited number of times, then to a person.",
          "The system prompts are short, specific and shown in full on the prompts page.",
        ]} />
      </Block>
      <Back href={DELIV_AI_HREF} label="All of AI Integration" />
    </>
  );
}

export function WorkflowsView() {
  const states: [string, string][] = [
    ["INTAKE", "The run exists. Waiting for the brief and the admin pressing Ready."],
    ["SPEC", "Doc Reader is reading the docs and writing the spec."],
    ["DESIGN", "Architect is writing the technical requirements, design and plan."],
    ["G1", "The plan gate. With review on, a person approves the plan."],
    ["BUILD", "Developer is writing the files, or repairing them after a failure."],
    ["TEST", "The sandbox stages: the contract test, then the live read."],
    ["REVIEW", "QA review. A code check on Live runs."],
    ["G2", "Waiting to promote. The promotion gate."],
    ["ACTIVATE", "Promoting: the integration is being marked live."],
    ["NEEDS_TOKEN", "Waiting for the vendor token in the credential card."],
    ["NEEDS_GITHUB", "Waiting for the GitHub token in Settings so a pull request can be opened."],
    ["MERGE", "The pull request is open. Checks are running, or approval is pending."],
    ["MONITOR", "The integration is live and shown in the dashboard."],
    ["NEEDS_HUMAN", "The run stopped for a person: a cap, a failed check, a rejection or a failure it cannot repair."],
    ["HALTED", "The kill switch was used."],
    ["NEEDS_KEY", "No model key is saved, so no model call was made."],
  ];
  const overview = SOLUTION_FLOWS.find((f) => f.file === "4-0.png");
  return (
    <>
      <p className="prd-lede">
        A run is a small state machine. Each state has one owner (an agent, code or a person), a way forward and a way to stop.
      </p>
      {overview ? (
        <FlowFigure file="4-0.png" alt={overview.alt} caption="Solution overview (design intent, FigJam)" image={getFlowImage("4-0.png")} />
      ) : null}
      <Block id="states" title="Run states">
        <Table label="Run states" head={["State", "Meaning"]} rows={states.map(([s, m]) => [<code key="s">{s}</code>, m])} />
      </Block>
      <Block id="handoffs" title="Handoffs">
        <ol className="hn-steps">
          <li><strong>Doc Reader to Architect.</strong> The spec is passed on once it validates. The Architect never sees the raw docs.</li>
          <li><strong>Architect to Developer.</strong> The spec and the low-level design are passed on. The Developer never sees the high-level design or the docs.</li>
          <li><strong>Developer to the sandbox.</strong> Four files, written to a throwaway box by code.</li>
          <li><strong>Sandbox to Developer, on failure.</strong> The failing checks, or the real API error, go back with the previous files.</li>
          <li><strong>Sandbox to GitHub.</strong> Passing files become a pull request.</li>
          <li><strong>GitHub to Nest.</strong> The run waits for the repository checks and the approval policy.</li>
        </ol>
      </Block>
      <Block id="repair" title="Repair loop and escalation">
        <List items={[
          "Contract stage: up to 3 repairs. Live-read stage: up to 5. Counts are in the run record.",
          "Developer runs on its first-choice model, then its fallbacks. From the second repair it escalates to openai/gpt-6.1-terra.",
          "A 401 from the vendor is a credential problem, so the run asks for a new token and does not rewrite code. A sandbox platform error also stops the run and is not sent back to the Developer.",
          "When a cap is reached, or a failure is not repairable, the state becomes NEEDS_HUMAN with the reason. A person decides whether to resume.",
        ]} />
      </Block>
      <Block id="decide" title="How each agent decides">
        {PROFILES.map((p) => (
          <div key={p.id} className="hn-agent-tools">
            <h3 className="hn-h3"><Link href={`${DELIV_AGENTS_HREF}/${p.id}`}>{p.name}</Link></h3>
            <List items={p.decisions} />
          </div>
        ))}
      </Block>
      <Block id="resume" title="How a run resumes">
        <p>A request has a time window of about 280 seconds. A long run saves its record at the end of each stage. Pressing Ready, approving a gate, or saving a token calls the next stage, which reads the record and carries on. Nothing waits in memory, so a restart loses nothing.</p>
      </Block>
      <Back href={DELIV_PROMPTS_HREF} label="All of Workflows, context, memory and prompts" />
    </>
  );
}

export function ContextView() {
  return (
    <>
      <p className="prd-lede">
        Models in Nest are stateless. What looks like memory is the run record the code keeps, plus a few tables that exist for the people using Nest, not for the models.
      </p>
      <Block id="per-agent" title="What each agent receives and keeps">
        <Table
          label="Context by agent"
          head={["Agent", "Receives", "Keeps", "Memory"]}
          rows={PROFILES.map((p) => [
            <Link key="a" href={`${DELIV_AGENTS_HREF}/${p.id}`}>{p.name}</Link>,
            p.context.receives,
            p.context.keeps,
            p.context.memory,
          ])}
        />
      </Block>
      <Block id="record" title="The run record">
        <List items={[
          "State, stage and every state change, with time.",
          "Spend lines per call (real or simulated, and labelled which), repair counts and caps used.",
          "The spec, the design, the four files, test results and the live-read result.",
          "The pull request link and check status.",
          "An audit entry for every tool step, with the agent, the decision and the cost.",
        ]} />
      </Block>
      <Block id="memory" title="Memory tables">
        <p>Nest writes the steps, the decisions and a short memory line for each finished step to the database, and people read them in the Agents screen. They are <strong>not fed back into any prompt</strong>. A new run starts from the docs and the customer inputs only, so one customer&apos;s run cannot leak into another&apos;s through a model.</p>
      </Block>
      <Block id="why" title="Why stateless">
        <List items={[
          "Reproducible: the same inputs produce a comparable run, which is what a review needs.",
          "Safe: nothing a model saw once can be revealed on a later call.",
          "Cheap: no long history is resent on every call.",
          "Honest limit: an agent does not learn from a previous run. Each run starts from the docs and the inputs.",
        ]} />
      </Block>
      <Back href={DELIV_PROMPTS_HREF} label="All of Workflows, context, memory and prompts" />
    </>
  );
}

export function PromptsView() {
  const withPrompt = PROFILES.filter((p) => p.prompt.kind === "system");
  const without = PROFILES.filter((p) => p.prompt.kind !== "system");
  const user: [string, string][] = [
    ["Doc Reader", "Integration name: <name>\nDocs pages read: <urls>\n\n<docs text, trimmed to the model limit>"],
    ["Architect", '{"integration": "<name>", "spec": <spec without example response bodies>}'],
    ["Developer", "Spec:\n<spec JSON>\n\nLLD:\n<low-level design>\n\nOn a repair, the same message plus:\nYour previous files failed these sandbox checks. Fix them and return all four files again.\nFailures: <failures>\nPrevious files: <files JSON>"],
    ["Orchestrator", "Run state: <state>. Use this draft unless you can say the same thing more clearly: <draft>"],
  ];
  return (
    <>
      <p className="prd-lede">
        These are the exact system prompts the code sends, copied from the same constants the runtime uses. No token or secret is part of any prompt.
      </p>
      <Block id="index" title="Prompts">
        <ul className="hn-list">
          {withPrompt.map((p) => <li key={p.id}><a href={`#prompt-${p.id}`}>{p.name}</a></li>)}
          <li><a href="#prompt-shared">Gateway pipeline shared prompt</a></li>
          <li><a href="#user-messages">User messages</a></li>
        </ul>
      </Block>
      {withPrompt.map((p) => (
        <Block key={p.id} id={`prompt-${p.id}`} title={`${p.name} (${p.model})`}>
          <Prompt text={p.prompt.text} label={`${p.name} system prompt`} />
          <p className="hn-sub">Source: <code>{p.prompt.source}</code>. {p.prompt.note} <Link href={`${DELIV_AGENTS_HREF}/${p.id}`}>Open the {p.name} page</Link></p>
        </Block>
      ))}
      <Block id="prompt-shared" title="Gateway pipeline shared prompt">
        <Prompt text={SHARED_PIPELINE_PROMPT} label="Gateway pipeline shared system prompt" />
        <p className="hn-sub">Source: <code>packages/agents/src/llm.ts</code>. Used by the Gateway pipeline path for its model steps, with a task-specific user message. The Live product path uses the prompts above.</p>
      </Block>
      <Block id="no-prompt" title="Agents with no prompt on Live">
        <List items={without.map((p) => `${p.name}: ${p.prompt.note}`)} />
      </Block>
      <Block id="user-messages" title="User messages">
        <p className="hn-note">The system prompt sets the role. The user message carries the data for that one call. Placeholders in angle brackets are filled by the code.</p>
        {user.map(([n, t]) => (
          <div key={n} className="hn-agent-tools">
            <h3 className="hn-h3">{n}</h3>
            <Prompt text={t} label={`${n} user message template`} />
          </div>
        ))}
      </Block>
      <Back href={DELIV_PROMPTS_HREF} label="All of Workflows, context, memory and prompts" />
    </>
  );
}
