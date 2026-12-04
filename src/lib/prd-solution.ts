import { PROFILES } from "./harness";
/**
 * PRD section 4 (Solution). Copy follows the FigJam mermaid in
 * /workspace/cloudeagle/figjam/subflows (4.1 to 4.6) and the 4.0 overview brief.
 * Agent roles, model families and access come from the Nest roster and HLD.
 * Human review is optional and configurable. Diagrams live at
 * /prd/flows/4-0.png through 4-6.png.
 * 4-0.png is the existing FigJam overview. 4-1.png to 4-6.png are the step-by-step flow exports.
 */

export const FIGJAM_BOARD_URL = "https://www.figma.com/board/2x6AGIHovsYTRY3uf4Zmjz";

export const SOLUTION_LEDE =
  "This section starts with the options we considered, then the path we chose: agents, a sandbox, and automatic gates, with human review optional. The step-by-step flows and their FigJam diagrams are in place, from the overview through 4.1 to 4.6.";

export type FlowImageFile = "4-0.png" | "4-1.png" | "4-2.png" | "4-3.png" | "4-4.png" | "4-5.png" | "4-6.png";

export type SolutionStep = {
  n: number;
  who: string;
  does: string;
  fail: string;
};

export type SolutionFlow = {
  n: string;
  id: string;
  title: string;
  file: FlowImageFile;
  intro: string;
  alt: string;
  steps: SolutionStep[];
  showAgents?: boolean;
};

export type AgentGlance = {
  name: string;
  slug: "orchestrator" | "doc-reader" | "architect" | "developer" | "tester" | "qa" | "devops" | "monitor";
  family: string;
  model: string;
  can: string;
  cannot: string;
  alt: string;
};

/** One card per agent in 4.0. Name, picture and alt text are set here. Model, family, can and cannot come from the Nest code (agent-profiles.json). */
const AGENT_CARDS: AgentGlance[] = [
  {
    name: "Orchestrator",
    slug: "orchestrator",
    alt: "Orchestrator, a friendly blue robot holding a pointer",
    family: "OpenAI",
    model: "gpt-6.2-sol",
    can: "Plan the run, route work, watch the run budget and call caps, create or stop sandboxes through the Tool Gateway, and write the audit log.",
    cannot: "See secrets or customer tokens, or run a shell.",
  },
  {
    name: "Doc Reader",
    slug: "doc-reader",
    alt: "Doc Reader, a friendly blue robot with glasses, holding a document",
    family: "Anthropic",
    model: "Claude Haiku",
    can: "Read API docs fetched by the gateway and write a typed spec (auth, endpoints, pagination, rate limits).",
    cannot: "Call tools, reach the network itself, or see secrets.",
  },
  {
    name: "Architect",
    slug: "architect",
    alt: "Architect, a friendly blue robot holding blueprints and rolled plans",
    family: "Anthropic",
    model: "Claude Opus",
    can: "Read the spec and the connector SDK, and write a design mapped to CloudEagle’s standard model (app, user, licence, last active, usage).",
    cannot: "See secrets, open a sandbox, or touch production.",
  },
  {
    name: "Developer",
    slug: "developer",
    alt: "Developer, a friendly blue robot with a laptop showing code",
    family: "Anthropic",
    model: "Claude Sonnet",
    can: "Write connector code on agent branches, open a PR, and use a fixture-only dev scratch sandbox.",
    cannot: "See a live customer token, merge to main, or reach production.",
  },
  {
    name: "Tester",
    slug: "tester",
    alt: "Tester, a friendly blue robot with a magnifying glass over a bug",
    family: "OpenAI",
    model: "gpt-6.1-terra",
    can: "Run the PR in a Vercel Sandbox with a read-only token injected by the gateway, on an egress allowlist, and write test logs.",
    cannot: "Change the code, or call anything outside the allowlist.",
  },
  {
    name: "QA",
    slug: "qa",
    alt: "QA, a friendly blue robot holding a shield with a check mark",
    family: "Google",
    model: "Gemini",
    can: "Review the diff (write calls, secret leaks, copied SDK logic) with a different model family from the Developer, and leave an advisory review.",
    cannot: "See secrets, run a sandbox, or stand in for a required human review when policy has review on.",
  },
  {
    name: "DevOps",
    slug: "devops",
    alt: "DevOps, a friendly blue robot holding a rocket, with an infinity mark on its chest",
    family: "OpenAI",
    model: "gpt-6-luna",
    can: "Tag a version and flip the active production pointer when automatic gates pass (and human review, if the policy required it). Can roll the pointer back.",
    cannot: "Merge or promote when checks are red, or when a required review is missing.",
  },
  {
    name: "Monitor",
    slug: "monitor",
    alt: "Monitor, a friendly blue robot with a heartbeat on its face and a radar on its body",
    family: "DeepSeek",
    model: "DeepSeek V4.1",
    can: "Watch production syncs for errors, record counts and drift, raise a rollback, and open an issue with a diff and a failing test when the API has changed.",
    cannot: "Change code or flip the production pointer itself.",
  },
];

