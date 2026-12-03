import { CA_PRODUCT_SLUGS, SHOW_EXTRA_POINTS, SHOW_FULL_SITE, CA_COMPETITORS_HREF, CA_GAP_HREF, CA_WALKTHROUGH_HREF, COMPETITOR_ANALYSIS_HREF, DELIVERABLES_HREF, OVERVIEW_HREF, PRD_HREF, caProductHref } from "./site-flags";
import { sections } from "./nav";
import { visiblePoints } from "./overview";

const PRODUCT_NAMES: Record<string, string> = { airbyte: "Airbyte", fivetran: "Fivetran", dlthub: "dltHub", workato: "Workato", ampersand: "Ampersand", nango: "Nango", zylo: "Zylo", zluri: "Zluri", cloudeagle: "CloudEagle today" };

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
      ],
    },
    {
      id: "deliverables",
      n: "04",
      title: "Deliverables",
      href: DELIVERABLES_HREF,
      children: [
        { id: "del-index", title: "4. Index", href: `${DELIVERABLES_HREF}#index` },
        { id: "del-figma", title: "4.1 Figma Outcome", href: `${DELIVERABLES_HREF}#figma-outcome` },
        { id: "del-workflows", title: "4.1.1 Workflows", href: `${DELIVERABLES_HREF}#workflows` },
        { id: "del-test-design", title: "4.1.2 Test design and user journey", href: `${DELIVERABLES_HREF}#test-design` },
        { id: "del-live-design", title: "4.1.3 Live design and user journey", href: `${DELIVERABLES_HREF}#live-design` },
        { id: "del-ai", title: "4.2 AI Integration", href: `${DELIVERABLES_HREF}#ai-integration` },
        { id: "del-agents", title: "4.2.1 Agents and their model selection and reasoning", href: `${DELIVERABLES_HREF}#agents-and-models` },
        { id: "del-safeguards", title: "4.2.2 Harnessing and safeguards", href: `${DELIVERABLES_HREF}#harnessing-and-safeguards` },
        { id: "del-prompts", title: "4.2.3 Workflows, context, memory, instructions and prompts", href: `${DELIVERABLES_HREF}#workflows-context-memory` },
        { id: "del-prototype", title: "4.3 Prototype", href: `${DELIVERABLES_HREF}#prototype` },
        { id: "del-test-use", title: "4.3.1 Test: how to use", href: `${DELIVERABLES_HREF}#test-how-to-use` },
        { id: "del-live-use", title: "4.3.2 Live: how to use", href: `${DELIVERABLES_HREF}#live-how-to-use` },
      ],
    },
  ];
}
