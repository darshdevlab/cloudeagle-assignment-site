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
export const OVERVIEW_FLAG = "ce-open-overview";

/** Fade and rise the intro, then open the Assignment Overview (Start here). Instant under reduced motion. */
export function revealAssignmentOverview(
  intro: HTMLElement | null,
  go: (href: string) => void,
  duration = 500,
) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finish = () => {
    try { sessionStorage.setItem(OVERVIEW_FLAG, "1"); } catch { /* ignore */ }
    go(OVERVIEW_HREF);
  };
  if (reduce || duration <= 0) {
    finish();
    return;
  }
  intro?.classList.add("is-leaving");
  window.setTimeout(finish, duration);
}

/** After navigating to Start here from the intro, land at the top and focus the section heading. */
export function focusAssignmentOverview() {
  try {
    if (sessionStorage.getItem(OVERVIEW_FLAG) !== "1") return false;
    sessionStorage.removeItem(OVERVIEW_FLAG);
  } catch {
    return false;
  }
  window.scrollTo(0, 0);
  const heading = document.querySelector<HTMLElement>("#main h1");
  if (heading) {
    if (!heading.hasAttribute("tabindex")) heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  return true;
}