const FAMILY: Record<string, string> = {
  openai: "OpenAI",
  anthropic: "Anthropic",
  qwen: "Qwen",
  google: "Google",
  deepseek: "DeepSeek",
};

export const AGENTS_AT_A_GLANCE: AgentGlance[] = AGENT_CARDS.map((a) => {
  const p = PROFILES.find((x) => x.id === a.slug)!;
  const [vendor, model] = p.model.split("/");
  return {
    ...a,
    family: FAMILY[vendor] ?? vendor,
    model: p.liveRole === "code" ? `${model}, not called on Live` : model,
    can: p.canDo.slice(0, 2).join(" "),
    cannot: p.cannotDo.slice(0, 2).join(" "),
  };
});

export const SOLUTION_FLOWS: SolutionFlow[] = [
  {
    n: "4.0",
    id: "solution-overview",
    title: "Solution overview",
    file: "4-0.png",
    showAgents: true,
    intro:
      "The full path, end to end: an admin signs in, pastes a docs URL and a read-only token, and chooses a review policy. The Orchestrator then runs Doc Reader, Architect, Developer, Tester (in a Vercel Sandbox), and QA. Automatic gates decide; human review is optional and only pulled in when a gate fails, a risk threshold trips, or the customer turned review on. DevOps promotes a production runner. Sync lands in Neon and the dashboard. The Monitor watches and can roll back. Every tool call goes through the Tool Gateway.",
    alt: "End-to-end Nest workflow: sign-in, Orchestrator, Doc Reader, Architect, Developer, Tester in a Vercel Sandbox, QA, automatic gates, optional human review, DevOps, production runner, Neon data, dashboard, Monitor with rollback, and the Tool Gateway.",
    steps: [
      {
        n: 1,
        who: "Admin",
        does: "Signs in, opens the integrations catalog, and either views an already-connected app or starts a new integration. Pastes a docs URL, adds a read-only token (held by the Tool Gateway), and chooses a review policy: automatic checks, or human review on.",
        fail: "Sign-in failures show an error, with retry or SSO. An invalid docs URL is rejected and the admin is asked for a valid one. The run does not start until both are good.",
      },
      {
        n: 2,
        who: "Orchestrator",
        does: "Starts the run, routes work to the other agents, and watches the budget and call caps. Every later tool or model call goes through the Tool Gateway, which holds credentials, enforces the allowlist, and writes the audit log.",
        fail: "A kill switch stops the run and denies all sandboxes. A budget or call-cap breach pauses the run and alerts the admin. Both are written to the audit log.",
      },
      {
        n: 3,
        who: "Doc Reader, then Architect",
        does: "The Doc Reader fetches the docs via the gateway (no tools of its own) and extracts auth, endpoints, pagination and rate limits. The Architect writes a spec mapped to CloudEagle’s standard model.",
        fail: "Unreachable or oversize docs: the admin is asked for other docs or an OpenAPI file. Prompt injection is stripped, the run is flagged, and the text is treated as data only. A spec that fails the schema check is sent back to the Architect.",
      },
      {
        n: 4,
        who: "Developer, Tester, then QA",
        does: "The Developer generates the client, auth, users and usage, errors, pagination and logging, and opens a PR. The Tester runs it in a Vercel Sandbox (GET-only, egress allowlist, 10-minute cap). QA reviews the diff with a different model family.",
        fail: "Failing tests go back to the Developer, from the test logs, for up to three tries. A fourth failure needs a person. A QA reject also goes back to the Developer.",
      },
      {
        n: 5,
        who: "Automatic gates, optional human review",
        does: "Deterministic gates check that the schema is valid with no unknown fields, that there are no secrets and the canary is clean, and that the connector is read-only and GET-only. If those pass and the review policy is auto, the run is auto-approved.",
        fail: "A failed gate blocks promotion and escalates. A person is pulled in when a gate fails, when a risk threshold trips (for example a new write scope), or when the customer turned review on. A reject with notes goes back to the Developer.",
      },
      {
        n: 6,
        who: "DevOps, then Monitor",
        does: "DevOps tags a version and sets it active. The production runner sandbox runs a scheduled sync into CloudEagle data (users, licences, usage) and the admin dashboard. The Monitor watches errors, record counts and drift.",
        fail: "Errors or drift roll the version back to the previous one and notify the admin. If the vendor API has changed, the Monitor raises a diff and a failing test for the Developer.",
      },
    ],
  },
  {
    n: "4.1",
    id: "user-gets-in",
    title: "User gets in",
    file: "4-1.png",
    intro:
      "How an admin reaches a new integration run: sign-in, the catalog, a docs URL, a read-only token stored in the Tool Gateway, and a review policy, before the Orchestrator starts.",
    alt: "Flow for an admin signing in, opening the integrations catalog, pasting a docs URL, adding a read-only token to the Tool Gateway, choosing a review policy, and starting a run.",
    steps: [
      {
        n: 1,
        who: "Admin",
        does: "Signs in to Nest.",
        fail: "If the admin is not signed in, the page shows an error. They can retry or use SSO, then sign in again.",
      },
      {
        n: 2,
        who: "Admin",
        does: "Opens the integrations catalog.",
        fail: "Continues only once the session is valid.",
      },
      {
        n: 3,
        who: "Admin",
        does: "If the app is already connected, views that app’s users and usage. If it is not, starts a new integration.",
        fail: "An already-connected app does not start a second run from this path; the admin is taken to the existing data.",
      },
      {
        n: 4,
        who: "Admin",
        does: "Pastes the vendor’s API docs URL.",
        fail: "An invalid URL is rejected. The admin is asked for a valid docs URL and tries again.",
      },
      {
        n: 5,
        who: "Admin and Tool Gateway",
        does: "Adds a read-only token. The Tool Gateway stores it; agents never hold the raw credential.",
        fail: "The run does not start without a token accepted by the gateway.",
      },
      {
        n: 6,
        who: "Admin",
        does: "Chooses a review policy: automatic checks by default, or human review on (per app or per policy).",
        fail: "The chosen policy is recorded on the run and applied later at the gates. It can still pull a person in if a gate fails or a risk threshold trips.",
      },
      {
        n: 7,
        who: "Orchestrator",
        does: "Starts the run and hands off to the Doc Reader.",
        fail: "If the kill switch is on, or the run is over budget, the Orchestrator does not start work. See 4.6.",
      },
    ],
  },
  {
    n: "4.2",
    id: "docs-and-spec",
    title: "Reading the docs and the spec",
    file: "4-2.png",
    intro:
      "The Doc Reader fetches the docs through the Tool Gateway and extracts a typed picture of the API. The Architect turns that into a spec mapped to CloudEagle’s standard model. Schema checks are automatic; a human spec review is optional when the policy is on.",
    alt: "Flow from the Orchestrator to the Doc Reader fetching docs via the Tool Gateway, injection checks, extraction, the Architect writing a spec, a schema check, and an optional human spec review before the Developer.",
    steps: [
      {
        n: 1,
        who: "Orchestrator",
        does: "Hands the run to the Doc Reader.",
        fail: "If the run has already been stopped, nothing is fetched.",
      },
      {
        n: 2,
        who: "Doc Reader",
        does: "Fetches the API docs via the Tool Gateway (the reader itself has no tools and no direct network).",
        fail: "If the docs are unreachable or over the size cap, the admin is asked for other docs or an OpenAPI file.",
      },
      {
        n: 3,
        who: "Doc Reader",
        does: "Checks the fetched text for prompt injection.",
        fail: "If injection is detected, instructions are stripped, the run is flagged, and the text is treated as data only. The run continues.",
      },
      {
        n: 4,
        who: "Doc Reader",
        does: "Extracts auth, endpoints, pagination and rate limits into a typed spec.",
        fail: "An incomplete extract fails the later schema check and returns to the Architect loop, or back to the reader if the docs themselves were unusable.",
      },
      {
        n: 5,
        who: "Architect",
        does: "Writes a spec mapped to CloudEagle’s standard model: app, user, licence, last active and usage.",
        fail: "If the spec fails the schema check, it goes back to the Architect to be rewritten.",
      },
      {
        n: 6,
        who: "Automatic check, optional human review",
        does: "When the schema check passes and the review policy is auto, the spec is handed to the Developer. If review is on, an optional human spec review happens first, then the Developer.",
        fail: "A rejected optional review, or a failed schema check, stays with the Architect until the spec is valid (or the run is stopped).",
      },
    ],
  },
  {
    n: "4.3",
    id: "build-test-fix",
    title: "Build, test and fix loop",
    file: "4-3.png",
    intro:
      "The Developer writes the connector and opens a PR. The Tester runs it in a Vercel Sandbox: GET-only, egress allowlisted, with a 10-minute cap. Failures loop back to the Developer for up to three tries. QA reviews with a different model family before the automatic gates.",
    alt: "Flow of the Developer opening a PR, the Tester running it in a Vercel Sandbox, a fix loop of up to three tries, a human hand-off after the third failure, and QA review before the automatic gates.",
    steps: [
      {
        n: 1,
        who: "Developer",
        does: "Generates the client, auth, users and usage retrieval, error handling, pagination and logging, then opens a PR in the repo.",
        fail: "A PR that cannot be opened stops the loop and is raised to a person.",
      },
      {
        n: 2,
        who: "Tester",
        does: "Runs the PR in a Vercel Sandbox: GET-only, egress allowlist, 10-minute cap. A read-only token is injected by the gateway; the Tester never holds it.",
        fail: "A sandbox that hits the time cap, or is denied by the kill switch, fails the run and is logged.",
      },
      {
        n: 3,
        who: "Developer",
        does: "If tests fail and fewer than three tries have been used, fixes the code from the test logs and the Tester runs again.",
        fail: "After three failed tries, the run is marked as needing a person. It does not auto-loop further.",
      },
      {
        n: 4,
        who: "QA",
        does: "When tests pass, reviews the code with a different model family from the Developer, looking for write calls, secret leaks and copied SDK logic.",
        fail: "If QA does not approve, the work goes back to the Developer (and then the Tester) with the review notes.",
      },
      {
        n: 5,
        who: "QA",
        does: "On approval, the run is handed to the automatic gates (section 4.4).",
        fail: "QA cannot by itself satisfy a required human review when the customer has turned review on. That waits for the gates.",
      },
    ],
  },
  {
    n: "4.4",
    id: "gates-and-review",
    title: "Automatic gates and optional human review",
    file: "4-4.png",
    intro:
      "Promotion is decided by automatic, deterministic gates: a valid schema with no unknown fields, no secrets and a clean canary, and a read-only, GET-only connector. A person is pulled in only when a gate fails, a risk threshold trips, or the customer turned review on. Otherwise the run is auto-approved and DevOps promotes.",
    alt: "Flow of automatic gates for schema, secrets and canary, and read-only GET-only checks, then either auto-approval or optional human review, leading to DevOps promotion or a return to the Developer.",
    steps: [
      {
        n: 1,
        who: "Automatic gates",
        does: "Checks that the schema is valid and that there are no unknown fields.",
        fail: "Fails the gate, blocks promotion, and escalates to optional human review.",
      },
      {
        n: 2,
        who: "Automatic gates",
        does: "Checks that no secrets are present and that the canary is clean.",
        fail: "Blocks and escalates to optional human review.",
      },
      {
        n: 3,
        who: "Automatic gates",
        does: "Checks that the connector is read-only and GET-only.",
        fail: "Blocks and escalates to optional human review. A new write scope is treated as high risk.",
      },
      {
        n: 4,
        who: "Automatic gates",
        does: "If the gates have passed, checks whether the change is high risk or the review policy is on. If neither, the run is auto-approved and handed to DevOps.",
        fail: "High risk, or review policy on, opens optional human review instead of auto-approval.",
      },
      {
        n: 5,
        who: "Optional human review",
        does: "A person reviews the blocked or high-risk run, or a run whose policy has review on. An approval hands the run to DevOps to promote.",
        fail: "A reject with notes goes back to the Developer. The build, test and fix loop runs again.",
      },
    ],
  },
  {
    n: "4.5",
    id: "prod-monitor-rollback",
    title: "Production sync, monitoring and rollback",
    file: "4-5.png",
    intro:
      "Once promoted, DevOps tags a version and sets it active. A production runner sandbox runs a scheduled sync into CloudEagle data and the admin dashboard. The Monitor watches errors, record counts and drift, and can roll back or raise a failing test if the vendor API has changed.",
    alt: "Flow of DevOps tagging a version, the production runner syncing into CloudEagle data and the dashboard, and the Monitor checking health, rolling back on errors or drift, or raising a diff when the API has changed.",
    steps: [
      {
        n: 1,
        who: "DevOps",
        does: "Tags the version and sets it as the active production pointer.",
        fail: "If the pointer cannot be flipped, production stays on the previous version and the admin is alerted.",
      },
      {
        n: 2,
        who: "Prod runner",
        does: "Runs in a production runner sandbox on a schedule, and writes checked records to CloudEagle data: users, licences and usage. The admin dashboard reads that data.",
        fail: "A failed sync is visible to the Monitor. The runner does not write unverified records.",
      },
      {
        n: 3,
        who: "Monitor",
        does: "Checks errors, record counts and drift on an ongoing basis. If the run is healthy, scheduled sync continues.",
        fail: "On errors or drift, the previous version is rolled back and the admin is notified.",
      },
      {
        n: 4,
        who: "Monitor",
        does: "If the vendor API has changed, raises a diff and a failing test and hands them to the Developer.",
        fail: "The active version can be rolled back while the Developer works. A person is pulled in only if policy says so.",
      },
    ],
  },
  {
    n: "4.6",
    id: "failure-kill-switch",
    title: "Failure handling and kill switch",
    file: "4-6.png",
    intro:
      "Every agent tool or model call is checked first. A kill switch, set through the API (POST /api/system/halt) with no button in Settings, stops the run and denies all sandboxes. Budget and call caps pause the run and alert the admin. Model 429, 5xx and timeouts retry with backoff, then fall over to the next model. Invalid output is rejected and re-asked once. Every path writes to the audit log.",
    alt: "Flow for any agent tool or model call: kill switch, budget and call caps, the model call, retry and fallback on 429, 5xx or timeout, a one-time repair of invalid output, and an audit log write.",
    steps: [
      {
        n: 1,
        who: "Any agent, via the Tool Gateway",
        does: "Before a tool or model call, checks whether the kill switch is on.",
        fail: "If the kill switch is on, the run is stopped, every sandbox is set to deny-all, and the event is written to the audit log.",
      },
      {
        n: 2,
        who: "Orchestrator",
        does: "Checks that the run is still within budget and call caps.",
        fail: "If not, the run is paused and the admin is alerted. Work does not continue until the cap is lifted or the run is stopped.",
      },
      {
        n: 3,
        who: "The agent making the call",
        does: "Calls the model through the gateway.",
        fail: "On 429, 5xx or a timeout, the call is retried with backoff, then handed to the next model in that agent’s fallback list.",
      },
      {
        n: 4,
        who: "The agent making the call",
        does: "Validates that the output is valid JSON and matches the expected schema. If it does, the result is written to the audit log and the run continues.",
        fail: "Invalid output is rejected and the model is asked once more. A second invalid response fails the step and is audited; it does not loop forever.",
      },
    ],
  },
];

