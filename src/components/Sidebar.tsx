import Link from "next/link";
import { visibleSections } from "@/lib/nav";
import SidebarProfile from "./SidebarProfile";

export default function Sidebar({ pathname }: { pathname: string }) {
  const items = visibleSections();
  return (
    <div className="flex min-h-full flex-col border-r border-rule bg-surface px-5 pb-6 pt-6 text-ink">
      <SidebarProfile />

      <nav aria-label="Sections" data-tour="sidebar" className="mt-8 flex-1">
        <ol className="space-y-0.5">
          {items.map((s) => {
            const inSection = s.href === "/" ? pathname === "/" : pathname.startsWith(s.href);
            const isPage = pathname === s.href;
            return (
              <li key={s.n}>
                <Link href={s.href} aria-current={isPage ? "page" : undefined}
                  className={`group grid min-h-11 grid-cols-[30px_minmax(0,1fr)_auto] items-center gap-x-1 rounded-lg px-2 py-2 text-[14.5px] leading-snug transition-colors ${inSection ? "bg-primary font-semibold text-on-primary" : "text-ink hover:bg-tint"}`}>
                  <span className={`num text-[12px] ${inSection ? "text-on-primary" : "text-muted"}`}>{s.n}</span>
                  <span>{s.title}</span>
                  <span />
                </Link>
                {inSection && s.children && (
                  <ol className="mb-2 ml-[22px] mt-1 border-l border-rule">
                    {s.children.map((c) => {
                      const isActive = pathname === c.href;
                      return (
                        <li key={c.href}>
                          <Link href={c.href} aria-current={isActive ? "page" : undefined}
                            className={`-ml-px flex min-h-11 items-center justify-between gap-2 border-l-2 py-1.5 pl-3.5 pr-2 text-[14px] ${isActive ? "border-primary font-semibold text-ink" : "border-transparent text-muted hover:border-primary/50 hover:text-ink"}`}>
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
    </div>
  );
}
