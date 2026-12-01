"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { sections, readingOrder } from "@/lib/nav";
import Sidebar from "./Sidebar";
import ThemeToggle from "./ThemeToggle";
import { brandMark } from "@/lib/brand-mark";
import { useTourOptional } from "./Tour";

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const section = sections.find((s) => (s.href === "/" ? pathname === "/" : pathname.startsWith(s.href))) ?? sections[0];
  const page = readingOrder.find((r) => r.href === pathname);
  const tour = useTourOptional();
  const needsDrawer = tour?.needsDrawer ?? false;
  const tourActive = tour?.active ?? false;

  useEffect(() => { if (!needsDrawer) setOpen(false); }, [pathname, needsDrawer]);
  useEffect(() => { if (needsDrawer) setOpen(true); }, [needsDrawer]);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  useEffect(() => {
    if (!open) return;
    const el = drawerRef.current!;
    const focusables = () => [...el.querySelectorAll<HTMLElement>("a,button")].filter((x) => !x.hasAttribute("disabled"));
    if (!tourActive) focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (tourActive) return;
      if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); }
      if (e.key === "Tab") {
        const f = focusables(); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    if (!tourActive) document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, tourActive]);

  return (
    <div id="site" tabIndex={-1} className="mx-auto max-w-[1760px] outline-none lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block lg:w-[var(--sidebar-w)] lg:shrink-0" aria-label="Site">
        <div className="sticky top-0 h-dvh overflow-y-auto bg-surface">
          <Sidebar pathname={pathname} />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Top bar: mobile = menu + title; desktop = breadcrumb */}
        <header className="sticky top-0 z-30 border-b border-rule bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
          <div className="flex h-[var(--topbar-h)] items-center px-3 sm:px-5 lg:px-10">
            <button ref={btnRef} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="drawer"
              className="-ml-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink hover:bg-sunk lg:hidden">
              <Menu size={20} aria-hidden /><span className="sr-only">Open contents</span>
            </button>
            <Link href="/" className="ml-1.5 mr-1.5 inline-flex h-11 w-11 shrink-0 items-center justify-center lg:hidden" aria-label="Home">
              {/* 24–32px: monogram only. Never shrink the full wordmark. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brandMark.monogram.src} alt="" width={brandMark.monogram.width} height={brandMark.monogram.height} className="mark-on-light h-8 w-8" style={{ width: brandMark.monogram.width, height: brandMark.monogram.height }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brandMark.monogram.darkSrc} alt="" width={brandMark.monogram.width} height={brandMark.monogram.height} className="mark-on-dark h-8 w-8" style={{ width: brandMark.monogram.width, height: brandMark.monogram.height }} />
            </Link>
            <nav aria-label="Breadcrumb" className="min-w-0 flex-1 lg:ml-0">
              <ol className="flex min-w-0 items-center gap-2 text-[14px]">
                <li className="num shrink-0 text-ink-3">{section.n}</li>
                <li className="hidden shrink-0 text-ink-2 sm:block">
                  <Link href={section.href} className="inline-flex min-h-11 items-center hover:text-ink hover:underline underline-offset-4">{section.short}</Link>
                </li>
                {page && page.href !== section.href && (<>
                  <li aria-hidden className="hidden text-rule-strong sm:block">/</li>
                  <li className="truncate font-medium text-ink" aria-current="page">{page.title}</li>
                </>)}
                {(!page || page.href === section.href) && <li className="truncate font-medium text-ink sm:hidden">{section.short}</li>}
              </ol>
            </nav>
            <div className="ml-2 shrink-0">
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-hidden tabIndex={-1} className="absolute inset-0 bg-scrim" onClick={() => setOpen(false)} />
          <div ref={drawerRef} id="drawer" role="dialog" aria-modal="true" aria-label="Contents"
            className="absolute inset-y-0 left-0 flex w-[min(88vw,360px)] max-w-full min-w-0 flex-col overflow-x-hidden bg-surface shadow-2xl">
            <div className="flex items-center justify-end border-b border-rule px-2 py-1.5">
              <button type="button" onClick={() => { setOpen(false); btnRef.current?.focus(); }}
                className="inline-flex h-11 items-center gap-2 rounded-lg px-3 text-[14px] text-ink hover:bg-tint">
                <X size={18} aria-hidden />Close
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto"><Sidebar pathname={pathname} /></div>
          </div>
        </div>
      )}
    </div>
  );
}
