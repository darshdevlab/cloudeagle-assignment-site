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

export const EXISTING_TITLE =
  "An AI builder for users, usage and licences, safe enough for an IT admin";

export const OVERVIEW_LEDE =
  "The brief, point by point: what CloudEagle asked, what I understood, and how it would work.";

export const EXISTING_LEDE =
  "Paste any app’s API docs, with Calendly as the prototype. AI maps users and usage, a human reviews the mapping and the code, it runs in a sandbox, then it is promoted to production and monitored for doc drift, with a kill switch.";

export const EXISTING_FLOW = [
  { t: "Connect docs", d: "Paste the API docs URL (Calendly prefilled); optional OpenAPI upload." },
  { t: "Parse + mapping review", d: "Auth, endpoints, scopes and rate limits mapped to Users and Usage with confidence; remap or drop before code is written.", gate: true },
  { t: "Auth setup", d: "OAuth or PAT; least-privilege scopes only; secrets in a vault, never in code or logs." },
  { t: "Code review / diff", d: "Client, auth, users + usage, pagination, errors, logging. Nothing runs until this gate passes.", gate: true },
  { t: "Sandbox test", d: "Isolated run with logs, status codes, rate-limit headers and pass/fail assertions." },
  { t: "Promote to prod", d: "Checklist (sandbox green, scopes, owner, rollback) plus human approval.", gate: true },
  { t: "Monitoring", d: "Health, errors, remaining quota, last sync, doc-drift alerts, version history, kill switch." },
] as const;

export const EXISTING_SAFEGUARDS_BLURB =
  "Sandbox first, human gates, secrets, audit and kill switch.";

export const EXISTING_ARCHITECTURE_BLURB =
  "Which model does what, and how the pipeline fits together.";

export const EXISTING_DESIGN_BLURB =
  "Screens, components and the prototype build.";

export const EXISTING_SOLUTION_FLOW = "The seven-screen flow";

export type OverviewPoint = {
  id: string;
  n: string;
  title: string;
  briefLabel: string;
  understoodLabel: string;
  kind: "intro" | "generate" | "look" | "safeguards" | "prototype";
};

export const OVERVIEW_POINTS: OverviewPoint[] = [
  { id: "introduction", n: "01", title: "Introduction", briefLabel: "What the brief asks", understoodLabel: "What we understood", kind: "intro" },
  { id: "details", n: "02", title: "Generate the integration code", briefLabel: "What the brief asks", understoodLabel: "What we understood", kind: "generate" },
  { id: "figma", n: "03", title: "How this will look", briefLabel: "What the brief asks", understoodLabel: "What we understood", kind: "look" },
  { id: "safeguards", n: "04", title: "Safeguards", briefLabel: "What the brief asks", understoodLabel: "What we understood", kind: "safeguards" },
  { id: "prototype", n: "05", title: "Prototype and model", briefLabel: "What the brief asks", understoodLabel: "What we understood", kind: "prototype" },
];
