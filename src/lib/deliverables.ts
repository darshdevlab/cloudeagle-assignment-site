import {
  DELIVERABLES_HREF,
  DELIV_AGENTS_HREF,
  DELIV_AI_HREF,
  DELIV_FIGMA_HREF,
  DELIV_LIVE_DESIGN_HREF,
  DELIV_LIVE_USE_HREF,
  DELIV_PROMPTS_HREF,
  DELIV_PROTOTYPE_HREF,
  DELIV_SAFEGUARDS_HREF,
  DELIV_TEST_DESIGN_HREF,
  DELIV_TEST_USE_HREF,
  DELIV_WORKFLOWS_HREF,
} from "./site-flags";
import { FIGJAM_BOARD_URL, FIGMA_DESIGN_URL, OVERVIEW_ALT } from "./prd-solution";

/** Public Nest app. */
export const NEST_APP_URL = "https://nest.darshdave.com";

/** Merged Demo API pull request, used from Test mode. */
export const NEST_DEMO_PR_URL = "https://github.com/nest-integrations-demo/integrations/pull/1";

export const DELIVERABLES_PAGE_TITLE = "Deliverables";
export const DELIVERABLES_PAGE_SUBTITLE =
  "The Figma outcome, the AI integration, and the Nest prototype. Where we do not yet have the write-up, the subsection is left empty.";

export const DELIVERABLES_INTRO =
  "This page is the assignment Deliverables index. It uses only facts we already have: the Figma design and FigJam workflows, the PRD, the model choice and HLD guardrails work, the agent roster, and the Nest prototype. Empty subsections are marked To be added, not filled with guesses.";

export type DeliverableLink = { href: string; label: string; external?: boolean };

export type DeliverablePage = {
  n: string;
  id: string;
  href: string;
  title: string;
  /** Label shown in the ViewHeader kicker, like "Competitor analysis" or "Competitor by competitor". */
  section: string;
  subtitle?: string;
  tileLine: string;
  empty?: boolean;
  body?: string;
  notes?: string[];
  links?: DeliverableLink[];
  showOverview?: boolean;
  showAgents?: boolean;
  children?: DeliverablePage[];
};

export const FIGMA_OUTCOME: DeliverablePage = {
  n: "4.1",
  id: "figma-outcome",
  href: DELIV_FIGMA_HREF,
  title: "Figma Outcome",
  section: "Deliverables",
  subtitle: "Screen designs, the design system, and the Test and Live user journeys.",
  tileLine: "The Figma design file, the Design System, and the FigJam workflows.",
  body:
    "The screen designs, the design system, and the user journeys live in the Figma design file. The workflow diagrams live in the FigJam board and are also shown in PRD section 4, because those diagrams explain the solution. They are not a substitute for the screen designs CloudEagle asked for.",
  links: [
    { href: FIGMA_DESIGN_URL, label: "Open the Figma design", external: true },
    { href: FIGJAM_BOARD_URL, label: "Open the workflow board in FigJam", external: true },
    { href: "/prd#solution-deep-dive", label: "PRD: Solution deep dive" },
  ],
  children: [
    {
      n: "4.1.1",
      id: "workflows",
      href: DELIV_WORKFLOWS_HREF,
      title: "Workflows",
      section: "Figma Outcome",
      subtitle: "The end-to-end workflow and the step-by-step flows in FigJam and the PRD.",
      tileLine: "The overview diagram, the FigJam board, and links to PRD 4.1 to 4.6.",
      body:
        "The end-to-end workflow and the step-by-step flows (4.1 to 4.6) are in the FigJam board. The overview is below. The same diagrams, with the written walkthrough, are in PRD section 4.",
      showOverview: true,
      links: [
        { href: FIGJAM_BOARD_URL, label: "Open the workflow board in FigJam", external: true },
        { href: "/prd#solution-brainstorming", label: "PRD 4.0 Solution brainstorming and overview" },
        { href: "/prd#user-gets-in", label: "PRD 4.1 User gets in" },
        { href: "/prd#docs-and-spec", label: "PRD 4.2 Docs and the spec" },
        { href: "/prd#build-test-fix", label: "PRD 4.3 Build, test and fix" },
        { href: "/prd#gates-and-review", label: "PRD 4.4 Gates and optional review" },
        { href: "/prd#prod-monitor-rollback", label: "PRD 4.5 Sync, monitor, rollback" },
        { href: "/prd#failure-kill-switch", label: "PRD 4.6 Failure and kill switch" },
      ],
    },
    {
      n: "4.1.2",
      id: "test-design",
      href: DELIV_TEST_DESIGN_HREF,
      title: "Test design and user journey",
      section: "Figma Outcome",
      subtitle: "The Test journey in the Figma design file.",
      tileLine: "The Test user journey and the Design System in the Figma file.",
      body:
        "The Nest screens, including the Test user journey, are in the Figma design file, together with the Design System page (colour, spacing, radius, text styles, and core components such as buttons, badges and inputs). Open the file to review the Test journey. A separate, annotated walkthrough of that journey is to be added here.",
      links: [{ href: FIGMA_DESIGN_URL, label: "Open the Figma design", external: true }],
    },
    {
      n: "4.1.3",
      id: "live-design",
      href: DELIV_LIVE_DESIGN_HREF,
      title: "Live design and user journey",
      section: "Figma Outcome",
      subtitle: "The Live journey in the Figma design file.",
      tileLine: "The Live user journey and confirmed screens captured into the Figma file.",
      body:
        "The Live user journey is in the same Figma design file. Screens captured from the Nest app into that file include Login, Audit and spend, Agent Army, the agent popup, and Settings. Other captured frames in the file have not all been mapped with the same confidence, so they are not listed here. A separate, annotated Live journey is to be added here.",
      links: [{ href: FIGMA_DESIGN_URL, label: "Open the Figma design", external: true }],
    },
  ],
};

