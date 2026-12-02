import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, Link as LinkIcon, ArrowRight } from "lucide-react";
import TourStartButton from "@/components/TourStartButton";
import { SHOW_FULL_SITE } from "@/lib/site-flags";

export const metadata: Metadata = { title: "About me" };

const summary =
  "I am a product manager building scalable AI products that solve real user problems. At Refyne I own the roadmap for internal AI products, taking them from discovery to launch with engineering, risk, finance and growth teams. I am pursuing a PhD in AI at IIIT Allahabad (for working professionals).";

const tiles = [
  {
    href: "/start",
    title: "Start here",
    line: "The answer in one page, and how this site is organised.",
  },
  {
    href: "/competitors",
    title: "Competitor analysis",
    line: "Six hands-on trials, with walkthrough videos and screenshots.",
  },
  {
    href: "/competitors/comparison",
    title: "Comparison table",
    line: "Nine products, side by side.",
  },
  {
    href: "/competitors/market-gaps",
    title: "Market problems and gaps",
    line: "Gaps no one in this set solves well, and where CloudEagle can win.",
  },
];

const visibleTiles = SHOW_FULL_SITE ? tiles : tiles.filter((t) => t.href === "/start");

export default function AboutMe() {
  return (
    <div className="about-page px-6 pb-12 pt-8 lg:px-0 lg:pb-14 lg:pl-16 lg:pr-8 lg:pt-[72px]">
      <div className="w-full min-w-0 max-w-[960px]">
        {/* Identity: photo and name open the site on the intro screen above this shell */}
        <div>
          <p className="font-mono text-[12px] font-medium uppercase leading-none tracking-[0.12em] text-muted">
            About me
          </p>
          <h2 className="mt-3 text-pretty font-serif text-[clamp(2rem,8vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em] text-ink lg:mt-3 lg:text-[64px] lg:leading-[68px]">
            AI Product Manager
          </h2>
          <p className="mt-2 font-sans text-[18px] font-semibold leading-7 text-ink lg:mt-2 lg:text-[20px] lg:leading-7">
            Darsh Dave
          </p>
        </div>

        {/* Row 2: summary + tour + contact */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="max-w-[56ch] font-sans text-base leading-7 text-ink lg:text-[18px] lg:leading-[30px]">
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
                  <span className="font-sans text-base underline decoration-link/40 underline-offset-[3px]">+91-7676121429</span>
                </a>
              </li>
              <li>
                <a href="mailto:darsh.dave1999@gmail.com" className="flex min-h-11 items-center gap-3 text-link">
                  <Mail size={18} className="shrink-0 text-muted" aria-hidden />
                  <span className="break-all font-sans text-base underline decoration-link/40 underline-offset-[3px]">darsh.dave1999@gmail.com</span>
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
                        className="inline-flex min-h-11 items-center font-sans text-base text-link underline decoration-link/40 underline-offset-[3px] hover:decoration-link"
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

        {/* Row 3: tour tiles. Meta line omitted, because a duration for the tour would be a guess. */}
        <section className="mt-8 lg:mt-12" aria-labelledby="tour-tiles-label">
          <p id="tour-tiles-label" className="font-mono text-[12px] font-medium uppercase leading-none tracking-[0.12em] text-muted">
            What’s inside the tour
          </p>
          <ol className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {visibleTiles.map((t) => (
              <li key={t.href} className="min-w-0">
                <Link
                  href={t.href}
                  className="flex h-full min-h-11 min-w-0 flex-col rounded-lg border border-rule bg-surface p-4 no-underline hover:bg-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:min-h-[120px] lg:p-5"
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="text-pretty font-serif text-[18px] font-medium leading-6 text-ink sm:text-[20px] sm:leading-[26px]">{t.title}</span>
                    <ArrowRight size={16} strokeWidth={2} className="mt-1 shrink-0 text-link" aria-hidden />
                  </span>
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
