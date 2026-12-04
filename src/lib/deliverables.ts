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
import { AGENT_PAGES, SAFEGUARD_PAGES, WORKFLOW_PAGES, type DeepMeta } from "./harness";
import { FIGJAM_BOARD_URL, FIGMA_DESIGN_URL, OVERVIEW_ALT } from "./prd-solution";

/** Public Nest app. */
export const NEST_APP_URL = "https://nest.darshdave.com";

/** Merged Demo API pull request, used from Test mode. */
export const NEST_DEMO_PR_URL = "https://github.com/nest-integrations-demo/integrations/pull/1";

/** Clickable Nest prototype in Figma, starting at the login frame. */
export const FIGMA_PROTO_URL =
  "https://www.figma.com/proto/r3bWwQsnFIF5L3UF35MJbn?node-id=149-2&starting-point-node-id=149%3A2";

/** In-page embed of the desktop prototype. */
export const FIGMA_EMBED_URL =
  `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(FIGMA_PROTO_URL)}`;

export const DELIVERABLES_PAGE_TITLE = "Deliverables";
export const DELIVERABLES_PAGE_SUBTITLE =
  "The Figma outcome, the AI integration, and the working Nest prototype.";

export const DELIVERABLES_INTRO =
  "Everything CloudEagle asked for as a deliverable: the Figma design and workflows, the AI integration (agents and models, harnessing and safeguards, workflows, context, memory and prompts), and the working prototype with how to use it in Test and Live mode. The agent and guardrail pages are generated from the Nest code, so they say plainly which parts are enforced today and which are not.";

/**
 * Reserved slots on the prototype pages. Set a URL here and the slot renders the embed.
 * Leave the video URL empty until Darsh approves the walkthrough cut. The Figma slot
 * uses the live prototype embed.
 */
export const PROTOTYPE_VIDEO_EMBED_URL = "";
/** Self-hosted walkthrough (static asset, plays without any sign-in). About 9 min 45 s, 1920x1080. */
export const PROTOTYPE_VIDEO_SRC = "/media/walkthrough/nest-walkthrough.mp4";
export const PROTOTYPE_VIDEO_POSTER = "/media/walkthrough/nest-walkthrough.poster.jpg";
export const PROTOTYPE_FIGMA_EMBED_URL = FIGMA_EMBED_URL;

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
  body?: string;
  notes?: string[];
  links?: DeliverableLink[];
  showOverview?: boolean;
  showAgents?: boolean;
  /** Show the reserved end-to-end video slot and the Figma screens slot. */
  mediaSlots?: boolean;
  /** Show the in-page Figma prototype embed and its open links. */
  figmaEmbed?: boolean;
  /** Real screenshots of the Nest app, shown as a grid. */
  screens?: { file: string; caption: string }[];
  steps?: { who: string; does: string }[];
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
  figmaEmbed: true,
  body:
    "The screen designs, the design system, and the user journeys live in the Figma design file. The clickable prototype below starts at login and follows the same Test and Live paths as Nest. The workflow diagrams live in the FigJam board and are also shown in PRD section 4, because those diagrams explain the solution. They are not a substitute for the screen designs CloudEagle asked for.",
  links: [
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
        "The Test user journey is the path an admin follows in Test mode, where every model step is a scripted scenario on simulated Demo API data: sign in, open Integrations, read a finished run, start a new integration, approve at the gates, and read the agents and the audit trail. The screens below are from the running Nest app. The Figma design file holds the Nest screens and the Design System page (colour, spacing, radius, text styles, buttons, status badges and inputs).",
      steps: [
        { who: "Admin", does: "Signs in and lands on Integrations." },
        { who: "Admin", does: "Opens the Demo API thread to read the spec, the design popup and the sandbox result." },
        { who: "Admin", does: "Starts New integration and chooses a scenario and a review policy." },
        { who: "Admin", does: "Approves or rejects at the gates and sees the run state change." },
        { who: "Admin", does: "Reads the audit trail and spend, with simulated numbers labelled as simulated." },
      ],
      screens: [
        { file: "01-login", caption: "Sign in" },
        { file: "02-integrations", caption: "Integrations list" },
        { file: "03-demo-api-thread", caption: "A finished run thread" },
        { file: "04-doc-popup-hld", caption: "The design popup (HLD)" },
        { file: "05-new-integration", caption: "New integration" },
      ],
      links: [
        { href: FIGMA_PROTO_URL, label: "Open the desktop prototype", external: true },
        { href: FIGMA_DESIGN_URL, label: "Open the Figma design", external: true },
      ],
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
        "The Live user journey is what an admin follows in Live mode: save the keys, start an integration from a docs URL, watch the agents work, paste the vendor token when asked, and follow the run to a pull request and real records. The screens below are from the running Nest app. The Figma design file holds the same screens (Login, Audit and spend, Agent Army, the agent popup and Settings are confirmed captures).",
      steps: [
        { who: "Admin", does: "Saves the model key and the GitHub token in Settings." },
        { who: "Admin", does: "Starts New integration with a docs URL and a review policy." },
        { who: "Nest", does: "Runs the agents and the sandbox, repairing the code when a check fails." },
        { who: "Admin", does: "Pastes a read-only vendor token into the credential card." },
        { who: "Nest", does: "Reads the real API, opens the pull request and waits for the checks." },
        { who: "Admin", does: "Approves if review is on, then reads Data, Monitoring and Audit and spend." },
      ],
      screens: [
        { file: "13-agents-view", caption: "Agent Army, with model, fallbacks and call status" },
        { file: "06-data", caption: "Data" },
        { file: "07-monitoring", caption: "Monitoring" },
        { file: "08-alerts", caption: "Alerts" },
        { file: "09-infra", caption: "Infra" },
        { file: "10-audit-spend", caption: "Audit and spend" },
        { file: "12-settings", caption: "Settings: keys and tokens" },
      ],
      links: [
        { href: FIGMA_PROTO_URL, label: "Open the desktop prototype", external: true },
        { href: FIGMA_DESIGN_URL, label: "Open the Figma design", external: true },
      ],
    },
  ],
};

