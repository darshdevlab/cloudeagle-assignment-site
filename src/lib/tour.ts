/** Guided tour steps. Copy is taken from the live pages; do not invent claims. */

import { SHOW_FULL_SITE } from "@/lib/site-flags";

export const TOUR_STORAGE_KEY = "ce-guide-tour";

export type TourStep = {
  id: string;
  /** If set, navigate here before highlighting. */
  route?: string;
  selector: string;
  /** Open the mobile contents drawer so the target is visible. */
  drawer?: boolean;
  title: string;
  body: string;
};

export const FULL_TOUR_STEPS: TourStep[] = [
  {
    id: "sidebar",
    selector: '[data-tour="sidebar"]',
    drawer: true,
    title: "Ten sections",
    body: "The sidebar lists ten sections, from About me and Start here through competitor analysis to metrics and the roadmap. I researched and trialled these products on 30 Nov – 1 Dec 2026 (IST).",
  },
  {
    id: "start-answer",
    route: "/start",
    selector: "[data-tour=\"start-answer\"]",
    title: "The answer in one page",
    body: "Paste any app’s API docs, with Calendly as the prototype. AI maps users and usage, a human reviews the mapping and the code, it runs in a sandbox, then it is promoted to production and monitored for doc drift, with a kill switch.",
  },
  {
    id: "competitor-index",
    route: "/competitors",
    selector: '[data-tour="competitor-index"]',
    title: "Competitor analysis",
    body: "Six products tried hands-on on a free tier on 1 December 2026, plus three adjacent tools — Merge, Zylo and Zluri — for market context. Every claim has a source URL or a dated observation.",
  },
  {
    id: "fivetran-lesson",
    route: "/competitors/fivetran",
    selector: "#verdict",
    title: "Lesson for CloudEagle",
    body: "Steal the scored evaluation report and the “starts paused until a human promotes it” deploy, and do not let an agent declare a connector production-ready on a green local run alone.",
  },
  {
    id: "fivetran-video",
    route: "/competitors/fivetran",
    selector: "#walkthrough",
    title: "Walkthrough video",
    body: "A 6:21 screen recording of the Fivetran trial on the free tier, 1 Dec 2026, with no audio. The hands-on write-up under User workflow describes every step shown.",
  },
  {
    id: "fivetran-gallery",
    route: "/competitors/fivetran",
    selector: "#flow",
    title: "Step-by-step flow",
    body: "Real screenshots from the 1 Dec 2026 free-tier trial. Three or four key frames are shown first; use Show all to open the rest. Select any step to enlarge it.",
  },
  {
    id: "comparison",
    route: "/competitors/comparison",
    selector: '[data-tour="comparison"]',
    title: "Nine products, side by side",
    body: "Five docs-to-connector builders and four adjacent tools, compared on what goes in, what comes out, who can use it, and how safely it reaches production. Only Zylo and Zluri produce users, usage and licence records, and they are vendor-built catalogues, not builders.",
  },
  {
    id: "market-gaps",
    route: "/competitors/market-gaps",
    selector: '[data-tour="market-gaps"]',
    title: "Market problems and gaps",
    body: "Gaps that no player in this set solves well, including the closest AI builders and the SMAT incumbents, and where CloudEagle can win.",
  },
];

/** Overview-only tour: intro/start routes only, no hidden-section navigation. */
export const OVERVIEW_TOUR_STEPS: TourStep[] = [
  {
    id: "step-rail",
    route: "/start",
    selector: '[data-tour="step-rail"]',
    title: "The step rail",
    body: "Five points from the brief, numbered 01 to 05. Each one has what CloudEagle asked, what we understood, and how it would work.",
  },
  {
    id: "introduction",
    route: "/start",
    selector: "#introduction",
    title: "01 Introduction",
    body: "An AI builder for users, usage and licences, safe enough for an IT admin.",
  },
  {
    id: "details",
    route: "/start",
    selector: "#details",
    title: "02 Generate the integration code",
    body: "Paste any app’s API docs, with Calendly as the prototype.",
  },
  {
    id: "figma",
    route: "/start",
    selector: "#figma",
    title: "03 How this will look",
    body: "The seven-screen flow. Screens, components and the prototype build.",
  },
  {
    id: "safeguards",
    route: "/start",
    selector: "#safeguards",
    title: "04 Safeguards",
    body: "Sandbox first, human gates, secrets, audit and kill switch.",
  },
  {
    id: "prototype",
    route: "/start",
    selector: "#prototype",
    title: "05 Prototype and model",
    body: "Paste any app’s API docs, with Calendly as the prototype. Which model does what, and how the pipeline fits together.",
  },
];

export const TOUR_STEPS: TourStep[] = SHOW_FULL_SITE ? FULL_TOUR_STEPS : OVERVIEW_TOUR_STEPS;
export const TOUR_COUNT = TOUR_STEPS.length;

export type TourState = { active: boolean; index: number };

export function readTourState(): TourState | null {
  try {
    const raw = sessionStorage.getItem(TOUR_STORAGE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as TourState;
    if (!v || v.active !== true || typeof v.index !== "number") return null;
    if (v.index < 0 || v.index >= TOUR_COUNT) return null;
    return v;
  } catch {
    return null;
  }
}

export function writeTourState(state: TourState | null) {
  try {
    if (!state || !state.active) sessionStorage.removeItem(TOUR_STORAGE_KEY);
    else sessionStorage.setItem(TOUR_STORAGE_KEY, JSON.stringify({ active: true, index: state.index }));
  } catch {
    /* ignore */
  }
}

export function clearTourState() {
  try {
    sessionStorage.removeItem(TOUR_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
