import { CA_PRODUCT_SLUGS, SHOW_EXTRA_POINTS, SHOW_FULL_SITE, CA_COMPETITORS_HREF, CA_GAP_HREF, CA_WALKTHROUGH_HREF, COMPETITOR_ANALYSIS_HREF, DELIVERABLES_HREF, DELIV_AGENTS_HREF, DELIV_AI_HREF, DELIV_FIGMA_HREF, DELIV_LIVE_DESIGN_HREF, DELIV_LIVE_USE_HREF, DELIV_PROMPTS_HREF, DELIV_PROTOTYPE_HREF, DELIV_SAFEGUARDS_HREF, DELIV_TEST_DESIGN_HREF, DELIV_TEST_USE_HREF, DELIV_WORKFLOWS_HREF, OVERVIEW_HREF, PRD_HREF, caProductHref } from "./site-flags";
import { sections } from "./nav";
import { PRD_SECTIONS } from "./prd";
import { AGENT_PAGES, SAFEGUARD_PAGES, WORKFLOW_PAGES, type DeepMeta } from "./harness";
import { visiblePoints } from "./overview";

const PRODUCT_NAMES: Record<string, string> = { airbyte: "Airbyte", fivetran: "Fivetran", dlthub: "dltHub", workato: "Workato", ampersand: "Ampersand", nango: "Nango", zylo: "Zylo", zluri: "Zluri", cloudeagle: "CloudEagle today" };

const deep = (pages: DeepMeta[], prefix: string): TreeNode[] => pages.map((m) => ({ id: `${prefix}-${m.id}`, n: m.n, title: m.title, href: m.href }));

export type TreeNode = { id: string; n?: string; title: string; href: string; children?: TreeNode[] };

/** The sidebar tree. Sections, their subsections, and (for 2.2) one level more: the products. */
export function navTree(): TreeNode[] {
  if (SHOW_FULL_SITE) {
    return sections.map((s) => ({
      id: s.href,
      n: s.n,
      title: s.title,
      href: s.href,
      children: s.children?.map((c) => ({ id: c.href, title: c.title, href: c.href })),
    }));
  }
  return [
    {
      id: "overview",
      n: "01",
      title: "Assignment Overview",
      href: OVERVIEW_HREF,
      children: visiblePoints(SHOW_EXTRA_POINTS).map((p, i) => ({
        id: `overview-${p.id}`,
        n: `1.${i + 1}`,
        title: p.title,
        href: `${OVERVIEW_HREF}#${p.id}`,
      })),
    },
    {
      id: "competitor-analysis",
      n: "02",
      title: "Competitor analysis",
      href: COMPETITOR_ANALYSIS_HREF,
      children: [
        { id: "ca-walkthrough", n: "2.1", title: "Hands-on walkthrough", href: CA_WALKTHROUGH_HREF },
        {
          id: "ca-competitors",
          n: "2.2",
          title: "Competitor by competitor",
          href: CA_COMPETITORS_HREF,
          children: CA_PRODUCT_SLUGS.map((slug) => ({ id: `ca-${slug}`, title: PRODUCT_NAMES[slug], href: caProductHref(slug) })),
        },
        { id: "ca-gap", n: "2.3", title: "Conclusion: the gap", href: CA_GAP_HREF },
      ],
    },
    {
      id: "prd",
      n: "03",
      title: "PRD",
      href: PRD_HREF,
      children: [
        { id: "prd-contents", title: "Contents (24 sections)", href: `${PRD_HREF}#contents` },
        { id: "prd-summary", title: "1. Summary", href: `${PRD_HREF}#summary` },
        { id: "prd-competitors", title: "2. Competitor insight", href: `${PRD_HREF}#competitor-insight` },
        { id: "prd-problem", title: "3. Problem and context", href: `${PRD_HREF}#problem-and-context` },
        { id: "prd-solution", title: "4. Solution deep dive", href: `${PRD_HREF}#solution-deep-dive` },
        { id: "prd-brainstorming", title: "4.0 Solution brainstorming", href: `${PRD_HREF}#solution-brainstorming` },
        { id: "prd-user-gets-in", title: "4.1 User gets in", href: `${PRD_HREF}#user-gets-in` },
        { id: "prd-docs-and-spec", title: "4.2 Docs and the spec", href: `${PRD_HREF}#docs-and-spec` },
        { id: "prd-build-test-fix", title: "4.3 Build, test and fix", href: `${PRD_HREF}#build-test-fix` },
        { id: "prd-gates-and-review", title: "4.4 Gates and optional review", href: `${PRD_HREF}#gates-and-review` },
        { id: "prd-prod-monitor", title: "4.5 Sync, monitor, rollback", href: `${PRD_HREF}#prod-monitor-rollback` },
        { id: "prd-failure-kill", title: "4.6 Failure and kill switch", href: `${PRD_HREF}#failure-kill-switch` },
        { id: "prd-auth", title: "5. Auth setup", href: `${PRD_HREF}#auth-setup` },
        { id: "prd-usage", title: "6. Users and usage", href: `${PRD_HREF}#users-and-usage` },
        { id: "prd-errors", title: "7. Error handling", href: `${PRD_HREF}#error-handling` },
        { id: "prd-pagination", title: "8. Pagination", href: `${PRD_HREF}#pagination` },
        { id: "prd-logging", title: "9. Logging", href: `${PRD_HREF}#logging` },
        ...PRD_SECTIONS.filter((x) => x.n >= 10).map((x) => ({ id: `prd-${x.id}`, title: `${x.n}. ${x.title.split(",")[0].split(":")[0]}`, href: `${PRD_HREF}#${x.id}` })),
      ],
    },
    {
      id: "deliverables",
      n: "04",
      title: "Deliverables",
      href: DELIVERABLES_HREF,
      children: [
        {
          id: "del-figma",
          n: "4.1",
          title: "Figma Outcome",
          href: DELIV_FIGMA_HREF,
          children: [
            { id: "del-workflows", n: "4.1.1", title: "Workflows", href: DELIV_WORKFLOWS_HREF },
            { id: "del-test-design", n: "4.1.2", title: "Test design and user journey", href: DELIV_TEST_DESIGN_HREF },
            { id: "del-live-design", n: "4.1.3", title: "Live design and user journey", href: DELIV_LIVE_DESIGN_HREF },
          ],
        },
        {
          id: "del-ai",
          n: "4.2",
          title: "AI Integration",
          href: DELIV_AI_HREF,
          children: [
            { id: "del-agents", n: "4.2.1", title: "Agents and their model selection and reasoning", href: DELIV_AGENTS_HREF, children: deep(AGENT_PAGES, "del-agent") },
            { id: "del-safeguards", n: "4.2.2", title: "Harnessing and safeguards", href: DELIV_SAFEGUARDS_HREF, children: deep(SAFEGUARD_PAGES, "del-safe") },
            { id: "del-prompts", n: "4.2.3", title: "Workflows, context, memory, instructions and prompts", href: DELIV_PROMPTS_HREF, children: deep(WORKFLOW_PAGES, "del-wf") },
          ],
        },
        {
          id: "del-prototype",
          n: "4.3",
          title: "Prototype",
          href: DELIV_PROTOTYPE_HREF,
          children: [
            { id: "del-test-use", n: "4.3.1", title: "Test: how to use", href: DELIV_TEST_USE_HREF },
            { id: "del-live-use", n: "4.3.2", title: "Live: how to use", href: DELIV_LIVE_USE_HREF },
          ],
        },
      ],
    },
  ];
}
