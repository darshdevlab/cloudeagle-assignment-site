import { VISIBLE_ROUTES } from "./site-flags";

/**
 * Deep links. A direct load or refresh of a visible page (for example
 * /competitor-analysis#zluri) still opens the intro first. The requested path
 * and hash are kept in sessionStorage for that one bounce, then the intro's
 * continue click goes there instead of the Overview.
 *
 * Only VISIBLE_ROUTES (never "/" and never a hidden route) and a plain #id hash
 * are accepted, so nothing hidden can be reached this way. The key avoids the
 * names OpenAtTop clears (scroll, position, restore, ce-visited).
 */
export const DEEP_LINK_KEY = "ce-next";
export const DEEP_LINK_FRESH_KEY = "ce-next-fresh";
const HASH_RE = /^#[A-Za-z0-9_-]{1,64}$/;

export function sanitizeDeepLink(path: string, hash: string): string | null {
  if (path === "/" || path === "" || !VISIBLE_ROUTES.includes(path)) return null;
  return path + (HASH_RE.test(hash) ? hash : "");
}

/** Read and clear the pending deep link. Re-validated, so a tampered value is ignored. */
export function takeDeepLink(): string | null {
  try {
    const raw = sessionStorage.getItem(DEEP_LINK_KEY);
    sessionStorage.removeItem(DEEP_LINK_KEY);
    sessionStorage.removeItem(DEEP_LINK_FRESH_KEY);
    if (!raw) return null;
    const i = raw.indexOf("#");
    return sanitizeDeepLink(i === -1 ? raw : raw.slice(0, i), i === -1 ? "" : raw.slice(i));
  } catch {
    return null;
  }
}

/** Remember a deep link just before bouncing to the intro. */
export function rememberDeepLink(path: string, hash: string): void {
  const target = sanitizeDeepLink(path, hash);
  if (!target) return;
  try {
    sessionStorage.setItem(DEEP_LINK_KEY, target);
    sessionStorage.setItem(DEEP_LINK_FRESH_KEY, "1");
  } catch {
    /* storage blocked: fall back to the Overview */
  }
}
