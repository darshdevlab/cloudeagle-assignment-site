"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { TocEntry } from "@/lib/teardown";

function useActive(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const on = () => {
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 200) cur = id;
      }
      setActive(cur);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [ids]);
  return active;
}

export default function Toc({ toc }: { toc: TocEntry[] }) {
  const active = useActive(toc.map((t) => t.id));
  return (
    <aside className="hidden xl:block" aria-label="On this page">
      <div className="sticky top-[calc(var(--topbar-h)+28px)] max-h-[calc(100dvh-var(--topbar-h)-56px)] overflow-y-auto pb-6">
        <p className="eyebrow mb-3">On this page</p>
        <ol className="border-l border-rule text-[13.5px] leading-snug">
          {toc.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} aria-current={active === t.id ? "location" : undefined}
                className={`-ml-px grid grid-cols-[28px_1fr] border-l-2 py-[7px] pl-3 pr-1 ${t.depth > 2 ? "pl-7" : ""} ${active === t.id ? "border-accent font-medium text-ink" : "border-transparent text-ink-2 hover:text-ink"}`}>
                <span className="num text-[12px] text-ink-3">{t.num ?? ""}</span><span>{t.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}

export function MobileToc({ toc }: { toc: TocEntry[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);
  const close = (refocus = false) => {
    const d = ref.current;
    if (!d) return;
    d.open = false;
    setOpen(false);
    if (refocus) d.querySelector("summary")?.focus();
  };
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <details
      ref={ref}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      className="group mb-8 rounded-lg border border-rule bg-surface xl:hidden"
    >
      <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between px-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
        <span>On this page <span className="num ml-1 text-[12px] font-normal text-ink-3">{toc.length} parts</span></span>
        <ChevronDown size={18} aria-hidden className="transition-transform group-open:rotate-180" />
      </summary>
      <ol className="border-t border-rule px-2 py-2 text-[14.5px]">
        {toc.map((t) => (
          <li key={t.id}><a href={`#${t.id}`} onClick={() => close()} className={`grid min-h-[44px] grid-cols-[34px_1fr] items-center rounded px-2 hover:bg-sunk hover:text-ink ${t.depth > 2 ? "ml-5 text-ink-2" : "font-medium text-ink"}`}>
            <span className="num text-[12px] text-ink-3">{t.num ?? "·"}</span>{t.title}</a></li>
        ))}
      </ol>
    </details>
  );
}
