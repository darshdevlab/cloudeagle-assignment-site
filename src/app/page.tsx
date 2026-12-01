import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About me" };

const contactRow1 = [
  { href: "tel:+917676121429", label: "+91-7676121429" },
  { href: "mailto:darsh.dave1999@gmail.com", label: "darsh.dave1999@gmail.com" },
];
const contactRow2 = [
  { href: "https://darshdave.com", label: "darshdave.com", ext: true },
  { href: "https://www.linkedin.com/in/darshdave/", label: "LinkedIn", ext: true },
  { href: "https://github.com/DarshDave-Refyne", label: "GitHub", ext: true },
];

export default function AboutMe() {
  return (
    <div className="mx-auto flex w-full max-w-[1240px] flex-col px-5 pb-16 pt-10 sm:px-8 lg:min-h-[calc(100dvh-var(--topbar-h))] lg:justify-center lg:px-12 lg:pb-20 lg:pt-8">
      <div className="grid max-w-[52rem] items-start gap-8 lg:grid-cols-[120px_minmax(0,36rem)] lg:gap-x-12 lg:gap-y-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/about/darsh-dave.png"
          alt="Photograph of Darsh Dave"
          width={254}
          height={256}
          className="h-24 w-24 shrink-0 rounded-full object-cover ring-1 ring-rule lg:h-[120px] lg:w-[120px]"
        />
        <div className="min-w-0">
          <p className="eyebrow">Section 01 · About me</p>
          <h1 className="mt-3 font-serif text-[2.375rem] font-semibold leading-[1.08] tracking-[-0.04em] text-ink whitespace-nowrap [text-wrap:nowrap] lg:text-[3.75rem] lg:tracking-[-0.015em]">AI Product Manager</h1>
          <p className="mt-3 text-[1.2rem] font-semibold leading-tight text-ink">Darsh Dave</p>

          <div className="mt-6">
            <p className="eyebrow">Contact</p>
            <ul className="mt-2 flex flex-col gap-0 lg:flex-row lg:flex-wrap lg:items-center">
              {contactRow1.map((c, i) => (
                <li key={c.href} className="flex items-center">
                  {i > 0 && <span className="hidden px-2 text-muted lg:inline" aria-hidden>·</span>}
                  <a href={c.href} className="inline-flex min-h-11 items-center text-[15px] text-link underline decoration-link/40 underline-offset-[3px] hover:decoration-link">{c.label}</a>
                </li>
              ))}
            </ul>
            <ul className="flex flex-row flex-wrap items-center gap-0">
              {contactRow2.map((c, i) => (
                <li key={c.href} className="flex items-center">
                  {i > 0 && <span className="px-2 text-muted" aria-hidden>·</span>}
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[15px] text-link underline decoration-link/40 underline-offset-[3px] hover:decoration-link">{c.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 max-w-[48ch] text-[1.05rem] leading-[1.6] text-ink">
            I am a product manager building scalable AI products that solve real user problems. At Refyne I own the roadmap for internal AI products, taking them from discovery to launch with engineering, risk, finance and growth teams. I am pursuing a PhD in AI at IIIT Allahabad (for working professionals).
          </p>

          <Link
            href="/start"
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 text-[15px] font-semibold text-on-primary hover:bg-primary-hover"
          >
            Take the tour of the assignment
          </Link>
        </div>
      </div>
    </div>
  );
}
