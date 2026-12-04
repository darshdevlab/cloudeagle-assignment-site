import { COMPETITOR_ANALYSIS_HREF, SHOW_FULL_SITE } from "@/lib/site-flags";

export type Status = "ready" | "draft" | "pending";
export type NavItem = { title: string; href: string; status?: Status };
export type NavSection = { n: string; title: string; short: string; href: string; status: Status; children?: NavItem[]; blurb: string };

export type Competitor = {
  slug: string; name: string; product: string; heading: string; kind: "full" | "short";
  category: string; video: { duration: string; partial?: boolean };
};

export const competitors: Competitor[] = [
  { slug: "fivetran", name: "Fivetran", product: "Connector SDK + AI tools", heading: "2. Fivetran", kind: "full", category: "ELT SDK", video: { duration: "6:21" } },
  { slug: "airbyte", name: "Airbyte", product: "Connector Builder (AI Assistant)", heading: "1. Airbyte", kind: "full", category: "ELT builder", video: { duration: "7:27" } },
  { slug: "workato", name: "Workato", product: "AIRO custom connectors", heading: "4. Workato", kind: "full", category: "Enterprise iPaaS", video: { duration: "3:15", partial: true } },
  { slug: "ampersand", name: "Ampersand", product: "Andi (beta)", heading: "5. Ampersand", kind: "full", category: "Embedded / agent integrations", video: { duration: "6:26" } },
  { slug: "nango", name: "Nango", product: "Integration layer for agents", heading: "7. Nango", kind: "full", category: "Agent / product integrations", video: { duration: "5:39" } },
  { slug: "dlthub", name: "dltHub", product: "AI Harness / REST API source", heading: "3. dltHub", kind: "full", category: "ELT harness", video: { duration: "4:39" } },
];

export const statusLabel: Record<Status, string> = { ready: "Ready", draft: "Draft", pending: "Outline" };

export const sections: NavSection[] = [
  { n: "01", title: "About me", short: "About me", href: "/", status: "ready", blurb: "Who I am, what I have done, and how to reach me." },
  { n: "02", title: "Assignment Overview", short: "Overview", href: "/start", status: "draft", blurb: "The CloudEagle brief, point by point, and what we understood.",
    children: [ { title: "Introduction", href: "/start#introduction" }, { title: "Generate the integration code", href: "/start#details" }, { title: "How this will look", href: "/start#figma" }, { title: "Safeguards", href: "/start#safeguards" }, { title: "Prototype and model", href: "/start#prototype" } ] },
  { n: "03", title: "Competitor analysis and teardown", short: "Competitors", href: "/competitors", status: "ready", blurb: "Six hands-on teardowns, three adjacent tools, a comparison table and the gaps no one fills.",
    children: [
      { title: "Competitor index", href: "/competitors" },
      ...competitors.map((c) => ({ title: c.name, href: `/competitors/${c.slug}` })),
      { title: "Adjacent tools", href: "/competitors/adjacent" },
      { title: "Comparison table", href: "/competitors/comparison" },
      { title: "Market problems and gaps", href: "/competitors/market-gaps" },
    ] },
  { n: "04", title: "Problem teardown", short: "Problem", href: "/problem", status: "pending", blurb: "Personas, journey mapping and pain points.",
    children: [ { title: "Personas", href: "/problem#personas" }, { title: "Journey map", href: "/problem#journey" }, { title: "Pain points", href: "/problem#pain-points" } ] },
  { n: "05", title: "Solution brainstorming", short: "Solution", href: "/solution", status: "pending", blurb: "Flows and options for the AI integration builder.",
    children: [ { title: "Options considered", href: "/solution#options" }, { title: "The seven-screen flow", href: "/solution#flow" } ] },
  { n: "06", title: "Safeguards and trust", short: "Safeguards", href: "/safeguards", status: "pending", blurb: "Sandbox first, human gates, secrets, audit and an API-only kill switch." },
  { n: "07", title: "AI model choice and architecture", short: "Model + architecture", href: "/architecture", status: "pending", blurb: "Which model does what, and how the pipeline fits together." },
  { n: "08", title: "Design system and build", short: "Design system", href: "/design-system", status: "pending", blurb: "Screens, components and the prototype build." },
  { n: "09", title: "Simulation", short: "Simulation", href: "/simulation", status: "pending", blurb: "Placeholder. The format of this section is still open." },
  { n: "10", title: "Metrics, rollout and roadmap", short: "Metrics + roadmap", href: "/roadmap", status: "pending", blurb: "Success metrics, rollout plan, and the path to an AI-native CMDB." },
];

/** Flat reading order used for prev/next. */
export const readingOrder: { title: string; href: string; n: string }[] = sections.flatMap((s) =>
  s.n === "03" ? (s.children ?? []).map((c) => ({ title: c.title === "Competitor index" ? "Competitor index" : c.title, href: c.href, n: s.n })) : [{ title: s.title, href: s.href, n: s.n }],
);

export function neighbours(href: string) {
  const i = readingOrder.findIndex((r) => r.href === href);
  return { prev: i > 0 ? readingOrder[i - 1] : null, next: i >= 0 && i < readingOrder.length - 1 ? readingOrder[i + 1] : null, index: i, total: readingOrder.length };
}

/** Column index in the side-by-side comparison table. */
export const comparisonIndex: Record<string, number> = {
  airbyte: 0, fivetran: 1, dlthub: 2, workato: 3, ampersand: 4, merge: 5, nango: 6, zylo: 7, zluri: 8,
};

export const SCORE_DIMS = [
  "Public AI docs→connector?",
  "Users / usage / licences",
  "IT-admin UI",
  "Sandbox / limited first run",
  "Human review / promotion gate",
  "Self-serve to try",
];

/** New second page: shown while SHOW_FULL_SITE is false. The full-site tree keeps its own /competitors section. */
export const competitorAnalysisSection: NavSection = {
  n: "02", title: "Competitor analysis", short: "Competitor analysis", href: COMPETITOR_ANALYSIS_HREF, status: "ready",
  blurb: "A hands-on walkthrough, a page for each product with its recording and screens, and the gap none of them fills.",
};

/** Sections shown in the sidebar. Hidden items are not deleted. */
export function visibleSections(): NavSection[] {
  if (SHOW_FULL_SITE) return sections;
  return [
    ...sections.filter((s) => s.href === "/start").map((s) => ({ ...s, n: "01", children: undefined })),
    competitorAnalysisSection,
  ];
}