export const AI_INTEGRATION: DeliverablePage = {
  n: "4.2",
  id: "ai-integration",
  href: DELIV_AI_HREF,
  title: "AI Integration",
  section: "Deliverables",
  subtitle: "The agent roster, model choice, and the safeguards around the harness.",
  tileLine: "Agents, model selection and reasoning, and the harnessing and safeguards.",
  body:
    "Nest uses a set of agents behind a Tool Gateway, with automatic gates and optional human review. The roster, model families, and the safeguards are summarised in the pages below. The longer solution write-up is in the PRD. The model choice and HLD work is the source for the reasoning and the named gates.",
  children: [
    {
      n: "4.2.1",
      id: "agents-and-models",
      href: DELIV_AGENTS_HREF,
      title: "Agents and their model selection and reasoning",
      section: "AI Integration",
      subtitle: "The eight agents, their model families, and why they were chosen.",
      tileLine: "The Nest roster, split model families, and labelled run-cost estimates.",
      body:
        "There are eight agents: Orchestrator, Doc Reader, Architect, Developer, Tester, QA, DevOps and Monitor. Each one is on a named model family in the roster below, taken from the Nest roster used in the PRD.",
      notes: [
        "We put Developer, Tester and QA on three different model families (Anthropic, OpenAI and Google) so one model's blind spot is not repeated at every check. Models propose; deterministic code decides: schema checks, tests, GET-only, no secrets, and a canary. The Orchestrator plans the run, routes work, and watches the run budget and call caps. The Tool Gateway holds credentials, so no model sees a customer token.",
        "A run has a budget cap and call caps. The starting figures in the HLD are a hard stop at $5 per run, with a lean-profile target under $2. Both are estimates, not measured production costs.",
      ],
      showAgents: true,
      links: [
        { href: "/prd#solution-brainstorming", label: "PRD: Solution brainstorming and agents" },
      ],
    },
    {
      n: "4.2.2",
      id: "harnessing-and-safeguards",
      href: DELIV_SAFEGUARDS_HREF,
      title: "Harnessing and safeguards",
      section: "AI Integration",
      subtitle: "Sandbox first, then production, with automatic gates and optional review.",
      tileLine: "Sandbox, Tool Gateway, automatic gates, optional review, and the kill switch.",
      body:
        "Generated code runs in a Vercel Sandbox first, then production. The sandbox is GET-only and read-only, with an egress allowlist. The Tool Gateway holds credentials, allowlists hosts, and writes the audit log. Automatic gates decide by default (schema valid, tests pass, no secrets, canary clean). Human review is optional and configurable: a person is pulled in when a gate fails, a risk threshold trips, or the customer turns review on.",
      notes: [
        "The model choice and HLD work also names promotion gates. G2 is promote to production: in that document it is a human approval of the code diff before the production pointer flips. G3 is a separate human approval if a connector would need write scope, and it is never combined with G2. Spend is handled as a per-run budget cap (the $5 hard stop above is an estimate), not as the name of G2.",
        "A kill switch can stop a run and deny all sandboxes. The Monitor can roll a version back.",
      ],
      links: [
        { href: "/prd#gates-and-review", label: "PRD 4.4 Gates and optional review" },
        { href: "/prd#failure-kill-switch", label: "PRD 4.6 Failure and kill switch" },
        { href: "/prd#auth-setup", label: "PRD: Auth setup" },
        { href: "/prd#error-handling", label: "PRD: Error handling" },
        { href: "/prd#logging", label: "PRD: Logging" },
      ],
    },
    {
      n: "4.2.3",
      id: "workflows-context-memory",
      href: DELIV_PROMPTS_HREF,
      title: "Workflows, context, memory, instructions and prompts",
      section: "AI Integration",
      subtitle: "The write-up for this subsection is not ready yet.",
      tileLine: "To be added.",
      empty: true,
      body: "To be added",
    },
  ],
};

