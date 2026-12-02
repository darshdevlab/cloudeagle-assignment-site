import { CA_PRODUCT_SLUGS, SHOW_EXTRA_POINTS, SHOW_FULL_SITE, CA_COMPETITORS_HREF, CA_GAP_HREF, CA_WALKTHROUGH_HREF, COMPETITOR_ANALYSIS_HREF, OVERVIEW_HREF, PRD_HREF, SOLUTION_HREF, caProductHref } from "./site-flags";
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
        { id: "prd-contents", title: "Contents (23 sections)", href: `${PRD_HREF}#contents` },
        { id: "prd-summary", title: "1. Summary", href: `${PRD_HREF}#summary` },
        { id: "prd-competitors", title: "2. Competitor insight", href: `${PRD_HREF}#competitor-insight` },
        { id: "prd-problem", title: "3. Problem and context", href: `${PRD_HREF}#problem-and-context` },
        { id: "prd-solution-pointer", title: "Solution and Deliverables", href: SOLUTION_HREF },
        { id: "prd-auth", title: "4. Auth setup", href: `${PRD_HREF}#auth-setup` },
        { id: "prd-usage", title: "5. Users and usage", href: `${PRD_HREF}#users-and-usage` },
        { id: "prd-errors", title: "6. Error handling", href: `${PRD_HREF}#error-handling` },
        { id: "prd-pagination", title: "7. Pagination", href: `${PRD_HREF}#pagination` },
        { id: "prd-logging", title: "8. Logging", href: `${PRD_HREF}#logging` },
      ],
    },
    {
      id: "solution-and-deliverables",
      n: "04",
      title: "Solution and Deliverables",
      href: SOLUTION_HREF,
      children: [
        { id: "sol-overview", title: "4.0 Solution overview", href: `${SOLUTION_HREF}#solution-overview` },
        { id: "sol-user-gets-in", title: "4.1 User gets in", href: `${SOLUTION_HREF}#user-gets-in` },
        { id: "sol-docs-and-spec", title: "4.2 Docs and the spec", href: `${SOLUTION_HREF}#docs-and-spec` },
        { id: "sol-build-test-fix", title: "4.3 Build, test and fix", href: `${SOLUTION_HREF}#build-test-fix` },
        { id: "sol-gates-and-review", title: "4.4 Gates and optional review", href: `${SOLUTION_HREF}#gates-and-review` },
        { id: "sol-prod-monitor", title: "4.5 Sync, monitor, rollback", href: `${SOLUTION_HREF}#prod-monitor-rollback` },
        { id: "sol-failure-kill", title: "4.6 Failure and kill switch", href: `${SOLUTION_HREF}#failure-kill-switch` },
        { id: "sol-deliverables", title: "Deliverables", href: `${SOLUTION_HREF}#deliverables` },
      ],
    },
  ];
}
