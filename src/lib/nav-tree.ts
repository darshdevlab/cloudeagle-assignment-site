import { CA_PRODUCT_SLUGS, SHOW_EXTRA_POINTS, SHOW_FULL_SITE, CA_COMPETITORS_HREF, CA_GAP_HREF, CA_WALKTHROUGH_HREF, COMPETITOR_ANALYSIS_HREF, OVERVIEW_HREF, caProductHref } from "./site-flags";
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
  ];
}
