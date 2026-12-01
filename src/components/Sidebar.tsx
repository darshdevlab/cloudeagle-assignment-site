import Link from "next/link";
import { sections } from "@/lib/nav";
import Lockup from "./Lockup";

export default function Sidebar({ pathname }: { pathname: string }) {
  return (
    <div className="flex min-h-full flex-col bg-tobacco px-5 pb-6 pt-6 text-khadi">
      <Lockup inverted />
      <p className="mt-3 whitespace-nowrap font-mono text-[12px] font-medium uppercase leading-none tracking-[0.04em] text-khadi/70">CloudEagle · Senior PM assignment</p>
      <p className="mt-2 whitespace-nowrap text-[14px] leading-5 text-khadi">AI-Generated Integration Builder</p>

      <nav aria-label="Sections" className="mt-8 flex-1">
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
                      const isActive = pathname === c.href;
                      return (
                        <li key={c.href}>
                          <Link href={c.href} aria-current={isActive ? "page" : undefined}
                            className={`-ml-px flex min-h-[36px] items-center justify-between gap-2 border-l-2 py-1.5 pl-3.5 pr-2 text-[14px] ${isActive ? "border-brass font-semibold text-khadi" : "border-transparent text-khadi/75 hover:border-brass/50 hover:text-khadi"}`}>
                            <span>{c.title}</span>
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
