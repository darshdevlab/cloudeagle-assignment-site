import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, Link as LinkIcon, ArrowRight } from "lucide-react";
import TourStartButton from "@/components/TourStartButton";

export const metadata: Metadata = { title: "About me" };

const summary =
  "I am a product manager building scalable AI products that solve real user problems. At Refyne I own the roadmap for internal AI products, taking them from discovery to launch with engineering, risk, finance and growth teams. I am pursuing a PhD in AI at IIIT Allahabad (for working professionals).";

const tiles = [
  {
    n: "Step 2 · Start here",
    href: "/start",
    title: "Start here",
    line: "The answer in one page, and how this site is organised.",
  },
  {
    n: "Step 3 · Competitor analysis",
    href: "/competitors",
    title: "Competitor analysis",
    line: "Six hands-on trials, with walkthrough videos and screenshots.",
  },
  {
    n: "Step 7 · Comparison table",
    href: "/competitors/comparison",
    title: "Comparison table",
    line: "Nine products, side by side.",
  },
  {
    n: "Step 8 · Market problems and gaps",
    href: "/competitors/market-gaps",
    title: "Market problems and gaps",
    line: "Gaps no one in this set solves well, and where CloudEagle can win.",
  },
];

export default function AboutMe() {
  return (
    <div className="px-6 pb-12 pt-8 lg:px-0 lg:pb-14 lg:pl-16 lg:pr-8 lg:pt-[72px]">
      <div className="w-full max-w-[960px]">
        {/* Row 1: photo + identity */}
        <div className="flex items-start gap-5 lg:grid lg:grid-cols-12 lg:gap-8 lg:gap-y-0">
          <div className="shrink-0 lg:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/about/darsh-dave.png"
              alt="Photograph of Darsh Dave"
              width={254}
              height={256}
              className="h-24 w-24 rounded-full bg-white object-cover p-1 ring-1 ring-primary lg:h-[112px] lg:w-[112px]"
            />
          </div>
          <div className="min-w-0 lg:col-span-10">
            <p className="font-mono text-[12px] font-medium uppercase leading-none tracking-[0.12em] text-muted">
              Section 01 · About me
            </p>
            <h1 className="mt-3 font-serif text-[40px] font-semibold leading-[44px] tracking-[-0.02em] text-ink lg:mt-3 lg:text-[64px] lg:leading-[68px]">
              AI Product Manager
            </h1>
            <p className="mt-2 font-sans text-[18px] font-semibold leading-7 text-ink lg:mt-2 lg:text-[20px] lg:leading-7">
              Darsh Dave
            </p>
          </div>
        </div>

        {/* Row 2: summary + tour + contact */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="max-w-[56ch] font-sans text-[17px] leading-7 text-ink lg:text-[18px] lg:leading-[30px]">
              {summary}
            </p>
            <div className="mt-6 lg:mt-7">
              <TourStartButton />
            </div>
          </div>

          <aside className="rounded-xl bg-tint p-6 lg:col-span-5" aria-labelledby="contact-label">
            <p id="contact-label" className="font-mono text-[12px] font-medium uppercase leading-none tracking-[0.12em] text-muted">
              Contact
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a href="tel:+917676121429" className="flex min-h-11 items-center gap-3 text-link">
                  <Phone size={18} className="shrink-0 text-muted" aria-hidden />
                  <span className="font-sans text-[15px] underline decoration-link/40 underline-offset-[3px]">+91-7676121429</span>
                </a>
              </li>
              <li>
                <a href="mailto:darsh.dave1999@gmail.com" className="flex min-h-11 items-center gap-3 text-link">
                  <Mail size={18} className="shrink-0 text-muted" aria-hidden />
                  <span className="font-sans text-[15px] underline decoration-link/40 underline-offset-[3px]">darsh.dave1999@gmail.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <LinkIcon size={18} className="mt-[13px] shrink-0 text-muted" aria-hidden />
                <ul className="flex min-w-0 flex-wrap items-center">
                  {[
                    { href: "https://darshdave.com", label: "darshdave.com" },
                    { href: "https://www.linkedin.com/in/darshdave/", label: "LinkedIn" },
                    { href: "https://github.com/DarshDave-Refyne", label: "GitHub" },
                  ].map((c, i) => (
                    <li key={c.href} className="flex items-center">
                      {i > 0 && <span className="px-2 text-muted" aria-hidden>·</span>}
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center font-sans text-[15px] text-link underline decoration-link/40 underline-offset-[3px] hover:decoration-link"
                      >
                        {c.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </aside>
        </div>

        {/* Row 3: tour tiles. Meta line omitted — a duration for the tour would be a guess. */}
        <section className="mt-8 lg:mt-12" aria-labelledby="tour-tiles-label">
          <p id="tour-tiles-label" className="font-mono text-[12px] font-medium uppercase leading-none tracking-[0.12em] text-muted">
            What’s inside the tour
          </p>
          <ol className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {tiles.map((t) => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  className="flex h-full min-h-11 flex-col rounded-lg border border-rule bg-surface p-4 no-underline hover:bg-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:min-h-[120px] lg:p-5"
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[12px] font-medium leading-snug text-link">{t.n}</span>
                    <ArrowRight size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-link" aria-hidden />
                  </span>
                  <span className="mt-3 hidden font-serif text-[20px] font-medium leading-[26px] text-ink lg:block">{t.title}</span>
                  <span className="mt-2 hidden font-sans text-[14px] leading-5 text-muted lg:block">{t.line}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
