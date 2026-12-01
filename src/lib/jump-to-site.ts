/** Scroll the app shell flush to the top of the viewport, ignoring any leftover scroll-padding. */
export function jumpToSite(e?: { preventDefault(): void }) {
  const el = document.getElementById("site");
  if (!el) return;
  e?.preventDefault();
  const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
  window.scrollTo(0, top);
  if (location.hash !== "#site") history.replaceState(null, "", "#site");
  el.focus({ preventScroll: true });
}

export const OVERVIEW_HREF = "/start";

/**
 * In-memory only (this page load). After Review Assignment is clicked, the intro
 * stays unmounted until a full refresh or a new visit. Never written to
 * localStorage or sessionStorage.
 */
let introDismissed = false;
let pendingOverviewFocus = false;

export function isIntroDismissed() {
  return introDismissed;
}

export function dismissIntro() {
  introDismissed = true;
  pendingOverviewFocus = true;
}

/** Take the intro out of flow and park the shell at its final top position under the overlay, without a visible jump. */
function pinIntroOverSite(intro: HTMLElement | null) {
  const site = document.getElementById("site");
  if (site) site.style.visibility = "hidden";
  if (intro) {
    intro.style.position = "fixed";
    intro.style.inset = "0";
    intro.style.width = "100%";
    intro.style.zIndex = "60";
  }
  window.scrollTo(0, 0);
  // Keep #site hidden until Start here commits, so the fade is onto the page
  // background and the shell never jumps into view mid-transition.
}

/** Fade and rise the intro, then open the Assignment Overview (Start here). Instant under reduced motion. */
export function revealAssignmentOverview(
  intro: HTMLElement | null,
  go: (href: string) => void,
  duration = 500,
) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finish = () => {
    dismissIntro();
    window.scrollTo(0, 0);
    go(OVERVIEW_HREF);
  };
  pinIntroOverSite(intro);
  if (reduce || duration <= 0) {
    finish();
    return;
  }
  intro?.classList.add("is-leaving");
  window.setTimeout(finish, duration);
}

/** After navigating to Start here from the intro, land at the top and focus the section heading. */
export function focusAssignmentOverview() {
  if (!pendingOverviewFocus) return false;
  pendingOverviewFocus = false;
  window.scrollTo(0, 0);
  const heading = document.querySelector<HTMLElement>("#main h1");
  if (heading) {
    if (!heading.hasAttribute("tabindex")) heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  return true;
}
