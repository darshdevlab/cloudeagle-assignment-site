/**
 * Assignment Overview copy.
 *
 * "asks" is the official CloudEagle brief, "Using AI to generate the
 * integration code(PM)", verbatim from the document linked in Saloni Singh's
 * 30 Nov 2026 email (Google Doc 1Y2KqOYer9LWudngyclaH9Izu6C6kreVUg6K_AEgPxSs).
 * Nothing is invented on that side.
 *
 * "understood" is wording already published on this site (Start here lede and
 * seven-step flow, plus existing section blurbs). No new claims.
 */

export const BRIEF_TITLE = "AI-Generated Integration Builder";

export const BRIEF_INTRODUCTION =
  "CloudEagle wants to dramatically simplify how customers integrate with SaaS applications. Today, integrations require engineering work because each application has its own APIs, authentication model, rate limits, and data structures.";

export const BRIEF_DETAILS =
  "We want to use AI to generate the integration code for any application using its API documentation.";

export const CALENDLY_DOC_URL =
  "https://developer.calendly.com/api-docs/4b402d5ab3edd-calendly-developer";

export const BRIEF_GENERATE = [
  "API client",
  "Auth setup",
  "Code to retrieve users and usage data",
  "Error handling",
  "Pagination",
  "Logging",
] as const;

/** The assignment brief (Google Doc) the sidebar and heading link to. */
export const ASSIGNMENT_DOC_URL =
  "https://docs.google.com/document/d/1Y2KqOYer9LWudngyclaH9Izu6C6kreVUg6K_AEgPxSs/edit";

export const EXISTING_TITLE =
  "An AI builder for users, usage and licences, safe enough for an IT admin";

export const OVERVIEW_LEDE =
  "The brief, point by point: what CloudEagle asked, what I understood, and how it would work.";

export const EXISTING_LEDE =
  "Paste any app’s API docs, with Calendly as the prototype. AI maps users and usage, a human reviews the mapping and the code, it runs in a sandbox, then it is promoted to production and monitored for doc drift, with an API-only kill switch.";

export const EXISTING_FLOW = [
  { t: "Connect docs", d: "Paste the API docs URL (Calendly prefilled); optional OpenAPI upload." },
  { t: "Parse + mapping review", d: "Auth, endpoints, scopes and rate limits mapped to Users and Usage with confidence; remap or drop before code is written.", gate: true },
  { t: "Auth setup", d: "OAuth or PAT; least-privilege scopes only; secrets in a vault, never in code or logs." },
  { t: "Code review / diff", d: "Client, auth, users + usage, pagination, errors, logging. Nothing runs until this gate passes.", gate: true },
  { t: "Sandbox test", d: "Isolated run with logs, status codes, rate-limit headers and pass/fail assertions." },
  { t: "Promote to prod", d: "Checklist (sandbox green, scopes, owner, rollback) plus human approval.", gate: true },
  { t: "Monitoring", d: "Health, errors, remaining quota, last sync, doc-drift alerts, version history, and an API-only kill switch." },
] as const;

export const EXISTING_SAFEGUARDS_BLURB =
  "Sandbox first, human gates, secrets, audit and an API-only kill switch.";

export const EXISTING_ARCHITECTURE_BLURB =
  "Which model does what, and how the pipeline fits together.";

export const EXISTING_DESIGN_BLURB =
  "Screens, components and the prototype build.";

export const EXISTING_SOLUTION_FLOW = "The seven-screen flow";

export type OverviewPoint = {
  id: string;
  n: string;
  title: string;
  kind: "intro" | "platform" | "deliverables" | "safeguards" | "prototype";
  /** Subtitle (one or two lines) shown under the title. */
  subtitle?: string;
  /** Hidden unless SHOW_EXTRA_POINTS is true. */
  extra?: boolean;
};

/**
 * Points 01 to 03 carry the final copy. "What I understood" is the author's
 * reading; every "brief" block (BRIEF_* above and DELIVERABLE_BRIEFS below) is
 * CloudEagle's own wording from the brief document, verbatim.
 */
export const OVERVIEW_POINTS: OverviewPoint[] = [
  { id: "introduction", n: "1.1", title: "Introduction", kind: "intro", subtitle: "CloudEagle wants an AI-native way to integrate any SaaS app." },
  { id: "platform", n: "1.2", title: "AI-native integration platform", kind: "platform", subtitle: "Not generic integration code, but a platform." },
  { id: "deliverables", n: "1.3", title: "Deliverables", kind: "deliverables", subtitle: "Three things CloudEagle asked for, and what I will build for each." },
  { id: "safeguards", n: "1.4", title: "Safeguards", kind: "safeguards", extra: true },
  { id: "prototype", n: "1.5", title: "Prototype and model", kind: "prototype", extra: true },
];

export const UNDERSTOOD_INTRO =
  "CloudEagle wants to build an AI-native integration platform. You give it any SaaS app's API documentation, and the AI writes the code and completes the integration automatically, without an engineer building each connector by hand.";

export const UNDERSTOOD_PLATFORM =
  "An AI-native platform that takes an app's APIs and documentation and integrates that app with CloudEagle automatically.";

export const DELIVERABLES = [
  {
    id: "deliverable-figma",
    n: "1.3.1",
    title: "Figma design",
    understood: "How the front end will look. I will design the complete front-end screens in Figma, plus the user flows behind the application.",
    brief: "Can you generate the figma on how this will look?",
  },
  {
    id: "deliverable-safeguards",
    n: "1.3.2",
    title: "Safeguards",
    understood:
      "The customer shares their app's API and access, and we integrate it into CloudEagle's platform. Because the AI generates integration code from the customer's input, the customer is effectively acting as a developer. So the safeguards are: run the generated code in a sandbox first, let the admin review and approve it, then run it on production data, with read-only access.",
    brief:
      "What are some of the safe guards one needs to put in here - essentially we are asking customers to be developers - so should we ask them to run it on a sandbox first and then run on prod",
  },
  {
    id: "deliverable-prototype",
    n: "1.3.3",
    title: "Prototype and AI model",
    understood:
      "A working prototype using Calendly as the example, hosted on a free-tier cloud service so reviewers can use it directly. It will also cover which AI model we use and why, how the models are orchestrated, and the agentic framework behind it.",
    brief: "Can you create a prototype - what AI model will you use?",
  },
] as const;

export function visiblePoints(showExtra: boolean): OverviewPoint[] {
  return OVERVIEW_POINTS.filter((p) => !p.extra || showExtra);
}