const asPage = (m: DeepMeta, section: string): DeliverablePage => ({
  n: m.n,
  id: m.id,
  href: m.href,
  title: m.title,
  section,
  subtitle: m.subtitle,
  tileLine: m.tileLine,
});

export const AI_INTEGRATION: DeliverablePage = {
  n: "4.2",
  id: "ai-integration",
  href: DELIV_AI_HREF,
  title: "AI Integration",
  section: "Deliverables",
  subtitle: "The agents and their models, the harness and safeguards around them, and how a run works.",
  tileLine: "Agents and models, harnessing and safeguards, workflows, context, memory and prompts.",
  body:
    "Nest is a team of eight roles run by an Orchestrator, with a Vercel Sandbox, a firewall, strict schemas and optional human review around them. These pages are generated from the Nest code. For every agent they show the model and why, where it runs, what it can and cannot touch, its tools, its rules, how it keeps context, how it decides, and its full system prompt.",
  notes: [
    "Three questions CloudEagle asked are answered directly. Which model and why: 4.2.1. What safeguards are needed when customers act as developers, and sandbox first then production: 4.2.2. How the agents work together, what they remember and what they are told: 4.2.3.",
  ],
  links: [
    { href: "https://nest.darshdave.com/army", label: "Open the Agents screen in Nest", external: true },
  ],
  children: [
    {
      n: "4.2.1",
      id: "agents-and-models",
      href: DELIV_AGENTS_HREF,
      title: "Agents and their model selection and reasoning",
      section: "AI Integration",
      subtitle: "The eight agents, their models and fallbacks, and why each was chosen.",
      tileLine: "The roster, models, fallbacks, and one page per agent.",
      children: AGENT_PAGES.map((m) => asPage(m, "Agents")),
    },
    {
      n: "4.2.2",
      id: "harnessing-and-safeguards",
      href: DELIV_SAFEGUARDS_HREF,
      title: "Harnessing and safeguards",
      section: "AI Integration",
      subtitle: "How the agents are harnessed, what each can touch, every guardrail, and sandbox first then production.",
      tileLine: "The harness, access and tools, the guardrail catalogue, and sandbox to production.",
      children: SAFEGUARD_PAGES.map((m) => asPage(m, "Harnessing and safeguards")),
    },
    {
      n: "4.2.3",
      id: "workflows-context-memory",
      href: DELIV_PROMPTS_HREF,
      title: "Workflows, context, memory, instructions and prompts",
      section: "AI Integration",
      subtitle: "Run states and handoffs, what each call receives and keeps, and the exact prompts.",
      tileLine: "Workflows and decisions, context and memory, and every system prompt in full.",
      children: WORKFLOW_PAGES.map((m) => asPage(m, "Workflows, context, memory and prompts")),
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
  mediaSlots: true,
  body:
    "The prototype is Nest, at nest.darshdave.com. Test mode uses simulated Demo API data and no real model or vendor call, and there is a real merged pull request for that Demo API. Live mode runs the real pipeline: it reads docs, calls models through OpenRouter, tests in a Vercel Sandbox, reads the real vendor API and opens a pull request on GitHub. Calendly is the worked example in the design.",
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
      subtitle: "Sign in, switch to Test mode, and run the simulated Demo API scenarios.",
      tileLine: "How to open Test mode, what is simulated, and the merged Demo API pull request.",
      mediaSlots: true,
      body:
        'Nest has no public sign-up, so account details for reviewers are provided with the assignment submission, not published on this site. Sign in at nest.darshdave.com, choose Test in the mode switch at the bottom of the sidebar, and open Integrations. In Test mode every model step is a scripted scenario and every number is labelled simulated. A real pull request, "Read Demo API items" (pull request 1 on nest-integrations-demo/integrations), was merged for the Demo API and is linked below.',
      steps: [
        { who: "You", does: "Sign in and keep the mode switch on Test." },
        { who: "You", does: "Open Integrations and choose the Demo API thread to see a finished run: the spec, the design popup, the sandbox result and the pull request." },
        { who: "You", does: "Start New integration to run a scripted scenario: a clean run, a run with a repair loop, a QA rejection or a human rejection." },
        { who: "You", does: "Approve or reject at the gates, and watch the run states change." },
        { who: "You", does: "Open Agent Army for the model, prompt, tools and guardrails of each agent, and Audit and spend for the trail. Spend in Test mode is marked simulated." },
      ],
      screens: [
        { file: "01-login", caption: "Sign in" },
        { file: "02-integrations", caption: "Integrations" },
        { file: "03-demo-api-thread", caption: "The Demo API run thread" },
        { file: "05-new-integration", caption: "New integration" },
      ],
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
      subtitle: "Add the keys, start an integration from a docs URL, and follow it to a pull request.",
      tileLine: "The Live steps: keys, docs URL, vendor token, sandbox, pull request.",
      mediaSlots: true,
      body:
        "Sign in as above and switch the mode to Live. A Live run needs three things the admin provides, and Nest shows a clear waiting state for each one that is missing. This page describes the steps the code runs. It does not claim a particular completed run: whether a run starts on a given deployment depends on a model key being saved.",
      steps: [
        { who: "You", does: "In Settings, save the OpenRouter key for the model calls. Without it a run shows Add a key and no model is called." },
        { who: "You", does: "In Settings, save a GitHub token for the integrations repository so Nest can open the pull request. Without it the run waits for GitHub access." },
        { who: "You", does: "Start New integration: name it, paste a docs URL (or text or a file) and choose automatic checks or human review." },
        { who: "Nest", does: "Doc Reader writes the spec, Architect writes the design, Developer writes the connector. A static review and a sandbox contract test run, with repairs if needed." },
        { who: "You", does: "Paste a read-only vendor token into the credential card when the run asks for it. Only the last four characters are shown afterwards." },
        { who: "Nest", does: "A second sandbox stage reads the real API with GET only, then Nest opens a pull request and waits for the repository checks." },
        { who: "You", does: "Approve if review is on. With automatic checks and all checks green, Nest merges." },
        { who: "You", does: "Open Data and Monitoring for the real records, and Audit and spend for the trail and the real cost of each call." },
      ],
      screens: [
        { file: "13-agents-view", caption: "Agent Army, with model, fallbacks and call status" },
        { file: "06-data", caption: "Data" },
        { file: "07-monitoring", caption: "Monitoring" },
        { file: "10-audit-spend", caption: "Audit and spend" },
        { file: "12-settings", caption: "Settings: keys and tokens" },
      ],
      links: [{ href: NEST_APP_URL, label: "Open Nest", external: true }],
    },
  ],
};

export const DELIVERABLES_SECTIONS: DeliverablePage[] = [FIGMA_OUTCOME, AI_INTEGRATION, PROTOTYPE];

const flatten = (pages: DeliverablePage[]): { href: string; title: string }[] =>
  pages.flatMap((p) => [{ href: p.href, title: p.title }, ...flatten(p.children ?? [])]);

/** Linear order for prev/next, matching Competitor analysis. */
export const DELIVERABLES_SEQUENCE: { href: string; title: string }[] = [
  { href: DELIVERABLES_HREF, title: "Deliverables" },
  ...flatten(DELIVERABLES_SECTIONS),
];

export const OVERVIEW_FLOW_ALT = OVERVIEW_ALT;
export { FIGJAM_BOARD_URL, FIGMA_DESIGN_URL, DELIVERABLES_HREF };
