import Link from "next/link";
import { Check } from "lucide-react";
import { sections, readingOrder } from "@/lib/nav";
import Lockup from "./Lockup";

export default function Sidebar({ pathname, visited }: { pathname: string; visited: string[] }) {
  const read = readingOrder.filter((r) => visited.includes(r.href)).length;
  return (
    <div className="flex min-h-full flex-col bg-tobacco px-5 pb-6 pt-6 text-khadi">
      <Lockup inverted />
      <p className="mt-3 whitespace-nowrap font-mono text-[12px] font-medium uppercase leading-none tracking-[0.04em] text-khadi/70">CloudEagle · Senior PM assignment</p>
      <p className="mt-2 whitespace-nowrap text-[14px] leading-5 text-khadi">AI-Generated Integration Builder</p>

      <div className="mt-7 rounded-[4px] border border-brass/40 bg-tobacco px-3 py-3" aria-label={`Reading progress: ${read} of ${readingOrder.length} pages read`} role="group">
        <div className="flex items-baseline justify-between">
          <span className="eyebrow !text-khadi/70">Reading progress</span>
          <span className="num text-[13px] font-medium text-khadi">{String(read).padStart(2, "0")} / {String(readingOrder.length).padStart(2, "0")}</span>
        </div>
        <div className="mt-2.5 flex gap-[3px]" aria-hidden>
          {readingOrder.map((r) => (
            <span key={r.href} className={`h-2 flex-1 rounded-[2px] ${r.href === pathname ? "bg-khadi" : visited.includes(r.href) ? "bg-brass" : "bg-khadi/15 ring-1 ring-inset ring-brass/35"}`} />
          ))}
        </div>
        <p className="num mt-2 text-[12px] text-khadi/70">{read === 0 ? "Not started" : `${read} page${read === 1 ? "" : "s"} read`}</p>
      </div>

      <nav aria-label="Sections" className="mt-6 flex-1">
        <ol className="space-y-0.5">
          {sections.map((s) => {
            const inSection = s.href === "/" ? pathname === "/" : pathname.startsWith(s.href);
            const isPage = pathname === s.href;
            return (
              <li key={s.n}>
                <Link href={s.href} aria-current={isPage ? "page" : undefined}
                  className={`group grid grid-cols-[30px_1fr_auto] items-baseline gap-x-1 rounded-[4px] px-2 py-2 text-[14.5px] leading-snug transition-colors ${inSection ? "bg-khadi/10 font-semibold text-khadi shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--brass)_45%,transparent)]" : "text-khadi/80 hover:bg-khadi/10 hover:text-khadi"}`}>
                  <span className={`num text-[12px] ${inSection ? "text-khadi" : "text-khadi/80"}`}>{s.n}</span>
                  <span>{s.title}</span>
                  <span />
                </Link>
                {inSection && s.children && (
                  <ol className="mb-2 ml-[22px] mt-1 border-l border-brass/35">
                    {s.children.map((c) => {
                      const active = pathname === c.href;
                      const seen = visited.includes(c.href);
                      return (
                        <li key={c.href}>
                          <Link href={c.href} aria-current={active ? "page" : undefined}
                            className={`-ml-px flex min-h-[36px] items-center justify-between gap-2 border-l-2 py-1.5 pl-3.5 pr-2 text-[14px] ${active ? "border-brass font-semibold text-khadi" : "border-transparent text-khadi/75 hover:border-brass/50 hover:text-khadi"}`}>
                            <span>{c.title}</span>
                            {seen && !active && !c.href.includes("#") && <Check size={14} className="shrink-0 text-brass" aria-label="Read" />}
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <p className="mt-8 border-t border-brass/35 pt-4 text-[12.5px] leading-relaxed text-khadi/75">
        I researched and trialled these products on 30 Nov – 1 Dec 2026 (IST). Private review copy.
      </p>
    </div>
  );
}
