"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { focusAssignmentOverview, focusDeepLinkPage, isIntroDismissed, jumpToSite } from "@/lib/jump-to-site";
import IntroScreen from "./IntroScreen";
import Shell from "./Shell";
import { useTourOptional } from "./Tour";

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/" || pathname === "";
  const tour = useTourOptional();
  const tourActive = tour?.active ?? false;
  // Stays true for the rest of this page load once we have left home after a Review click.
  // Keeps the intro covering the outgoing transition, then prevents it remounting on Back.
  const leftHomeAfterIntro = useRef(false);

  const showIntro = isHome && !(isIntroDismissed() && leftHomeAfterIntro.current);

  useLayoutEffect(() => {
    if (!isHome && isIntroDismissed()) leftHomeAfterIntro.current = true;

    const site = document.getElementById("site");
    if (site && isIntroDismissed()) site.style.visibility = "";

    if (pathname === "/start") {
      const fromIntro = focusAssignmentOverview();
      if ((fromIntro || isIntroDismissed()) && !window.location.hash) window.scrollTo(0, 0);
      return;
    }

    if (!isHome) {
      // Arrived from the intro by a deep link to another visible page (e.g. /competitor-analysis#zluri).
      focusDeepLinkPage();
      return;
    }

    if (isHome && !tourActive) window.scrollTo(0, 0);
  }, [pathname, isHome, tourActive]);

  useLayoutEffect(() => {
    const onPop = () => {
      if (!isIntroDismissed()) return;
      // An in-page anchor (On this page) must stay where it scrolled.
      const h = window.location.hash;
      if (h && h !== "#site") return;
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);

  return (
    <>
      <a
        href="#site"
        onClick={jumpToSite}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded focus:bg-surface focus:px-4 focus:py-2 focus:text-ink focus:shadow focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-ink"
      >
        Skip to content
      </a>
      {showIntro && <IntroScreen />}
      <Shell>{children}</Shell>
    </>
  );
}
