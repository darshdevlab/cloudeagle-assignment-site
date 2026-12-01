"use client";

import { useLayoutEffect } from "react";
import { SHOW_FULL_SITE, VISIBLE_ROUTES } from "@/lib/site-flags";

/**
 * On any document open or refresh, land on the first page at the top.
 * Client-side in-page / nav clicks after load are left alone.
 */
export default function OpenAtTop() {
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    try {
      history.scrollRestoration = "manual";
    } catch {
      /* ignore */
    }

    try {
      const drop: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && /scroll|position|restore|ce-visited/i.test(k)) drop.push(k);
      }
      drop.forEach((k) => localStorage.removeItem(k));
      const dropS: string[] = [];
      for (let i = 0; i < sessionStorage.length; i++) {
        const k = sessionStorage.key(i);
        if (k && /scroll|position|restore|ce-visited/i.test(k)) dropS.push(k);
      }
      dropS.forEach((k) => sessionStorage.removeItem(k));
    } catch {
      /* ignore */
    }

    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type === "back_forward") return;

    // A full open or refresh always ends the guided tour (refresh-to-top wins).
    try { sessionStorage.removeItem("ce-guide-tour"); } catch { /* ignore */ }

    // A hidden section route was redirected to /start by the head script: stay there.
    if ((window as unknown as { __ceRedirected?: boolean }).__ceRedirected) return;

    const path = window.location.pathname;
    const offHome = path !== "/" && path !== "";
    if (offHome) {
      window.location.replace("/");
      return;
    }
    if (window.location.hash || window.location.search) {
      history.replaceState(null, "", "/");
    }
    const toTop = () => window.scrollTo(0, 0);
    toTop();
    window.addEventListener("load", toTop);
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) return;
      toTop();
    };
    window.addEventListener("pageshow", onShow);
    requestAnimationFrame(toTop);
    return () => {
      window.removeEventListener("load", toTop);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  return null;
}

export const OPEN_AT_TOP_SCRIPT = `
try { history.scrollRestoration = 'manual'; } catch (e) {}
(function () {
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (nav && nav.type === 'back_forward') return;
  try { sessionStorage.removeItem('ce-guide-tour'); } catch (e) {}
  var path = location.pathname;
  var redirectHidden = ${SHOW_FULL_SITE ? "false" : "true"};
  var visible = ${JSON.stringify(VISIBLE_ROUTES)};
  if (redirectHidden && path !== '/' && path !== '') {
    if (visible.indexOf(path) === -1) {
      // Hidden section route: go straight to the Overview and stay there.
      try { sessionStorage.setItem('ce-redirected', '1'); } catch (e) {}
      location.replace('/start');
      return;
    }
    if (path !== '/start') { location.replace('/'); return; }
    var came = false;
    try { came = sessionStorage.getItem('ce-redirected') === '1'; sessionStorage.removeItem('ce-redirected'); } catch (e) {}
    if (came) { window.__ceRedirected = true; return; }
  }
  if (path !== '/' && path !== '') { location.replace('/'); return; }
  if (location.hash || location.search) { history.replaceState(null, '', '/'); }
  window.scrollTo(0, 0);
})();
`;