export const PROTOTYPE: DeliverablePage = {
  n: "4.3",
  id: "prototype",
  href: DELIV_PROTOTYPE_HREF,
  title: "Prototype",
  section: "Deliverables",
  subtitle: "How to use Nest in Test mode and in Live mode.",
  tileLine: "The Nest app, Test mode with Demo API data, and Live mode.",
  body:
    "The prototype is Nest, at nest.darshdave.com. Calendly is the worked example. Test mode uses simulated Demo API data, and there is a real merged pull request for that Demo API. Live mode is available in the app. Real model testing on Live is in progress, so this page does not claim that a Live model run works.",
  links: [
    { href: NEST_APP_URL, label: "Open Nest", external: true },
    { href: NEST_DEMO_PR_URL, label: "Merged Demo API pull request", external: true },
  ],
  children: [
    {
      n: "4.3.1",
      id: "test-how-to-use",
      href: DELIV_TEST_USE_HREF,
      title: "Test: how to use",
      section: "Prototype",
      subtitle: "Sign in, switch to Test mode, and use the simulated Demo API data.",
      tileLine: "How to open Test mode and the merged Demo API pull request.",
      body:
        'Open Nest at nest.darshdave.com and sign in. Reviewer login: to be added. Switch to Test mode. In Test mode the app uses simulated Demo API data. A real merged pull request, "Read Demo API items" (pull request 1 on nest-integrations-demo/integrations), is at the link below. Public sign-up is not offered; use the reviewer account once it is published here.',
      links: [
        { href: NEST_APP_URL, label: "Open Nest", external: true },
        { href: NEST_DEMO_PR_URL, label: "Merged Demo API pull request", external: true },
      ],
    },
    {
      n: "4.3.2",
      id: "live-how-to-use",
      href: DELIV_LIVE_USE_HREF,
      title: "Live: how to use",
      section: "Prototype",
      subtitle: "How to enter Live mode. A working Live model run is not verified here.",
      tileLine: "How to enter Live mode. A Live model run is not claimed.",
      body:
        "Open Nest at nest.darshdave.com and sign in. Reviewer login: to be added. Switch to Live mode. This subsection is only how to enter Live mode. Real model testing on Live is in progress right now, so a working Live model run is not verified here and is not claimed.",
      links: [{ href: NEST_APP_URL, label: "Open Nest", external: true }],
    },
  ],
};

export const DELIVERABLES_SECTIONS: DeliverablePage[] = [FIGMA_OUTCOME, AI_INTEGRATION, PROTOTYPE];

/** Linear order for prev/next, matching Competitor analysis. */
export const DELIVERABLES_SEQUENCE: { href: string; title: string }[] = [
  { href: DELIVERABLES_HREF, title: "Deliverables" },
  ...DELIVERABLES_SECTIONS.flatMap((s) => [
    { href: s.href, title: s.title },
    ...(s.children ?? []).map((c) => ({ href: c.href, title: c.title })),
  ]),
];

export const OVERVIEW_FLOW_ALT = OVERVIEW_ALT;
export { FIGJAM_BOARD_URL, FIGMA_DESIGN_URL, DELIVERABLES_HREF };