export const FIGMA_DESIGN_URL = "https://www.figma.com/design/r3bWwQsnFIF5L3UF35MJbn";
export const NEST_PREVIEW_URL = "https://nest-darsh-s-team.vercel.app";

export const OVERVIEW_INTRO =
  "The path we chose, end to end: an admin signs in, pastes a docs URL and a read-only token, and chooses a review policy. The Orchestrator then runs Doc Reader, Architect, Developer, Tester (in a Vercel Sandbox), and QA. Automatic gates decide; human review is optional and only pulled in when a gate fails, a risk threshold trips, or the customer turned review on. DevOps promotes a production runner. Sync lands in Neon and the dashboard. The Monitor watches and can roll back. Every tool call goes through the Tool Gateway.";

export const OVERVIEW_ALT =
  "End-to-end Nest workflow: sign-in, Orchestrator, Doc Reader, Architect, Developer, Tester in a Vercel Sandbox, QA, automatic gates, optional human review, DevOps, production runner, Neon data, dashboard, Monitor with rollback, and the Tool Gateway.";

/** 4.1 to 4.6 on the PRD. 4.0 is the brainstorming block, then this overview. */
export const SOLUTION_DETAIL_FLOWS = SOLUTION_FLOWS.filter((f) => f.n !== "4.0");

