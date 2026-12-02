import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { neighbours } from "@/lib/nav";
import type { TocEntry } from "@/lib/teardown";
import Toc, { MobileToc } from "./Toc";

export function PageFrame({ href, toc, children, header, showMobileToc = true, showPrevNext = true }: { href: string; toc?: TocEntry[]; children: React.ReactNode; header: React.ReactNode; showMobileToc?: boolean; showPrevNext?: boolean }) {
  return (
    <div className="page-frame mx-auto w-full min-w-0 max-w-[var(--page-max)] px-5 pb-20 pt-8 sm:px-8 lg:px-12 lg:pt-12 xl:px-14 2xl:px-16">
      {header}
      {showMobileToc && toc && toc.length > 0 && <MobileToc toc={toc} />}
      <div className={toc && toc.length ? "xl:grid xl:grid-cols-[minmax(0,1fr)_var(--toc-w)] xl:gap-14" : ""}>
        <div className="min-w-0">{children}{showPrevNext && <PrevNext href={href} />}</div>
        {toc && toc.length > 0 && <Toc toc={toc} />}
      </div>
    </div>
  );
}

export function PageHeader({ eyebrow, title, lede, meta, dataTour }: { eyebrow?: React.ReactNode; title: string; lede?: React.ReactNode; meta?: React.ReactNode; dataTour?: string }) {
  return (
    <header className="max-w-[var(--content-max)] pb-8">
      <div {...(dataTour ? { "data-tour": dataTour } : {})}>
        <p className={`eyebrow ${eyebrow ? "" : "invisible select-none"}`} aria-hidden={!eyebrow || undefined}>
          {eyebrow ?? " "}
        </p>
        <h1 className="display mt-3 text-[clamp(2.1rem,1.5rem+2.6vw,3.6rem)] text-ink">{title}</h1>
        {lede && <p className="section-lede mt-5 max-w-[62ch] text-[1.13rem] leading-relaxed text-ink-2 text-pretty">{lede}</p>}
      </div>
      {meta && <div className="mt-6">{meta}</div>}
    </header>
  );
}

export function PrevNext({ href }: { href: string }) {
  const { prev, next, index, total } = neighbours(href);
  return (
    <nav aria-label="Previous and next" className="mt-20 border-t border-rule pt-6">
      <p className="num mb-4 text-[12px] text-ink-3">Page {index + 1} of {total}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={prev.href} rel="prev" className="group flex min-h-[76px] flex-col justify-center rounded-lg border border-rule bg-surface px-5 py-4 hover:border-ink-3">
            <span className="flex items-center gap-1.5 text-[13px] text-ink-3"><ArrowLeft size={14} aria-hidden />Previous</span>
            <span className="mt-1 font-semibold text-ink group-hover:text-link">{prev.title}</span>
          </Link>
        ) : <span className="hidden sm:block" />}
        {next && (
          <Link href={next.href} rel="next" className="group flex min-h-[76px] flex-col justify-center rounded-lg border border-primary bg-primary px-5 py-4 text-right text-on-primary hover:bg-primary-hover hover:border-primary-hover sm:items-end">
            <span className="flex items-center justify-end gap-1.5 text-[13px] text-on-primary/80">Next<ArrowRight size={14} aria-hidden /></span>
            <span className="mt-1 font-semibold">{next.title}</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
