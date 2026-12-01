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

function ensureInView(el: HTMLElement, sheetHeight: number) {
  const header = 88;
  const bottomGap = sheetHeight > 0 ? sheetHeight + 16 : 24;
  const visibleTop = header;
  const visibleBottom = window.innerHeight - bottomGap;
  const r = el.getBoundingClientRect();
  if (r.top >= visibleTop - 4 && Math.min(r.bottom, r.top + 80) <= visibleBottom + 4) return;
  const dest = window.scrollY + r.top - visibleTop - 12;
  window.scrollTo({ top: Math.max(0, dest), behavior: "auto" });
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

const PAD = 8;

export function TourProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [sheet, setSheet] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const bodyId = useId();
  const countId = useId();

  const step = TOUR_STEPS[index];
  const needsDrawer = active && !!step?.drawer && sheet;

  const persist = useCallback((nextActive: boolean, nextIndex: number) => {
    writeTourState(nextActive ? { active: true, index: nextIndex } : null);
  }, []);

  const stop = useCallback(() => {
    setActive(false);
    setRect(null);
    persist(false, 0);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    requestAnimationFrame(() => {
      if (trigger && document.contains(trigger)) trigger.focus();
      else document.getElementById("main")?.focus();
    });
  }, [persist]);

  const start = useCallback((trigger?: HTMLElement | null) => {
    triggerRef.current = trigger ?? null;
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
      const margin = sheet ? (dialogRef.current?.offsetHeight ?? 280) + 24 : 96;
      el.style.scrollMarginTop = "96px";
      el.style.scrollMarginBottom = sheet ? `${margin}px` : "24px";
      const sheetH = () => (sheet ? (dialogRef.current?.offsetHeight ?? margin) : 0);
      ensureInView(el, sheetH());
      const retries = [150, 350, 700, 1100];
      const timers = retries.map((ms) =>
        setTimeout(() => { if (!cancelled) { ensureInView(el, sheetH()); update(); } }, ms),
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
  }, [active, step, pathname, needsDrawer, sheet]);

  // Keep the popover fully inside the viewport (desktop).
  useEffect(() => {
    if (!active || sheet) return;
    const el = dialogRef.current;
    if (!el) return;
    const pad = 12;
    const clamp = () => {
      const r = el.getBoundingClientRect();
      let top = r.top;
      let left = r.left;
      if (r.bottom > window.innerHeight - pad) top -= r.bottom - (window.innerHeight - pad);
      if (top < pad) top = pad;
      if (r.right > window.innerWidth - pad) left -= r.right - (window.innerWidth - pad);
      if (left < pad) left = pad;
      el.style.top = `${Math.round(top)}px`;
      el.style.left = `${Math.round(left)}px`;
    };
    clamp();
    requestAnimationFrame(clamp);
    const t = setTimeout(clamp, 50);
    return () => clearTimeout(t);
  }, [active, index, rect, sheet, step]);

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
    // Don't lock body scroll so the target can be scrolled into view.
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
          {/* Dimmed backdrop with a cut-out around the target */}
          {rect && (
            <>
              <div className={`pointer-events-auto absolute left-0 right-0 top-0 bg-ink/50 ${motion}`} style={{ height: Math.max(0, rect.top) }} />
              <div className={`pointer-events-auto absolute bottom-0 left-0 right-0 bg-ink/50 ${motion}`} style={{ top: rect.bottom }} />
              <div className={`pointer-events-auto absolute left-0 bg-ink/50 ${motion}`} style={{ top: rect.top, height: rect.height, width: Math.max(0, rect.left) }} />
              <div className={`pointer-events-auto absolute right-0 bg-ink/50 ${motion}`} style={{ top: rect.top, height: rect.height, left: rect.right }} />
              <div
                className={`pointer-events-none absolute rounded-lg ring-2 ring-ink ring-offset-2 ring-offset-white ${motion}`}
                style={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }}
                aria-hidden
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
            className={`pointer-events-auto absolute flex flex-col bg-surface text-ink shadow-xl outline-none ${
              sheet
                ? "inset-x-3 bottom-3 max-h-[48vh] rounded-xl border border-rule p-5"
                : "w-[min(360px,calc(100vw-24px))] max-h-[calc(100vh-24px)] rounded-lg border border-rule p-5"
            }`}
            style={
              sheet
                ? undefined
                : placePopover(rect)
            }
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
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 text-[14px] font-semibold text-on-primary hover:bg-[#E4AA3B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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

function placePopover(rect: DOMRect | null): CSSProperties {
  const width = Math.min(360, (typeof window !== "undefined" ? window.innerWidth : 360) - 24);
  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  if (!rect) return { top: 80, left: 24, width };
  const gap = 16;
  let top = rect.bottom + gap;
  let left = Math.min(Math.max(12, rect.left), vw - width - 12);
  // Prefer below; if not enough room, place above.
  const estHeight = 260;
  if (top + estHeight > vh - 12 && rect.top - gap - estHeight > 12) {
    top = Math.max(12, rect.top - gap - estHeight);
  }
  if (top + estHeight > vh - 12) top = Math.max(12, vh - estHeight - 12);
  // If the target is on the left (sidebar), try to the right of it.
  if (rect.right + gap + width < vw - 12 && rect.left < 360) {
    left = rect.right + gap;
    top = Math.min(Math.max(12, rect.top), vh - estHeight - 12);
  }
  return { top, left, width };
}
