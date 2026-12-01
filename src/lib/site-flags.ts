/**
 * Single switch for whether the full assignment site is visible.
 * false: only the Assignment Overview (/start) appears in the nav;
 * every other section route is hidden (not deleted) and redirects to /start.
 * / stays reachable so the opening screen and intro-to-Overview click still work.
 * Flip to true to restore every section, route and nav item.
 * When this is false, vercel.json must 308 the hidden routes, their
 * .txt/.html exports and /media to /start. When true, remove those redirects.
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

/** Routes that stay open while SHOW_FULL_SITE is false. Everything else redirects to /start. */
export const VISIBLE_ROUTES: readonly string[] = ["/", OVERVIEW_HREF, COMPETITOR_ANALYSIS_HREF];

export function isHiddenRoute(pathname: string): boolean {
  if (SHOW_FULL_SITE) return false;
  const path = pathname.split("#")[0] || "/";
  return !VISIBLE_ROUTES.includes(path);
}
