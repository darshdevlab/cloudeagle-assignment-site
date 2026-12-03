/**
 * Single switch for whether the full assignment site is visible.
 * false: only the Assignment Overview (/start) appears in the nav;
 * every other section route is hidden (not deleted) and redirects to /start.
 * / stays reachable so the opening screen and intro-to-Overview click still work.
 * Flip to true to restore every section, route and nav item.
 * When this is false, vercel.json must 308 the hidden routes and their
 * .txt/.html exports to /start. /media stays public: the visible competitor
 * pages embed the redacted walkthroughs and screenshot galleries from there.
 * When SHOW_FULL_SITE is true, remove those hidden-route redirects.
 * scripts/check-hidden-redirects.mjs checks the two stay in sync.
 */
export const SHOW_FULL_SITE = false;

/**
 * The Overview is three points (01 Introduction, 02 AI-native integration
 * platform, 03 Deliverables). The two older points after them (Safeguards and
 * Prototype and model) are hidden, not deleted. Set true to render them again.
 */
export const SHOW_EXTRA_POINTS = false;

export const OVERVIEW_HREF = "/start";

/** Second page of the trimmed site. Not under /competitors, which stays hidden and 308-redirected. */
export const COMPETITOR_ANALYSIS_HREF = "/competitor-analysis";

/** Third page of the trimmed site: the PRD. */
export const PRD_HREF = "/prd";

/** Fourth page of the trimmed site: Deliverables. */
export const DELIVERABLES_HREF = "/deliverables";
/** Previous path for the fourth page. vercel.json and the page redirect it to /deliverables. */
export const SOLUTION_HREF = "/solution-and-deliverables";

/** Legacy Deliverables URLs that should land on /deliverables, not /start or /prd. */
export const REDIRECT_TO_DELIVERABLES: readonly string[] = [SOLUTION_HREF];

/** Deliverables views. Each subsection is its own page, same pattern as Competitor analysis. */
export const DELIV_FIGMA_HREF = `${DELIVERABLES_HREF}/figma-outcome`;
export const DELIV_WORKFLOWS_HREF = `${DELIV_FIGMA_HREF}/workflows`;
export const DELIV_TEST_DESIGN_HREF = `${DELIV_FIGMA_HREF}/test-design`;
export const DELIV_LIVE_DESIGN_HREF = `${DELIV_FIGMA_HREF}/live-design`;
export const DELIV_AI_HREF = `${DELIVERABLES_HREF}/ai-integration`;
export const DELIV_AGENTS_HREF = `${DELIV_AI_HREF}/agents-and-models`;
export const DELIV_SAFEGUARDS_HREF = `${DELIV_AI_HREF}/harnessing-and-safeguards`;
export const DELIV_PROMPTS_HREF = `${DELIV_AI_HREF}/workflows-context-memory`;
export const DELIV_PROTOTYPE_HREF = `${DELIVERABLES_HREF}/prototype`;
export const DELIV_TEST_USE_HREF = `${DELIV_PROTOTYPE_HREF}/test-how-to-use`;
export const DELIV_LIVE_USE_HREF = `${DELIV_PROTOTYPE_HREF}/live-how-to-use`;

/** Agent ids, in roster order. Each has its own page under 4.2.1. */
export const AGENT_IDS = ["orchestrator", "doc-reader", "architect", "developer", "tester", "qa", "devops", "monitor"] as const;
export const DELIV_SAFEGUARD_SLUGS = ["harness", "access-and-tools", "guardrails", "sandbox-to-production"] as const;
export const DELIV_WORKFLOW_SLUGS = ["workflows", "context-and-memory", "prompts"] as const;

export const DELIVERABLES_ROUTES: readonly string[] = [
  DELIVERABLES_HREF,
  DELIV_FIGMA_HREF,
  DELIV_WORKFLOWS_HREF,
  DELIV_TEST_DESIGN_HREF,
  DELIV_LIVE_DESIGN_HREF,
  DELIV_AI_HREF,
  DELIV_AGENTS_HREF,
  DELIV_SAFEGUARDS_HREF,
  DELIV_PROMPTS_HREF,
  DELIV_PROTOTYPE_HREF,
  DELIV_TEST_USE_HREF,
  DELIV_LIVE_USE_HREF,
  ...AGENT_IDS.map((id) => `${DELIV_AGENTS_HREF}/${id}`),
  ...DELIV_SAFEGUARD_SLUGS.map((slug) => `${DELIV_SAFEGUARDS_HREF}/${slug}`),
  ...DELIV_WORKFLOW_SLUGS.map((slug) => `${DELIV_PROMPTS_HREF}/${slug}`),
];

/** Views of the Competitor analysis section. Each is its own page; none sits under /competitors. */
export const CA_WALKTHROUGH_HREF = `${COMPETITOR_ANALYSIS_HREF}/walkthrough`;
export const CA_COMPETITORS_HREF = `${COMPETITOR_ANALYSIS_HREF}/competitors`;
export const CA_GAP_HREF = `${COMPETITOR_ANALYSIS_HREF}/gap`;
export const CA_PRODUCT_SLUGS = ["airbyte", "fivetran", "dlthub", "workato", "ampersand", "nango", "zylo", "zluri", "cloudeagle"] as const;
export const caProductHref = (slug: string) => `${CA_COMPETITORS_HREF}/${slug}`;

/** Routes that stay open while SHOW_FULL_SITE is false. Everything else redirects to /start. */
export const VISIBLE_ROUTES: readonly string[] = [
  "/",
  OVERVIEW_HREF,
  COMPETITOR_ANALYSIS_HREF,
  CA_WALKTHROUGH_HREF,
  CA_COMPETITORS_HREF,
  CA_GAP_HREF,
  PRD_HREF,
  ...DELIVERABLES_ROUTES,
  ...CA_PRODUCT_SLUGS.map(caProductHref),
];

export function isHiddenRoute(pathname: string): boolean {
  if (SHOW_FULL_SITE) return false;
  const path = pathname.split("#")[0] || "/";
  if (REDIRECT_TO_DELIVERABLES.includes(path)) return false;
  return !VISIBLE_ROUTES.includes(path);
}
