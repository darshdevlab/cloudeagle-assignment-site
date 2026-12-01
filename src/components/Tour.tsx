"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { X } from "lucide-react";
import { TOUR_COUNT, TOUR_STEPS, readTourState, writeTourState } from "@/lib/tour";
import { placePopover, clampPlace, type PlaceResult } from "@/lib/tour-place";

type TourApi = {
  active: boolean;
  index: number;
  start: (trigger?: HTMLElement | null) => void;
  stop: () => void;
  next: () => void;
  prev: () => void;
  needsDrawer: boolean;
};

const TourContext = createContext<TourApi | null>(null);

export function useTour() {
  const ctx = useContext(TourContext);
  if (!ctx) throw new Error("useTour must be used within TourProvider");
  return ctx;
}

export function useTourOptional() {
  return useContext(TourContext);
}

const isMobile = () => typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;
const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function isVisible(el: Element) {
  const r = el.getBoundingClientRect();
  if (r.width < 1 && r.height < 1) return false;
  const cs = getComputedStyle(el);
  if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") return false;
  return true;
}

function findTarget(selector: string): HTMLElement | null {
  const nodes = [...document.querySelectorAll(selector)] as HTMLElement[];
  return nodes.find(isVisible) ?? null;
}

function findScrollParent(el: HTMLElement): HTMLElement | null {
  let p = el.parentElement;
  while (p && p !== document.body) {
    const oy = getComputedStyle(p).overflowY;
    if (oy === "auto" || oy === "scroll") return p;
    p = p.parentElement;
  }
  return null;
}

/** Scroll the target fully into the band between topBound and bottomBound, if it fits. */
function ensureInBand(el: HTMLElement, topBound: number, bottomBound: number) {
  const r = el.getBoundingClientRect();
  const scroller = findScrollParent(el);
  if (r.top >= topBound - 2 && r.bottom <= bottomBound + 2) return;
  const delta = r.height <= bottomBound - topBound
    ? r.top - topBound
    : r.top - topBound; // too tall: pin the top (justified fallback)
  if (scroller) {
    scroller.scrollTo({ top: scroller.scrollTop + delta, behavior: "auto" });
  } else {
    window.scrollTo({ top: Math.max(0, window.scrollY + delta), behavior: "auto" });
  }
}

function waitForTarget(selector: string, timeout = 2500): Promise<HTMLElement | null> {
  const start = Date.now();
  return new Promise((resolve) => {
    const tick = () => {
      const el = findTarget(selector);
      if (el) return resolve(el);
      if (Date.now() - start > timeout) return resolve(null);
      requestAnimationFrame(tick);
    };
    tick();
  });
}

function clearSidebarHover() {
  document.querySelectorAll<HTMLElement>('[data-tour="sidebar"] a').forEach((a) => a.blur());
  const ae = document.activeElement;
  if (ae instanceof HTMLElement && ae.closest('[data-tour="sidebar"]')) ae.blur();
}

const PAD = 8;
const HEADER = 56;

