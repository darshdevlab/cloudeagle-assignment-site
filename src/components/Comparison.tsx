"use client";
import { useEffect, useRef, useState } from "react";
import StatusTag, { type StatusKind } from "./StatusTag";

type Row = { label: string; values: string[] };
const GROUPS = [
  { id: "builders", label: "Docs-to-connector builders", cols: [0, 1, 2, 3, 4] },
  { id: "adjacent", label: "Adjacent and SMAT", cols: [5, 6, 7, 8] },
  { id: "all", label: "All nine" },
] as const;

function inline(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`(.+?)`/g, "<code>$1</code>");
}

function Cell({ v }: { v: string }) {
  const plain = v.replace(/\*\*/g, "");
  const m = /^(Yes|No|Partial|n\/a)\b\s*(.*)$/s.exec(plain);
  if (m) {
    const k = m[1] as StatusKind;
    return (
      <span className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
        <StatusTag status={k} />
        {m[2] && <span dangerouslySetInnerHTML={{ __html: inline(m[2]) }} />}
      </span>
    );
  }
  return <span dangerouslySetInnerHTML={{ __html: inline(v) }} />;
}

export default function Comparison({ head, rows }: { head: string[]; rows: Row[] }) {
  const [g, setG] = useState<(typeof GROUPS)[number]["id"]>("builders");
  const [more, setMore] = useState(0);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const group = GROUPS.find((x) => x.id === g)!;
  const cols = "cols" in group ? [...group.cols] : head.map((_, i) => i);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const update = () => {
      const ths = [...el.querySelectorAll<HTMLElement>("thead th[data-col]")];
      const hidden = ths.filter((th) => {
        const r = th.getBoundingClientRect();
        const cr = el.getBoundingClientRect();
        return r.right > cr.right - 8;
      }).length;
      setMore(hidden);
      setCanLeft(el.scrollLeft > 2);
      setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => { el.removeEventListener("scroll", update); ro.disconnect(); };
  }, [g, cols.length]);

  return (
    <div id="comparison">
      <div data-tour="comparison" role="group" aria-label="Filter products" className="mb-5 flex flex-wrap gap-2">
        {GROUPS.map((x) => (
          <button key={x.id} type="button" aria-pressed={g === x.id} onClick={() => setG(x.id)}
            className={`min-h-[44px] rounded-full border px-4 text-[14px] font-medium ${g === x.id ? "border-primary bg-primary text-on-primary" : "border-ink-3 bg-surface text-ink hover:border-ink"}`}>{x.label}</button>
        ))}
      </div>

      <div className="hidden md:block">
        <div className="relative">
          <div ref={scroller} className="table-scroll-pane max-h-[78vh] overflow-auto rounded-lg border border-rule bg-surface" tabIndex={0} role="region" aria-label="Comparison table, scrolls in both directions">
            <table className={`border-separate border-spacing-0 text-[13.5px] leading-[1.5] ${g === "builders" ? "w-full table-fixed" : "w-max min-w-full"}`}>
              <caption className="sr-only">Nine products compared across {rows.length} dimensions</caption>
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 top-0 z-30 w-[9.5rem] border-b border-r border-rule bg-sunk px-3 py-3 text-left align-bottom text-[12px] font-semibold text-ink-2">Dimension</th>
                  {cols.map((i) => (
                    <th key={i} data-col={i} scope="col" className={`sticky top-0 z-20 border-b border-rule bg-sunk px-3 py-3 text-left align-bottom text-[13.5px] font-semibold text-ink ${g === "all" ? "w-[13rem] min-w-[13rem]" : ""} ${i === 5 && g === "all" ? "border-l-2 border-l-rule-strong" : ""}`}>
                      <span className="flex min-h-[3.5rem] flex-col justify-between gap-1">
                        <span className="num block text-[12px] font-normal text-ink-3">{i < 5 ? "Builder" : "Adjacent"}</span>
                        <span className="block leading-snug">{head[i]}</span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="group">
                    <th scope="row" className="sticky left-0 z-10 border-b border-r border-rule bg-surface px-3 py-3 text-left align-top font-semibold text-ink group-hover:bg-paper">{r.label}</th>
                    {cols.map((i) => (
                      <td key={i} className={`border-b border-rule px-3 py-3 align-top text-ink [&_code]:rounded [&_code]:bg-sunk [&_code]:px-1 [&_code]:text-[12px] group-hover:bg-paper ${i === 5 && g === "all" ? "border-l-2 border-l-rule-strong" : ""}`}><Cell v={r.values[i] ?? ""} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {canLeft && (
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 rounded-l-lg bg-gradient-to-r from-surface to-transparent" aria-hidden />
          )}
          {canRight && (
            <div className="pointer-events-none absolute inset-y-0 right-0 flex w-28 items-center justify-end rounded-r-lg bg-gradient-to-l from-surface via-surface/85 to-transparent pr-3">
              {more > 0
                ? <span className="pointer-events-none num rounded-full bg-ink px-2.5 py-1 text-[12px] font-medium text-inverse shadow-sm">→ {more} more</span>
                : null}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4 md:hidden">
        <div className="sticky top-[calc(var(--topbar-h)+2px)] z-20 -mx-5 border-b border-rule bg-paper/95 px-5 py-3 backdrop-blur">
          <label htmlFor="dim" className="eyebrow mb-1.5 block">Jump to dimension</label>
          <select id="dim" className="h-11 w-full rounded-md border border-ink-3 bg-surface px-3 text-[15px] text-ink"
            onChange={(e) => document.getElementById(e.target.value)?.scrollIntoView({ block: "start" })} defaultValue="">
            <option value="" disabled>Choose one of {rows.length}</option>
            {rows.map((r, i) => <option key={r.label} value={`dim-${i}`}>{r.label}</option>)}
          </select>
        </div>
        {rows.map((r, i) => (
          <section key={r.label} id={`dim-${i}`} className="scroll-mt-[150px] rounded-lg border border-rule bg-surface" aria-label={r.label}>
            <h3 className="border-b border-rule px-4 py-3 text-[15px] font-semibold">{r.label}</h3>
            <dl className="divide-y divide-rule">
              {cols.map((i) => (
                <div key={i} className="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] gap-3 px-4 py-2.5 text-base leading-snug">
                  <dt className="font-medium text-ink-2">{head[i]}</dt>
                  <dd className="min-w-0 text-ink [&_code]:rounded [&_code]:bg-sunk [&_code]:px-1 [&_code]:text-[12.5px] [overflow-wrap:anywhere]"><Cell v={r.values[i] ?? ""} /></dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