export const BRAINSTORM_INTRO =
  "Three ways to generate a CloudEagle integration were on the table. The teardowns, the brief and the HLD decided it: we did not want a builder an IT admin cannot finish, or a single model call that has to be trusted as a gate.";

export type BrainstormOption = {
  n: string;
  title: string;
  what: string;
  pros: string;
  cons: string;
  chosen?: boolean;
};

export const BRAINSTORM_OPTIONS: BrainstormOption[] = [
  {
    n: "A",
    title: "A template or low-code builder",
    what: "A form or template UI in which a person fills in auth, endpoints and pagination, perhaps with an assistant pre-filling from a docs URL or an OpenAPI file. Airbyte’s Connector Builder is the closest published analogue: a low-code UI whose AI Assistant (beta) can read docs and pre-fill auth, pagination and streams, with human review and a test required. If CloudEagle had wanted workflows rather than reviewable connector code, an iPaaS runtime (for example Workato) would sit in this family.",
    pros: "A person stays in the loop, and the pattern already exists in the market. Airbyte is the most direct open-source analogue I walked through.",
    cons: "Among the builders I tried, Airbyte is the only low-code form, and it still expects someone who can debug pagination and YAML. The CloudEagle buyer is an IT or procurement admin, not a data engineer, and cannot be asked to run a coding agent. iPaaS output is a recipe, not a users, usage and licences connector. Generated or low-code connectors also run with real credentials: they are an attack surface, as the public Connector Builder RCE advisory and the 1 Dec 2026 HTTP 403 during an Airbyte Cloud outage made clear.",
  },
  {
    n: "B",
    title: "One LLM call that writes the code",
    what: "Paste a docs URL and one model returns a structured connector spec plus a client: auth, users and usage, pagination, errors and logging. A person reviews the diff, then the package runs in a sandbox. That was the shape of the first prototype sketch in the plan: one generator, a review, a sandbox, no production calls.",
    pros: "It is the shortest path to a working package, and the codegen idea is already proven in ELT and iPaaS, so the assignment is not science fiction.",
    cons: "A single model’s opinion is not a gate. Nest’s rule is that models propose and deterministic code decides (schema, tests, GET-only, no secrets, canary). The Developer, Tester and QA sit on three different model families on purpose, so one model’s blind spot is not repeated. API docs are untrusted input; a tool-less Doc Reader and a typed spec exist so raw docs do not flow into a code-writing model that also has tools. One call also cannot run the test-and-fix loop (up to three Developer to Tester tries) or the automatic gates.",
  },
  {
    n: "C",
    title: "An agentic build, tested in a sandbox",
    what: "An Orchestrator runs specialised agents (Doc Reader, Architect, Developer, Tester, QA, DevOps, Monitor). Every tool call goes through a Tool Gateway that holds credentials. Generated code runs in a Vercel Sandbox that is GET-only and egress-allowlisted. Automatic, deterministic gates decide; human review is optional and configurable. Production sync is monitored, with rollback and a kill switch.",
    pros: "This is the admin path the market does not package today: sandbox, automatic checks, optional human review, production, kill switch and audit. No credential ever enters a model. The output is a reviewable connector for users, usage and licences, not a warehouse pipeline or a recipe.",
    cons: "It is more moving parts than a single generate call. A run has a budget cap and call caps. In the code, a Live run stops at the lower of the Settings spend cap (default $2.50) and the safety ceiling (default $5), and the Gateway pipeline has a $5 hard stop with a $2.50 review line. These are caps, not measured production costs.",
    chosen: true,
  },
];