export function TourProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [sheet, setSheet] = useState(false);
  const [deskStyle, setDeskStyle] = useState<CSSProperties | undefined>(undefined);
  const [placement, setPlacement] = useState("pending");
  const triggerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const bodyId = useId();
  const countId = useId();

  const step = TOUR_STEPS[index];
  const sheetAtTop = !!(sheet && step?.drawer);
  const needsDrawer = active && !!step?.drawer && sheet;

  const persist = useCallback((nextActive: boolean, nextIndex: number) => {
    writeTourState(nextActive ? { active: true, index: nextIndex } : null);
  }, []);

  const stop = useCallback(() => {
    setActive(false);
    setRect(null);
    persist(false, 0);
    document.documentElement.removeAttribute("data-tour-active");
    const trigger = triggerRef.current;
    triggerRef.current = null;
    requestAnimationFrame(() => {
      if (trigger && document.contains(trigger)) trigger.focus();
      else document.getElementById("main")?.focus();
    });
  }, [persist]);

  const start = useCallback((trigger?: HTMLElement | null) => {
    triggerRef.current = trigger ?? null;
    document.documentElement.setAttribute("data-tour-active", "true");
    clearSidebarHover();
    setIndex(0);
    setActive(true);
    persist(true, 0);
  }, [persist]);

  const go = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= TOUR_COUNT) {
        stop();
        return;
      }
      setIndex(nextIndex);
      persist(true, nextIndex);
    },
    [persist, stop],
  );

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => { if (index > 0) go(index - 1); }, [go, index]);

  // Resume only after a client-side navigation in the same session. Full reload
  // clears storage in OpenAtTop before this runs.
  useEffect(() => {
    const saved = readTourState();
    if (saved?.active) {
      setIndex(saved.index);
      setActive(true);
    }
  }, []);

  useEffect(() => {
    setSheet(isMobile());
    const mq = window.matchMedia("(max-width: 1023px)");
    const on = () => setSheet(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (active) {
      document.documentElement.setAttribute("data-tour-active", "true");
      clearSidebarHover();
    } else {
      document.documentElement.removeAttribute("data-tour-active");
    }
  }, [active]);

  // Navigate if the current step lives on another route.
  useEffect(() => {
    if (!active || !step) return;
    if (step.route && pathname !== step.route) {
      router.push(step.route);
    }
  }, [active, step, pathname, router]);

  // Position highlight once the target exists on the current page.
  useEffect(() => {
    if (!active || !step) return;
    if (step.route && pathname !== step.route) {
      setRect(null);
      return;
    }
    let cancelled = false;
    let teardown: (() => void) | undefined;
    (async () => {
      const el = await waitForTarget(step.selector);
      if (cancelled || !el) return;

      const scrollForSheet = () => {
        const pop = dialogRef.current;
        const sheetH = pop ? pop.offsetHeight : 280;
        if (sheetAtTop) {
          const topBound = sheetH + 24;
          const bottomBound = window.innerHeight - 12;
          ensureInBand(el, topBound, bottomBound);
        } else if (sheet) {
          const topBound = HEADER + 8;
          const bottomBound = window.innerHeight - sheetH - 16;
          ensureInBand(el, topBound, bottomBound);
        } else {
          const topBound = HEADER + 8;
          const bottomBound = window.innerHeight - 24;
          const r = el.getBoundingClientRect();
          if (r.top < topBound || r.bottom > bottomBound) {
            window.scrollTo({ top: Math.max(0, window.scrollY + r.top - topBound - 8), behavior: "auto" });
          }
        }
      };

      scrollForSheet();
      const retries = [150, 350, 700, 1100];
      const timers = retries.map((ms) =>
        setTimeout(() => { if (!cancelled) { scrollForSheet(); update(); } }, ms),
      );
      const update = () => {
        if (cancelled) return;
        const r = el.getBoundingClientRect();
        setRect(new DOMRect(r.x - PAD, r.y - PAD, r.width + PAD * 2, r.height + PAD * 2));
      };
      update();
      requestAnimationFrame(update);
      const onMove = () => update();
      window.addEventListener("resize", onMove);
      window.addEventListener("scroll", onMove, true);
      const ro = new ResizeObserver(onMove);
      ro.observe(el);
      requestAnimationFrame(() => dialogRef.current?.focus());
      teardown = () => {
        timers.forEach(clearTimeout);
        window.removeEventListener("resize", onMove);
        window.removeEventListener("scroll", onMove, true);
        ro.disconnect();
      };
    })();
    return () => {
      cancelled = true;
      teardown?.();
    };
  }, [active, step, pathname, needsDrawer, sheet, sheetAtTop]);

  // Desktop: place the popover so it never covers the highlight.
  useEffect(() => {
    if (!active || sheet || !rect) {
      if (sheet) setPlacement(sheetAtTop ? "sheet-top" : "sheet-bottom");
      return;
    }
    const el = dialogRef.current;
    if (!el) return;
    const apply = () => {
      const popH = el.offsetHeight || 280;
      const result: PlaceResult = clampPlace(placePopover(rect, popH, window.innerWidth, window.innerHeight), window.innerWidth, window.innerHeight);
      setPlacement(result.placement);
      el.dataset.tourPlacement = result.placement;
      const next: CSSProperties = {
        top: Math.round(result.top),
        left: Math.round(result.left),
        width: result.width,
        maxWidth: "calc(100vw - 32px)",
        maxHeight: result.maxHeight,
      };
      setDeskStyle(next);
    };
    apply();
    requestAnimationFrame(apply);
    const t = setTimeout(apply, 50);
    return () => clearTimeout(t);
  }, [active, index, rect, sheet, sheetAtTop, step]);

  // Focus trap + Esc
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        stop();
        return;
      }
      if (e.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const list = [...root.querySelectorAll<HTMLElement>("a,button,input,select,textarea,[tabindex]:not([tabindex='-1'])")].filter(
        (x) => !x.hasAttribute("disabled") && x.tabIndex !== -1,
      );
      if (list.length === 0) return;
      const first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    const prevOverflow = document.body.style.overflow;
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, stop]);

  const api: TourApi = { active, index, start, stop, next, prev, needsDrawer };

  const motion = reduceMotion() ? "transition-none" : "transition-[top,left,width,height,opacity] duration-200";
  const last = index === TOUR_COUNT - 1;

  return (
    <TourContext.Provider value={api}>
      {children}
      {active && step && (
        <div className="pointer-events-none fixed inset-0 z-[70]">
          {rect && (
            <>
              <div className={`pointer-events-auto absolute left-0 right-0 top-0 bg-scrim ${motion}`} style={{ height: Math.max(0, rect.top) }} />
              <div className={`pointer-events-auto absolute bottom-0 left-0 right-0 bg-scrim ${motion}`} style={{ top: rect.bottom }} />
              <div className={`pointer-events-auto absolute left-0 bg-scrim ${motion}`} style={{ top: rect.top, height: rect.height, width: Math.max(0, rect.left) }} />
              <div className={`pointer-events-auto absolute right-0 bg-scrim ${motion}`} style={{ top: rect.top, height: rect.height, left: rect.right }} />
              <div
                className={`pointer-events-none absolute rounded-lg ring-2 ring-ink ring-offset-2 ring-offset-bg ${motion}`}
                style={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }}
                aria-hidden
                data-tour-highlight="true"
              />
            </>
          )}

          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={`${countId} ${bodyId}`}
            tabIndex={-1}
            data-tour-dialog="true"
            data-tour-placement={sheet ? (sheetAtTop ? "sheet-top" : "sheet-bottom") : placement}
            className={`pointer-events-auto absolute flex flex-col bg-surface text-ink shadow-xl outline-none ${
              sheet
                ? `${sheetAtTop ? "inset-x-4 top-4" : "inset-x-4 bottom-4"} tour-sheet max-h-[60vh] max-w-[calc(100vw-32px)] rounded-xl border border-rule p-5`
                : "rounded-lg border border-rule p-5"
            }`}
            style={sheet ? { maxWidth: "calc(100vw - 32px)" } : deskStyle ?? { top: 80, left: 16, width: 360, maxWidth: "calc(100vw - 32px)" }}
          >
            <div className="flex items-start justify-between gap-3">
              <p id={countId} className="eyebrow">
                {index + 1}/{TOUR_COUNT}
              </p>
              <button
                type="button"
                onClick={stop}
                aria-label="Close tour"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ink hover:bg-tint"
              >
                <X size={18} aria-hidden />
              </button>
            </div>
            <h2 id={titleId} className="mt-1 font-serif text-[1.25rem] font-semibold leading-7 text-ink">
              {step.title}
            </h2>
            <p id={bodyId} className="mt-2 min-h-0 overflow-auto text-[15px] leading-6 text-ink">
              {step.body}
            </p>
            <div className={`mt-5 flex shrink-0 flex-wrap items-center gap-2 ${sheet ? "justify-stretch" : ""}`}>
              <button
                type="button"
                onClick={stop}
                className="inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-[14px] font-medium text-link underline decoration-link/40 underline-offset-[3px] hover:decoration-link"
              >
                Skip tour
              </button>
              <span className="flex-1" />
              <button
                type="button"
                onClick={prev}
                disabled={index === 0}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-rule px-4 text-[14px] font-medium text-ink hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={last ? stop : next}
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 text-[14px] font-semibold text-on-primary hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {last ? "Finish" : "Next"}
              </button>
            </div>
          </div>
        </div>
      )}
    </TourContext.Provider>
  );
}
