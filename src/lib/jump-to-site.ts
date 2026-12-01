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

/** Fade and rise the intro, then land on the Assignment Overview. Instant under reduced motion. */
export function revealAssignmentOverview(intro: HTMLElement | null, duration = 500) {
  const el = document.getElementById("site");
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || duration <= 0) {
    jumpToSite();
    return;
  }
  intro?.classList.add("is-leaving");
  if (location.hash !== "#site") history.replaceState(null, "", "#site");
  const start = window.scrollY;
  const end = Math.round(el.getBoundingClientRect().top + window.scrollY);
  const t0 = performance.now();
  const ease = (t: number) => 1 - (1 - t) ** 3;
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / duration);
    window.scrollTo(0, start + (end - start) * ease(p));
    if (p < 1) {
      requestAnimationFrame(step);
      return;
    }
    if (location.hash !== "#site") history.replaceState(null, "", "#site");
    el.focus({ preventScroll: true });
    intro?.classList.remove("is-leaving");
  };
  requestAnimationFrame(step);
}
