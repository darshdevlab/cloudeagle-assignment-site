"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { sections, readingOrder } from "@/lib/nav";
import Sidebar from "./Sidebar";

function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? Math.min(1, h.scrollTop / max) : 1);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return p;
}

export function useVisited(pathname: string) {
  const [visited, setVisited] = useState<string[]>([]);
  useEffect(() => {
    const key = "ce-visited";
    const cur = new Set<string>(JSON.parse(localStorage.getItem(key) ?? "[]"));
    cur.add(pathname);
    localStorage.setItem(key, JSON.stringify([...cur]));
    setVisited([...cur]);
  }, [pathname]);
  return visited;
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const progress = useScrollProgress();
  const visited = useVisited(pathname);
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const section = sections.find((s) => (s.href === "/" ? pathname === "/" : pathname.startsWith(s.href))) ?? sections[0];
  const page = readingOrder.find((r) => r.href === pathname);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const el = drawerRef.current!;
    const focusables = () => [...el.querySelectorAll<HTMLElement>("a,button")].filter((x) => !x.hasAttribute("disabled"));
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); }
      if (e.key === "Tab") {
        const f = focusables(); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div className="mx-auto max-w-[1760px] lg:flex">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-surface focus:px-4 focus:py-2 focus:shadow">Skip to content</a>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block lg:w-[var(--sidebar-w)] lg:shrink-0" aria-label="Site">
        <div className="sticky top-0 h-dvh overflow-y-auto bg-tobacco">
          <Sidebar pathname={pathname} visited={visited} />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Top bar: mobile = menu + title; desktop = breadcrumb */}
        <header className="sticky top-0 z-30 border-b border-rule bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
          <div className="flex h-[var(--topbar-h)] items-center px-3 sm:px-5 lg:px-10">
            <button ref={btnRef} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="drawer"
              className="-ml-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink hover:bg-sunk lg:hidden">
              <Menu size={20} aria-hidden /><span className="sr-only">Open contents</span>
            </button>
            <Link href="/" className="ml-1.5 mr-1.5 inline-flex shrink-0 lg:hidden" aria-label="Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/seal-tobacco-48.png" alt="" width={24} height={24} className="h-6 w-6" style={{ width: 24, height: 24 }} />
            </Link>
            <nav aria-label="Breadcrumb" className="min-w-0 flex-1 lg:ml-0">
              <ol className="flex min-w-0 items-center gap-2 text-[14px]">
                <li className="num shrink-0 text-ink-3">{section.n}</li>
                <li className="hidden shrink-0 text-ink-2 sm:block">
                  <Link href={section.href} className="hover:text-ink hover:underline underline-offset-4">{section.short}</Link>
                </li>
                {page && page.href !== section.href && (<>
                  <li aria-hidden className="hidden text-rule-strong sm:block">/</li>
                  <li className="truncate font-medium text-ink" aria-current="page">{page.title}</li>
                </>)}
                {(!page || page.href === section.href) && <li className="truncate font-medium text-ink sm:hidden">{section.short}</li>}
              </ol>
            </nav>
            <p className="num hidden shrink-0 text-[12px] text-ink-3 sm:block">this page {Math.round(progress * 100)}%</p>
          </div>
          <div className="h-[2px] w-full bg-transparent" aria-hidden>
            <div className="h-full origin-left bg-brass" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </header>

        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-hidden tabIndex={-1} className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
          <div ref={drawerRef} id="drawer" role="dialog" aria-modal="true" aria-label="Contents"
            className="absolute inset-y-0 left-0 flex w-[min(88vw,360px)] flex-col bg-tobacco shadow-2xl">
            <div className="flex items-center justify-end border-b border-brass/35 px-2 py-1.5">
              <button type="button" onClick={() => { setOpen(false); btnRef.current?.focus(); }}
                className="inline-flex h-11 items-center gap-2 rounded-md px-3 text-[14px] text-khadi hover:bg-khadi/10">
                <X size={18} aria-hidden />Close
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto"><Sidebar pathname={pathname} visited={visited} /></div>
          </div>
        </div>
      )}
    </div>
  );
}
