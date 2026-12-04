import { PROFILES, guardrailCounts } from "./harness";
import {
  DELIV_AGENTS_HREF,
  DELIV_SAFEGUARDS_HREF,
  DELIV_PROMPTS_HREF,
  DELIV_LIVE_USE_HREF,
  DELIV_TEST_USE_HREF,
} from "./site-flags";

/**
 * PRD sections 10 to 24. Facts come from the Nest code and the earlier PRD sections.
 * Anything that is a proposal, a target or an estimate is labelled that way in the copy.
 */
export type MoreBlock =
  | { k: "para"; t: string }
  | { k: "list"; title?: string; items: string[] }
  | { k: "table"; title?: string; head: string[]; rows: string[][] }
  | { k: "cards"; title?: string; items: { t: string; d: string }[] }
  | { k: "links"; items: { href: string; label: string }[] };

export type MoreSection = { n: number; id: string; lede: string; blocks: MoreBlock[] };

const c = guardrailCounts();
const model = (id: string) => PROFILES.find((p) => p.id === id)!.model;

export const PRD_MORE: MoreSection[] = [
  {
    n: 10,
    id: "goals-and-non-goals",
    lede: "What Nest has to achieve for CloudEagle, and what it deliberately does not try to do.",
    blocks: [
      {
        k: "list",
        title: "Goals",
        items: [
          "Turn a vendor's API docs into a working connector for users and usage, with no code written or hosted by the admin.",
          "Cover the six items in the brief: API client, auth setup, users and usage retrieval, error handling, pagination and logging.",
          "Make it safe for a non-developer: sandbox first, read-only, automatic checks by default, human review optional and configurable.",
          "Keep every run explainable: each step, decision and dollar is in an audit trail.",
          "Keep a run cheap and bounded: a Live run stops at the lower of the Settings spend cap (default $2.50) and the safety ceiling (default $5).",
          "Feed the connector's records into CloudEagle's view of users, last active and unused seats, the base of an AI-native CMDB.",
        ],
      },
      {
        k: "list",
        title: "Non-goals",
        items: [
          "Writing to a customer's SaaS app. Nest reads only (GET and HEAD).",
          "Replacing CloudEagle's 500+ hand-built integrations. Nest targets the long tail that is not worth an engineer.",
          "Hosting customer code. Generated code runs in a throwaway sandbox and ends as a reviewed pull request.",
          "OAuth consent flows for vendors. The prototype takes a read-only token pasted by the admin.",
          "Continuous drift detection on a live integration. It is on the roadmap and not built (section 24).",
          "Billing, multi-tenant plans and usage-based pricing. The prototype is not a commercial product.",
        ],
      },
    ],
  },
  {
    n: 11,
    id: "assumptions",
    lede: "What I assumed to scope the work. Each one is something to validate with CloudEagle.",
    blocks: [
      {
        k: "table",
        head: ["Assumption", "Why it matters", "How to check it"],
        rows: [
          ["The vendor documents a users endpoint and a usage or activity signal over a GET API.", "Without one, no connector can be written from docs alone.", "Run the builder on ten long-tail apps and count how many stop at the spec."],
          ["An admin can create a read-only API token in the vendor app.", "The token is the only credential Nest needs.", "Ask CloudEagle's customer success team which apps need an admin role to make a token."],
          ["Docs are readable as text from a URL, pasted text or a file.", "The Doc Reader reads text, not a rendered app.", "Check the pages that need a login or render by script."],
          ["A bounded model spend per integration is acceptable.", "The cost cap is the lower of the Settings spend cap (default $2.50) and the safety ceiling (default $5).", "Compare against CloudEagle's cost of an engineer-built connector, which is not public."],
          ["Calendly's scheduled events are a fair usage signal for the demo.", "Usage differs per app. The generated code maps whatever the docs offer.", "Review the mapping in the pull request."],
          ["Free-tier infrastructure is enough for a prototype.", "Vercel, Neon and GitHub free plans host the prototype.", "Watch the limits during the pilot."],
        ],
      },
    ],
  },
  {
    n: 12,
    id: "user-persona",
    lede: "Two people use Nest. These personas are my working proposal from CloudEagle's public positioning, not from interviews, and should be confirmed with CloudEagle's customer teams.",
    blocks: [
      {
        k: "cards",
        items: [
          { t: "IT admin or procurement owner at a CloudEagle customer", d: "Job: get an app connected so its users and usage show up. Pain: no engineer time, and no wish to run code. Nest asks for: a docs URL, a read-only token and a review choice. They decide: the review policy, and approvals when review is on." },
          { t: "CloudEagle integration engineer", d: "Job: keep integration quality high while the long tail grows. Pain: every connector is a project. Nest asks for: review of generated pull requests when policy needs it. They decide: policy, escalations, and what merges." },
        ],
      },
      {
        k: "para",
        t: "Design consequence: everything an admin sees is in plain words (run states are phrases like Waiting for spec review), secrets are entered in a card and never in chat, and the admin never sees a terminal.",
      },
    ],
  },
  {
    n: 13,
    id: "user-journey",
    lede: "The future-state journey with Nest, from a docs URL to real records. The screens are on the Test and Live pages in Deliverables.",
    blocks: [
      {
        k: "table",
        head: ["Step", "Admin does", "Nest does"],
        rows: [
          ["1. Sign in", "Signs in and picks Test or Live mode.", "Shows integrations and their status."],
          ["2. Start", "Names the integration, pastes a docs URL (or text or a file) and chooses a review policy.", "Checks the input and reads the docs."],
          ["3. Plan", "Approves the plan if review is on.", "Doc Reader writes the spec, Architect writes the design."],
          ["4. Build", "Nothing.", "Developer writes four files. A static review and a sandbox test run, with repairs."],
          ["5. Credential", "Pastes a read-only token into the credential card.", "Encrypts it. Attaches it only at the firewall."],
          ["6. Real read", "Nothing.", "Reads the real API in a second sandbox stage with GET only."],
          ["7. Ship", "Approves the pull request if review is on.", "Opens the pull request, waits for green checks and merges."],
          ["8. Use", "Reads Data, Monitoring, Alerts and Audit and spend.", "Shows real records, status and the full trail."],
        ],
      },
      {
        k: "links",
        items: [
          { href: DELIV_TEST_USE_HREF, label: "Test: how to use" },
          { href: DELIV_LIVE_USE_HREF, label: "Live: how to use" },
        ],
      },
    ],
  },
  {
    n: 14,
    id: "solution-summary",
    lede: "The solution in one page. Section 4 has the options considered and the step-by-step flows.",
    blocks: [
      {
        k: "list",
        items: [
          "Input: a vendor docs URL and a read-only token. Output: a pull request with a typed client for users and usage, tested twice in a sandbox.",
          "Agents: Doc Reader reads, Architect designs, Developer writes. An Orchestrator runs the order and talks to the admin. Tester, QA, DevOps and Monitor are deterministic code on a Live run.",
          "Harness: strict schemas, a static review, a sandbox without vendor network and then a GET-only firewall, a spend cap, repair caps and a kill switch.",
          "Review: automatic checks decide by default. A person is asked when a check fails or when the customer turns review on.",
          "Result: a merged pull request under integrations/<name>/ and real records in Nest's data view.",
          "The long-tail promise: the cost of a new connector falls from an engineering project to a bounded model spend and a review.",
        ],
      },
    ],
  },
  {
    n: 15,
    id: "architecture-overview",
    lede: "The parts of Nest and how they connect. The diagrams are in the FigJam board and in section 4.",
    blocks: [
      {
        k: "table",
        head: ["Part", "What it is", "Role"],
        rows: [
          ["Web app", "Next.js 16 front end", "Integrations, thread, data, monitoring, alerts, infra, agent army, audit and spend, settings."],
          ["API", "Hono service in TypeScript", "Runs, agents, approvals, credentials, settings, audit and spend."],
          ["Agents package", "TypeScript library", "Prompts, model calls with fallbacks, the Live product path and the Gateway pipeline."],
          ["Gateway package", "TypeScript library", "Tool allowlist, canary, strict schemas, budget caps and rollback for the pipeline path."],
          ["Sandbox", "Vercel Sandbox", "Throwaway box with a network policy. Runs the contract test and the live read."],
          ["Database", "Neon Postgres with Drizzle", "Run records, audit, spend, encrypted tokens, integration data."],
          ["Auth", "Better Auth", "Sign-in and sessions for admins."],
          ["Models", "OpenRouter", "One interface to the model families in the roster, with fallbacks."],
          ["Pull requests", "GitHub REST", "One integrations repository, checks and merge."],
          ["Workflow", "Vercel Workflow", "Runs the pipeline path with durable gates."],
        ],
      },
      {
        k: "para",
        t: "Every outside connection, what it sees and its access level is listed on the access and tools page. There are no MCP servers.",
      },
      { k: "links", items: [{ href: `${DELIV_SAFEGUARDS_HREF}/access-and-tools`, label: "Access, tools and connections" }] },
    ],
  },
  {
    n: 16,
    id: "functional-requirements",
    lede: "What Nest must do, with the honest status of each requirement against the code.",
    blocks: [
      {
        k: "table",
        head: ["ID", "Requirement", "Status", "Notes"],
        rows: [
          ["FR1", "Generate a typed API client for the vendor's GET endpoints.", "Implemented", "Section 5 shows the generated shape."],
          ["FR2", "Auth setup with a read-only token, stored encrypted, never shown to a model.", "Implemented", "Bearer or API key. The firewall adds the header."],
          ["FR3", "Retrieve users and usage and map them to the standard fields (app, user, licence, last active, usage).", "Implemented", "Usage depends on what the vendor exposes. Section 6."],
          ["FR4", "Error handling: retry network errors, 429 and 5xx, honour Retry-After, readable errors, stop on 401.", "Implemented", "Checked by the static review and the contract test. Section 7."],
          ["FR5", "Pagination with a real second page in the test.", "Implemented", "Cursor and link styles. Section 8."],
          ["FR6", "Logging of method, path, status and time, never the token.", "Implemented", "Scanned in output. Section 9."],
          ["FR7", "Read the docs from a URL, pasted text or a file.", "Implemented", "Coverage of docs spread over many linked pages is not guaranteed. The run notes what the docs do not document."],
          ["FR8", "Sandbox test before any pull request.", "Implemented", "Two stages: contract, then live read."],
          ["FR9", "Open a pull request, wait for checks, merge when green.", "Implemented", "Needs a GitHub token in Settings."],
          ["FR10", "Optional human review, per policy.", "Implemented", "Plan gate and promotion gate."],
          ["FR11", "Audit trail and spend per call.", "Implemented", "Audit and spend screen."],
          ["FR12", "Kill switch.", "Implemented", "API-only (POST /api/system/halt). There is no button in Settings. Checked at the start of a run and on every approval."],
          ["FR13", "Monitor a live integration and roll back.", "Partial", "The Monitor shows sync status from run data. Automatic rollback is on the Gateway pipeline path only."],
          ["FR14", "Detect docs drift on a live integration.", "Not built", "Roadmap."],
          ["FR15", "Write access and OAuth consent flows.", "Not built", "Non-goal for the prototype."],
        ],
      },
    ],
  },
  {
    n: 17,
    id: "infra-setup",
    lede: "What the prototype runs on. The constraint was free tiers, so the model spend is the only cost.",
    blocks: [
      {
        k: "table",
        head: ["Service", "Plan", "Used for"],
        rows: [
          ["Vercel", "Free", "Hosting the web app and API, Workflow for the pipeline path, and Sandbox for the contract test and the live read."],
          ["Neon", "Free", "Postgres for runs, audit, spend, encrypted tokens and integration data."],
          ["GitHub", "Free", "The integrations repository, pull requests and checks."],
          ["OpenRouter", "Pay per token", "Model calls. Free models appear in the fallback lists. Nest caps a Live run at the lower of the Settings spend cap (default $2.50) and the safety ceiling (default $5)."],
          ["Better Auth", "Library", "Admin sign-in and sessions."],
        ],
      },
      {
        k: "list",
        title: "Configuration (names only, values are never published)",
        items: [
          "DATABASE_URL: the Neon connection string.",
          "BETTER_AUTH_SECRET and BETTER_AUTH_URL: session secret and public origin.",
          "TOKEN_ENCRYPTION_KEY: key that encrypts customer API tokens.",
          "OPENROUTER_API_KEY: saved by the admin. Without it a run shows Add a key and no model is called.",
          "A GitHub token for the integrations repository, saved in Settings by the admin.",
        ],
      },
    ],
  },
  {
    n: 18,
    id: "ai-model-and-choice",
    lede: "Which model each agent uses and why. The full pages, with fallbacks and prompts, are in Deliverables 4.2.1.",
    blocks: [
      {
        k: "table",
        head: ["Agent", "Model", "Why"],
        rows: [
          ["Doc Reader", model("doc-reader"), "A summarising job with a narrow output, so the smallest model that reads reliably."],
          ["Architect", model("architect"), "A design error costs the most downstream, so a stronger writer."],
          ["Developer", model("developer"), "A code specialist that is cheap to repeat, because it may rewrite up to five times. It escalates to " + model("tester") + " from the second repair."],
          ["Orchestrator", model("orchestrator"), "Only words the chat reply. The run logic is code."],
          ["Tester, QA, DevOps, Monitor", "No model on Live", "A compiler, a test runner or a firewall is a better judge than a model opinion."],
        ],
      },
      {
        k: "list",
        title: "Decision rules",
        items: [
          "Use a model only where input is unstructured and judgement is needed. Use code for anything that must be certain.",
          "Put the writer and the reviewers on different model families where both are models (roster: Qwen, OpenAI, Google).",
          "Every model call has a fallback chain, and a run has a spend cap, so one outage or one bad loop cannot run away.",
          "Estimate: about $1.96 per full run on the current mix (about $1.30 with prompt caching). The earlier design estimate was about $3.60 on quality models and $1.45 on lean ones.",
        ],
      },
      { k: "links", items: [{ href: DELIV_AGENTS_HREF, label: "Agents and models, one page per agent" }, { href: DELIV_PROMPTS_HREF + "/prompts", label: "System prompts, verbatim" }] },
    ],
  },
  {
    n: 19,
    id: "safeguards-and-harnessing",
    lede: `The brief's second question: what safeguards are needed when customers act as developers, and should it run in a sandbox first and then on production. ${c.total} guardrails are catalogued: ${c.live} enforced on Live runs, ${c.pipeline} in code on the Gateway pipeline only, ${c.none} not implemented.`,
    blocks: [
      {
        k: "cards",
        items: [
          { t: "Models propose, code decides", d: "Strict schemas, a compiler, tests, a static review and a firewall accept or reject. A model cannot approve its own work." },
          { t: "No model holds a credential", d: "The token is encrypted at rest and added by the sandbox firewall. The output is scanned for it." },
          { t: "Sandbox first, then a reviewed pull request", d: "Two sandbox stages come before a pull request. Merge needs green checks and, if chosen, a person." },
          { t: "Bounded and stoppable", d: "A spend cap on Live at the lower of the Settings cap (default $2.50) and the safety ceiling (default $5), repair caps of 3 and 5, a request window with a saved record, and an API-only kill switch." },
        ],
      },
      {
        k: "links",
        items: [
          { href: DELIV_SAFEGUARDS_HREF, label: "Harnessing and safeguards" },
          { href: `${DELIV_SAFEGUARDS_HREF}/guardrails`, label: "Guardrail catalogue" },
          { href: `${DELIV_SAFEGUARDS_HREF}/sandbox-to-production`, label: "Sandbox to production" },
        ],
      },
    ],
  },
  {
    n: 20,
    id: "edge-cases-and-failure-handling",
    lede: "What Nest does when something goes wrong, from the code.",
    blocks: [
      {
        k: "table",
        head: ["Situation", "What Nest does"],
        rows: [
          ["The docs URL is unreachable or empty", "Stops with a message. No model call, no cost."],
          ["The docs have no users endpoint", "The spec says so and the run asks a person."],
          ["A model returns output that does not fit the schema", "Tries the next model in the fallback chain. If all fail, stops with the error and the cost so far."],
          ["No model key is saved", "Shows Add a key. No model is called."],
          ["Generated code fails the static review or the sandbox tests", "Sends the failures back to the Developer, up to 3 repairs, then asks a person."],
          ["The vendor rejects the token (401)", "Asks for a new token. It is not treated as a code bug."],
          ["The vendor rate-limits (429)", "The connector retries and honours Retry-After. The contract test checks this."],
          ["A per-member usage read returns 403 or 404", "Counts as no usage for that member, not as a failure."],
          ["The token sees no records", "Stops with a message to use a token for an account that has data."],
          ["A sandbox platform error", "Stops and is not sent back to the Developer."],
          ["No GitHub token is saved", "Waits for GitHub access before opening a pull request."],
          ["Repository checks fail", "Stops for a person. Nothing is merged."],
          ["The spend cap or a repair cap is reached", "Stops and asks a person, with the reason."],
          ["An operator turns on the kill switch through the API (POST /api/system/halt)", "The run halts. There is no button for it in Settings. The switch is checked at the start and on every approval."],
          ["The vendor docs change after release", "Not detected today. A drift monitor is a roadmap item."],
        ],
      },
    ],
  },
  {
    n: 21,
    id: "other-constraints",
    lede: "Limits that shape the design.",
    blocks: [
      {
        k: "list",
        items: [
          "Read only. Generated code may use GET and HEAD. The firewall enforces it.",
          "Output is four TypeScript files that follow Node type-stripping rules (no enums, no default exports, .ts imports).",
          "A request has a window of about 280 seconds. Long runs save their record and resume by stage.",
          "The sandbox is one vCPU, five minutes, not persistent, and deleted after use.",
          "Free-tier infrastructure limits apply to the prototype.",
          "Nest cannot narrow a vendor token's scope. It asks for a read-only token and enforces GET and HEAD itself.",
          "Data residency and compliance certifications (for example SOC 2) have not been assessed for the prototype.",
        ],
      },
    ],
  },
  {
    n: 22,
    id: "release-criteria",
    lede: "When a generated connector may be released, and when Nest may move from prototype to pilot.",
    blocks: [
      {
        k: "list",
        title: "A generated connector is released only when",
        items: [
          "All seven static review checks pass (files, read only, strip-types safe, retries on 429, pagination, no token in logs, no hardcoded secret).",
          "Strict TypeScript, unit tests and the harness pass in the contract sandbox, including a real second page.",
          "The live read returns at least one real user and no token appears in the logs.",
          "The repository checks are green.",
          "A person approved it, if the customer turned review on.",
          "Real spend stayed under the cap.",
        ],
      },
      {
        k: "list",
        title: "Nest moves from prototype to internal pilot when (proposed)",
        items: [
          "The unit, integration and end-to-end suites pass in CI.",
          "At least three different vendor APIs have been built end to end by the Live path, not only Calendly.",
          "A reviewer account and a runbook exist for CloudEagle's integration team.",
          "The gaps marked Not implemented in the guardrail catalogue each have an owner and a plan.",
        ],
      },
    ],
  },
  {
    n: 23,
    id: "metrics",
    lede: "How success is measured. Everything marked Measured comes from the run record today. Targets are my proposals to agree with CloudEagle, not results.",
    blocks: [
      {
        k: "table",
        head: ["Type", "Metric", "How it is measured", "Proposed target"],
        rows: [
          ["Success", "Time from docs URL to merged pull request", "Run record timestamps (Measured)", "Under 30 minutes"],
          ["Success", "Runs that pass the contract test with no repair", "Repair counts in the run record (Measured)", "At least 60 percent"],
          ["Success", "Merged integrations with a real live read", "Live read result per run (Measured)", "100 percent, by construction"],
          ["Growth", "Integrations merged per month", "Count of merged runs (Measured)", "10 long-tail apps in the internal pilot"],
          ["Growth", "Runs that finish with no person needed", "Runs that never stop in NEEDS_HUMAN (Measured)", "At least 50 percent"],
          ["Improvement", "Model cost per merged integration", "Spend lines per call (Measured)", "Under the Settings spend cap, trending down"],
          ["Improvement", "Repairs per run and escalation rate", "Repair counts and model per attempt (Measured)", "Falling over time"],
          ["Failure", "Runs that end needing a person, by reason", "State and reason in the run record (Measured)", "Under 25 percent"],
          ["Failure", "A token found in any output", "Output scan (Measured)", "Zero"],
          ["Failure", "A merged integration that is later reverted", "Pull request history (Not yet measured)", "Zero in the pilot"],
        ],
      },
    ],
  },
  {
    n: 24,
    id: "rollout-plan",
    lede: `From prototype to general availability. The phases are my proposal. They partner with engineering, design, data science and marketing, and each has an exit test.`,
    blocks: [
      {
        k: "table",
        head: ["Phase", "Who", "What happens", "Exit test"],
        rows: [
          ["0. Prototype (this work)", "Darsh", "Nest in Test and Live mode, with Calendly as the worked example and the safeguards in this document.", "The checklist in sections 16 and 22 is met."],
          ["1. Internal pilot", "CloudEagle integration team", "Build ten long-tail apps with review on. Compare against the cost of building by hand.", "Metrics in section 23 are measured and the proposed targets are agreed or changed."],
          ["2. Design partners", "A few customer IT admins", "Customers connect their own apps with review on by default and read-only tokens.", "No token incident, and a satisfaction check with each admin."],
          ["3. General availability", "All customers", "Review becomes a policy per app. The builder is part of the integrations catalogue.", "Drift monitor and write-scope gate shipped, and support runbooks in place."],
        ],
      },
      {
        k: "list",
        title: "Roadmap items the catalogue marks as not built",
        items: [
          "A docs drift monitor with a diff and a failing contract test (the open problem found in the competitor review).",
          "A write-scope approval gate, for the day a connector may need more than read access.",
          "Per-user API rate limiting.",
          "OAuth consent flows for vendors that do not offer API tokens.",
        ],
      },
      {
        k: "list",
        title: "Go to market, with marketing",
        items: [
          "Position it as docs URL to working connector, safe for an IT admin, feeding the AI-native CMDB.",
          "Assets: a short demo video from the pilot, a safeguards one-pager from section 19, and a case study from phase 1.",
          "Feedback loop: every run stopped for a person is tagged by reason and feeds the product backlog.",
        ],
      },
    ],
  },
];
