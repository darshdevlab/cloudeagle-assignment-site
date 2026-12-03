"use client";

import { useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SHOW_FULL_SITE, VISIBLE_ROUTES, REDIRECT_TO_DELIVERABLES, isHiddenRoute, OVERVIEW_HREF, DELIVERABLES_HREF } from "@/lib/site-flags";

/**
 * When SHOW_FULL_SITE is false, send hidden section routes to /start.
 * The opening screen at / is left alone. A blocking script covers the first
 * paint of prerendered HTML; the effect covers client-side navigations.
 */
export default function HiddenRouteGuard() {
  const pathname = usePathname() || "/";
  const router = useRouter();

  useLayoutEffect(() => {
    const path = pathname.split("#")[0] || "/";
    if (REDIRECT_TO_DELIVERABLES.includes(path)) router.replace(DELIVERABLES_HREF);
    else if (isHiddenRoute(pathname)) router.replace(OVERVIEW_HREF);
  }, [pathname, router]);

  if (SHOW_FULL_SITE) return null;

  const script = `(() => { try { var p = location.pathname; var toDel = ${JSON.stringify(REDIRECT_TO_DELIVERABLES)}; if (toDel.indexOf(p) !== -1) location.replace("${DELIVERABLES_HREF}"); else if (${JSON.stringify(VISIBLE_ROUTES)}.indexOf(p) === -1) location.replace("${OVERVIEW_HREF}"); } catch (e) {} })();`;

  return (
    <>
      {REDIRECT_TO_DELIVERABLES.includes((pathname.split("#")[0] || "/")) && <meta httpEquiv="refresh" content={`0;url=${DELIVERABLES_HREF}`} />}
      {isHiddenRoute(pathname) && <meta httpEquiv="refresh" content={`0;url=${OVERVIEW_HREF}`} />}
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