export const BRAINSTORM_WHY =
  "We chose agents, a sandbox, and automatic gates, with human review optional and configurable. The brief asks for a sandbox first, then production, because a customer who generates a connector is effectively a developer running code against a company account. A low-code form still assumes someone who can debug the build; a single LLM call cannot be the gate, and it cannot hide credentials or re-test a failing PR. The chosen path is what Nest implements, and it is walked through in 4.1 to 4.6 below.";

export const DELIVERABLES_PAGE_TITLE = "Deliverables";
export const DELIVERABLES_PAGE_SUBTITLE =
  "The three things CloudEagle asked for: the Figma design, the safeguards, and a prototype with a model choice.";

export const DELIVERABLES_INTRO =
  "CloudEagle asked for three deliverables. This page points to each one. The solution deep dive, covering the options we considered and the end-to-end workflow, is in PRD section 4.";

export type DeliverableLink = { href: string; label: string; external?: boolean };

export type SolutionDeliverable = {
  n: string;
  id: string;
  title: string;
  body: string;
  status?: string;
  links: DeliverableLink[];
  showOverview?: boolean;
  showRoster?: boolean;
};

export const SOLUTION_DELIVERABLES: SolutionDeliverable[] = [
  {
    n: "4.1",
    id: "figma-design",
    title: "Figma design",
    showOverview: true,
    body: "How the front end will look, and the user flows behind the application. The screens live in the Figma design file. The workflow board, including the overview below, lives in FigJam. The step-by-step flows are written up in PRD section 4.",
    links: [
      { href: FIGMA_DESIGN_URL, label: "Open the Figma design", external: true },
      { href: FIGJAM_BOARD_URL, label: "Open the workflow board in FigJam", external: true },
      { href: "/prd#solution-deep-dive", label: "PRD: Solution deep dive" },
    ],
  },
  {
    n: "4.2",
    id: "safeguards",
    title: "Safeguards",
    body: "Generated code runs in a Vercel Sandbox first, then production. It is GET-only and read-only. The Tool Gateway holds credentials; no model ever sees a token. Automatic gates decide by default (schema valid, tests pass, no secrets, canary clean). Human review is optional and configurable: a person is pulled in when a gate fails, a risk threshold trips, or the customer turns review on. A run has a budget cap and call caps. A kill switch, set through the API (POST /api/system/halt) with no button in Settings, can stop a run and deny all sandboxes. The Monitor can roll a version back.",
    links: [
      { href: "/prd#gates-and-review", label: "PRD 4.4 Automatic gates and optional review" },
      { href: "/prd#failure-kill-switch", label: "PRD 4.6 Failure handling and kill switch" },
      { href: "/prd#auth-setup", label: "PRD: Auth setup" },
      { href: "/prd#error-handling", label: "PRD: Error handling" },
      { href: "/prd#logging", label: "PRD: Logging" },
    ],
  },
  {
    n: "4.3",
    id: "prototype-and-model",
    title: "Prototype and model choice",
    showRoster: true,
    status: "Preview / in progress",
    body: "The Nest prototype uses Calendly as the worked example. It is in preview / in progress. A demo login is not published here. Each agent’s model family is listed below, from the Nest roster. The longer write-up of which model we use and why is in the PRD.",
    links: [
      { href: NEST_PREVIEW_URL, label: "Open the Nest preview", external: true },
      { href: "/prd#ai-model-and-choice", label: "PRD: AI model and choice" },
    ],
  },
];

export const DELIVERABLES_FINAL_NOTE =
  "The two artefacts to open last: the Figma design, and the Nest prototype.";

export const DELIVERABLES_FINAL_LINKS: DeliverableLink[] = [
  { href: FIGMA_DESIGN_URL, label: "Figma design", external: true },
  { href: NEST_PREVIEW_URL, label: "Prototype", external: true },
];
