"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";

export type Shot = { src: string; thumb: string; w: number; h: number; tw: number; th: number; step: string; caption: string; key?: boolean; file?: string };

export default function Gallery({ shots, label, initial = 4 }: { shots: Shot[]; label: string; initial?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => { setOpen(null); lastTrigger.current?.focus(); }, []);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);

  useEffect(() => {
    if (open === null) return;
    dialogRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab") {
        const f = [...dialogRef.current!.querySelectorAll<HTMLElement>("button")];
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, close, go]);

  const keys = shots.filter((s) => s.key);
  const preview = (keys.length >= 3 ? keys : shots).slice(0, initial);
  const visible = all ? shots : preview;
  const s = open !== null ? shots[open] : null;
  return (
    <div>
      <ol className={`section-cards grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2 ${visible.length > 4 ? "xl:grid-cols-3 2xl:grid-cols-3" : ""} ${visible.length > 6 ? "min-[1920px]:grid-cols-4" : ""}`}>
        {visible.map((shot, i) => (
          <li key={shot.src}>
            <figure>
              <button type="button" onClick={(e) => { lastTrigger.current = e.currentTarget; setOpen(i); }}
                className="group relative block w-full overflow-hidden rounded-md border border-rule bg-sunk text-left hover:border-ink-3"
                aria-label={`Open step ${shot.step}: ${shot.caption}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.thumb} width={shot.tw} height={shot.th} alt="" loading="lazy" decoding="async" className="aspect-[16/10] h-auto w-full max-w-full object-cover object-top" />
                <span className="absolute right-2 top-2 hidden rounded bg-ink/80 p-1.5 text-inverse group-hover:block group-focus-visible:block"><Maximize2 size={14} aria-hidden /></span>
              </button>
              <figcaption className="mt-2 grid grid-cols-[30px_1fr] text-[13.5px] leading-snug text-ink-2">
                <span className="num pt-px text-[12px] text-ink-3">{shot.step}</span>
                <span className="min-w-0">{shot.caption}{shot.key && <span className="num ml-1.5 inline-block rounded-sm bg-tint px-1.5 py-px text-[12px] text-ink">Key frame</span>}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
      {shots.length > initial && (
        <button type="button" onClick={() => setAll((a) => !a)} aria-expanded={all}
          className="mt-6 inline-flex min-h-[44px] items-center rounded-md border border-ink-3 bg-surface px-4 text-[14.5px] font-medium hover:border-ink">
          {all ? "Show fewer steps" : `Show all ${shots.length} steps`}
        </button>
      )}

      {s && open !== null && (
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={`${label}, step ${s.step} of ${shots.length}`} className="fixed inset-0 z-[60] flex flex-col bg-ink text-inverse">
          <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-5">
            <p className="num text-[13px] text-inverse/80">{label} · step {s.step} / {String(shots.length).padStart(2, "0")}</p>
            <button data-autofocus type="button" onClick={close} className="inline-flex h-11 items-center gap-2 rounded-md px-3 text-[14px] hover:bg-inverse/10"><X size={18} aria-hidden />Close</button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} width={s.w} height={s.h} alt={`${label} step ${s.step}: ${s.caption}`} className="max-h-full max-w-full rounded object-contain" />
            <button type="button" onClick={() => go(-1)} className="absolute left-1 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-inverse/10 hover:bg-inverse/20 sm:left-3"><ChevronLeft aria-hidden /><span className="sr-only">Previous step</span></button>
            <button type="button" onClick={() => go(1)} className="absolute right-1 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-inverse/10 hover:bg-inverse/20 sm:right-3"><ChevronRight aria-hidden /><span className="sr-only">Next step</span></button>
          </div>
          <p className="mx-auto max-w-[70ch] px-5 py-4 text-center text-[15px] text-inverse" aria-live="polite">{s.caption}</p>
        </div>
      )}
    </div>
  );
}
