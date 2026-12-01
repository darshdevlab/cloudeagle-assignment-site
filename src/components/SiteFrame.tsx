"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { focusAssignmentOverview, jumpToSite } from "@/lib/jump-to-site";
import IntroScreen from "./IntroScreen";
import Shell from "./Shell";
import { useTourOptional } from "./Tour";

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/" || pathname === "";
  const tour = useTourOptional();
  const tourActive = tour?.active ?? false;

  useEffect(() => {
    if (!isHome || tourActive) return;
    window.scrollTo(0, 0);
    // Only when arriving at home — do not jump back to the intro when a tour ends.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHome]);

  useEffect(() => {
    if (pathname !== "/start") return;
    focusAssignmentOverview();
  }, [pathname]);

  return (
    <>
      <a
        href="#site"
        onClick={jumpToSite}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded focus:bg-surface focus:px-4 focus:py-2 focus:text-ink focus:shadow focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-ink"
      >
        Skip to content
      </a>
      {isHome && <IntroScreen />}
      <Shell>{children}</Shell>
    </>
  );
}
