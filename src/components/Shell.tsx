"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "./Sidebar";
import ThemeToggle from "./ThemeToggle";
import HiddenRouteGuard from "./HiddenRouteGuard";
import { isHiddenRoute } from "@/lib/site-flags";
import { useTourOptional } from "./Tour";

/** After a navigation from the drawer, put focus on the target heading (or the hash target) once the new view has rendered. */
function focusArrival(href: string) {
  const u = new URL(href, window.location.origin);
  const id = u.hash.slice(1);
  let tries = 0;
  const step = () => {
    tries += 1;
    const arrived = window.location.pathname === u.pathname && (!id || window.location.hash === u.hash);
    const target = arrived ? (id ? document.getElementById(id) : document.querySelector<HTMLElement>("#main h1")) : null;
    if (target) {
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      return;
    }
    if (tries < 60) window.setTimeout(step, 50);
    else (document.querySelector<HTMLElement>("#main h1") ?? document.getElementById("main"))?.focus({ preventScroll: true });
  };
  window.setTimeout(step, 30);
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const tour = useTourOptional();
  const needsDrawer = tour?.needsDrawer ?? false;
  const tourActive = tour?.active ?? false;

  useEffect(() => { if (!needsDrawer) setOpen(false); }, [pathname, needsDrawer]);
  useEffect(() => { if (needsDrawer) setOpen(true); }, [needsDrawer]);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    if (!open) return;
    const el = drawerRef.current!;
    // Real tab stops only: skips disabled, hidden, display:none, inert and tabindex="-1" (the roving tree has one stop).
    const focusables = () =>
      [...el.querySelectorAll<HTMLElement>("a[href],button,[tabindex]")].filter(
        (x) =>
          !x.hasAttribute("disabled") &&
          x.tabIndex >= 0 &&
          !x.closest("[hidden],[inert]") &&
          x.getClientRects().length > 0 &&
          getComputedStyle(x).visibility !== "hidden",
      );
    if (!tourActive) focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (tourActive) return;
      if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); }
      if (e.key === "Tab") {
        const f = focusables(); if (!f.length) return;
        const first = f[0], last = f[f.length - 1], cur = document.activeElement as HTMLElement | null;
        const inside = !!cur && el.contains(cur);
        if (!inside) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
        else if (e.shiftKey && cur === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && cur === last) { e.preventDefault(); first.focus(); }
        else if (!f.includes(cur!)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    if (!tourActive) document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, tourActive]);

  return (
    <div id="site" tabIndex={-1} className="page-shell mx-auto max-w-[var(--site-max)] outline-none xl:flex">
      <HiddenRouteGuard />
      {/* Desktop sidebar */}
      <aside className="hidden xl:block xl:w-[var(--sidebar-w)] xl:shrink-0" aria-label="Site">
        <div className="ce-scroll sticky top-0 h-dvh overflow-y-auto bg-surface">
          <Sidebar pathname={pathname} />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Top bar: height kept as breathing space. Title removed; menu + theme toggle stay. */}
        <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
          <div className="flex h-[var(--topbar-h)] items-center px-3 sm:px-5 lg:px-10">
            <button ref={btnRef} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="drawer"
              className="-ml-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink hover:bg-sunk xl:hidden">
              <Menu size={20} aria-hidden /><span className="sr-only">Open contents</span>
            </button>
            <div className="min-w-0 flex-1" aria-hidden="true" />
            <div className="ml-2 shrink-0">
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main id="main" tabIndex={-1} className="outline-none">
          {isHiddenRoute(pathname) ? (
            <p className="px-6 py-10 text-[15px] text-ink-2">
              Opening the <Link className="text-link underline" href="/start">Assignment Overview</Link>…
            </p>
          ) : children}
        </main>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <button type="button" aria-hidden tabIndex={-1} className="absolute inset-0 bg-scrim" onClick={() => { setOpen(false); btnRef.current?.focus(); }} />
          <div ref={drawerRef} id="drawer" role="dialog" aria-modal="true" aria-label="Contents"
            className="absolute inset-y-0 left-0 flex w-[min(88vw,360px)] max-w-full min-w-0 flex-col overflow-x-hidden bg-surface shadow-2xl"
            onClick={(e) => {
              const a = (e.target as HTMLElement).closest("a");
              if (!a) return;
              setOpen(false);
              const href = a.getAttribute("href") || "";
              if (a.target !== "_blank" && href.startsWith("/")) focusArrival(href);
              else btnRef.current?.focus();
            }}>
            <div className="flex items-center justify-end border-b border-rule px-2 py-1.5">
              <button type="button" onClick={() => { setOpen(false); btnRef.current?.focus(); }}
                className="inline-flex h-11 items-center gap-2 rounded-lg px-3 text-[14px] text-ink hover:bg-tint">
                <X size={18} aria-hidden />Close
              </button>
            </div>
            <div className="ce-scroll min-h-0 flex-1 overflow-y-auto"><Sidebar pathname={pathname} /></div>
          </div>
        </div>
      )}
    </div>
  );
}
