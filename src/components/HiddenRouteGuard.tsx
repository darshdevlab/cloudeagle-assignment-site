"use client";

import { useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SHOW_FULL_SITE, VISIBLE_ROUTES, isHiddenRoute, OVERVIEW_HREF } from "@/lib/site-flags";

/**
 * When SHOW_FULL_SITE is false, send hidden section routes to /start.
 * The opening screen at / is left alone. A blocking script covers the first
 * paint of prerendered HTML; the effect covers client-side navigations.
 */
export default function HiddenRouteGuard() {
  const pathname = usePathname() || "/";
  const router = useRouter();

  useLayoutEffect(() => {
    if (isHiddenRoute(pathname)) router.replace(OVERVIEW_HREF);
  }, [pathname, router]);

  if (SHOW_FULL_SITE) return null;

  const script = `(() => { try { var p = location.pathname; if (${JSON.stringify(VISIBLE_ROUTES)}.indexOf(p) === -1) location.replace("${OVERVIEW_HREF}"); } catch (e) {} })();`;

  return (
    <>
      {isHiddenRoute(pathname) && <meta httpEquiv="refresh" content={`0;url=${OVERVIEW_HREF}`} />}
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
