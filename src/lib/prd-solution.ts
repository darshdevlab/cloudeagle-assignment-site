/**
 * PRD section 4 (Solution). Copy follows the FigJam mermaid in
 * /workspace/cloudeagle/figjam/subflows (4.1–4.6) and the 4.0 overview brief.
 * Agent roles, model families and access come from the Nest roster and HLD.
 * Human review is optional and configurable. Diagrams live at
 * /solution-and-deliverables/flows/4-0.png through 4-6.png.
 * 4-0.png is the existing FigJam overview; 4-1.png–4-6.png are attached later.
 */

export const FIGJAM_BOARD_URL = "https://www.figma.com/board/2x6AGIHovsYTRY3uf4Zmjz";

export const SOLUTION_LEDE =
  "How Nest turns a docs URL into a sandbox-tested connector that is promoted by automatic checks, with human review optional, then synced, monitored and rolled back if it drifts. The step-by-step flows are written now; the FigJam diagrams attach later as image files.";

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
  family: string;
  model: string;
  can: string;
  cannot: string;
};

/** One card per agent in 4.0. Families and limits from the Nest roster and HLD access matrix. */
export const AGENTS_AT_A_GLANCE: AgentGlance[] = [
  {
    name: "Orchestrator",
    family: "OpenAI",
    model: "gpt-6.2-sol",
    can: "Plan the run, route work, watch the run budget and call caps, create or stop sandboxes through the Tool Gateway, and write the audit log.",
    cannot: "See secrets or customer tokens, or run a shell.",
  },
  {
    name: "Doc Reader",
    family: "Anthropic",
    model: "Claude Haiku",
    can: "Read API docs fetched by the gateway and write a typed spec (auth, endpoints, pagination, rate limits).",
    cannot: "Call tools, reach the network itself, or see secrets.",
  },
  {
    name: "Architect",
    family: "Anthropic",
    model: "Claude Opus",
    can: "Read the spec and the connector SDK, and write a design mapped to CloudEagle’s standard model (app, user, licence, last active, usage).",
    cannot: "See secrets, open a sandbox, or touch production.",
  },
  {
    name: "Developer",
    family: "Anthropic",
    model: "Claude Sonnet",
    can: "Write connector code on agent branches, open a PR, and use a fixture-only dev scratch sandbox.",
    cannot: "See a live customer token, merge to main, or reach production.",
  },
  {
    name: "Tester",
    family: "OpenAI",
    model: "gpt-6.1-terra",
    can: "Run the PR in a Vercel Sandbox with a read-only token injected by the gateway, on an egress allowlist, and write test logs.",
    cannot: "Change the code, or call anything outside the allowlist.",
  },
  {
    name: "QA",
    family: "Google",
    model: "Gemini",
    can: "Review the diff (write calls, secret leaks, copied SDK logic) with a different model family from the Developer, and leave an advisory review.",
    cannot: "See secrets, run a sandbox, or stand in for a required human review when policy has review on.",
  },
  {
    name: "DevOps",
    family: "OpenAI",
    model: "gpt-6-luna",
    can: "Tag a version and flip the active production pointer when automatic gates pass (and human review, if the policy required it). Can roll the pointer back.",
    cannot: "Merge or promote when checks are red, or when a required review is missing.",
  },
  {
    name: "Monitor",
    family: "DeepSeek",
    model: "DeepSeek V4.1",
    can: "Watch production syncs for errors, record counts and drift, raise a rollback, and open an issue with a diff and a failing test when the API has changed.",
    cannot: "Change code or flip the production pointer itself.",
  },
];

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
      "Every agent tool or model call is checked first. A kill switch stops the run and denies all sandboxes. Budget and call caps pause the run and alert the admin. Model 429, 5xx and timeouts retry with backoff, then fall over to the next model. Invalid output is rejected and re-asked once. Every path writes to the audit log.",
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

export const SOLUTION_PAGE_TITLE = "Solution and Deliverables";
export const SOLUTION_PAGE_SUBTITLE =
  "The end-to-end Nest workflow, from sign-in through optional review, production and rollback, and where the assignment’s three deliverables live.";

export const DELIVERABLES_INTRO =
  "CloudEagle asked for three deliverables: a Figma design, safeguards, and a prototype with a model choice. This is where they live so far. Nothing here is a live demo login.";

export type DeliverableLink = { href: string; label: string; external?: boolean };

export type SolutionDeliverable = {
  n: string;
  title: string;
  body: string;
  status?: string;
  links: DeliverableLink[];
};

export const SOLUTION_DELIVERABLES: SolutionDeliverable[] = [
  {
    n: "1",
    title: "Figma design",
    body: "How the front end will look, and the user flows behind the application. The workflow diagrams on this page come from the FigJam board. The screen design lives in the Figma prototype file r3bWwQsnFIF5L3UF35MJbn.",
    links: [
      { href: "https://www.figma.com/design/r3bWwQsnFIF5L3UF35MJbn", label: "Open the Figma prototype file", external: true },
      { href: FIGJAM_BOARD_URL, label: "Open the workflow board in FigJam", external: true },
    ],
  },
  {
    n: "2",
    title: "Safeguards",
    body: "Generated code runs in a Vercel Sandbox first, GET-only and read-only, with tokens held by the Tool Gateway. Automatic gates decide by default; human review is optional and configurable. A kill switch can stop a run and deny all sandboxes. Auth, error handling and logging for the generated connector are in the PRD; the longer safeguards and harnessing write-up is still coming there.",
    links: [
      { href: "#gates-and-review", label: "4.4 Automatic gates and optional review" },
      { href: "#failure-kill-switch", label: "4.6 Failure handling and kill switch" },
      { href: "/prd#auth-setup", label: "PRD: Auth setup" },
      { href: "/prd#error-handling", label: "PRD: Error handling" },
      { href: "/prd#logging", label: "PRD: Logging" },
      { href: "/prd#safeguards-and-harnessing", label: "PRD: Safeguards and harnessing (coming next)" },
    ],
  },
  {
    n: "3",
    title: "Prototype and model choice",
    body: "The Nest prototype uses Calendly as the worked example. It is in preview / in progress. A demo login is not published here. Which model each agent uses, and why, will be written in the PRD’s AI model and choice section. The roster in 4.0 already lists each agent’s model family.",
    status: "Preview / in progress",
    links: [
      { href: "/prd#ai-model-and-choice", label: "PRD: AI model and choice (coming next)" },
      { href: "#solution-overview", label: "Agents at a glance" },
    ],
  },
];

export const PRD_SOLUTION_POINTER =
  "The solution workflow — the overview, the agents, and steps 4.0 to 4.6 — and the assignment deliverables now live on their own page, after this PRD.";
