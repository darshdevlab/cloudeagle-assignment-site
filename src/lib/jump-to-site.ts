/** Scroll the app shell flush to the top of the viewport, ignoring any leftover scroll-padding. */
export function jumpToSite(e: { preventDefault(): void }) {
  const el = document.getElementById("site");
  if (!el) return;
  e.preventDefault();
  const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
  window.scrollTo(0, top);
  if (location.hash !== "#site") history.replaceState(null, "", "#site");
  el.focus({ preventScroll: true });
}
