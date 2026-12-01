"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Globe, Mail, MousePointer2, Phone } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { revealAssignmentOverview } from "@/lib/jump-to-site";
import { takeDeepLink } from "@/lib/deep-link";

const SOCIALS: {
  href: string;
  label: string;
  icon: "linkedin" | "github" | "scholar" | "substack" | "reddit";
  external: true;
}[] = [
  { href: "https://www.linkedin.com/in/darsh-dave", label: "LinkedIn", icon: "linkedin", external: true },
  { href: "https://github.com/darshdevlab", label: "GitHub", icon: "github", external: true },
  { href: "https://scholar.google.com/citations?user=pTkVRCcAAAAJ&hl=en", label: "Google Scholar", icon: "scholar", external: true },
  { href: "https://substack.com/@darshdave1999", label: "Substack", icon: "substack", external: true },
  { href: "https://www.reddit.com/user/darsh-dave", label: "Reddit", icon: "reddit", external: true },
];

/** Official brand marks from the darshdave.com portfolio (Simple Icons CC0; LinkedIn is Font Awesome Free, CC BY 4.0). */
function BrandIcon({ name }: { name: (typeof SOCIALS)[number]["icon"] }) {
  const common = { "aria-hidden": true as const, focusable: false as const, className: "intro-brand-ic", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg" };
  switch (name) {
    case "linkedin":
      return (
        <svg {...common} viewBox="0 0 448 512">
          <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
        </svg>
      );
    case "github":
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );
    case "scholar":
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
        </svg>
      );
    case "substack":
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
        </svg>
      );
    case "reddit":
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z" />
        </svg>
      );
  }
}

export default function IntroScreen() {
  const router = useRouter();
  const rootRef = useRef<HTMLElement>(null);
  const [hints, setHints] = useState(true);
  const [pulsing, setPulsing] = useState(false);
  const [showHand, setShowHand] = useState(false);
  const opened = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !hints) return;
    const pulse = () => {
      setPulsing(true);
      window.setTimeout(() => setPulsing(false), 420);
    };
    const pulseTimer = window.setInterval(pulse, 5000);
    const handTimer = window.setTimeout(() => setShowHand(true), 10000);
    return () => {
      window.clearInterval(pulseTimer);
      window.clearTimeout(handTimer);
    };
  }, [hints]);

  const openOverview = () => {
    if (opened.current) return;
    opened.current = true;
    setHints(false);
    setPulsing(false);
    setShowHand(false);
    revealAssignmentOverview(rootRef.current, (href) => router.push(href), 500, takeDeepLink());
  };

  return (
    <section ref={rootRef} className="intro-screen" aria-label="Introduction" data-intro-hints={hints ? "on" : "off"}>
      <div className="intro-theme">
        <ThemeToggle />
      </div>

      <div className="intro-screen-inner">
        <h1 className="intro-title">CloudEagle.ai Assignment</h1>
        <p className="intro-by">By</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/about/darsh-dave-480.jpg"
          srcSet="/about/darsh-dave-320.jpg 320w, /about/darsh-dave-480.jpg 480w"
          sizes="(min-width: 1024px) 200px, 140px"
          alt="Photograph of Darsh Dave"
          width={480}
          height={480}
          className="intro-photo"
        />
        <p className="intro-name">Darsh Dave</p>

        <a
          className="intro-portfolio"
          href="https://darshdave.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Globe size={18} strokeWidth={1.75} aria-hidden />
          <span>darshdave.com</span>
        </a>

        <ul className="intro-socials">
          {SOCIALS.map((s) => (
            <li key={s.href}>
              <a className="intro-social" href={s.href} target="_blank" rel="noopener noreferrer">
                <BrandIcon name={s.icon} />
                <span>{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="intro-contacts">
          <li>
            <a className="intro-social" href="tel:+917676121429">
              <Phone size={16} strokeWidth={1.75} aria-hidden />
              <span>+91-7676121429</span>
            </a>
          </li>
          <li>
            <a className="intro-social intro-social-email" href="mailto:darsh.dave1999@gmail.com">
              <Mail size={16} strokeWidth={1.75} aria-hidden />
              <span>darsh.dave1999@gmail.com</span>
            </a>
          </li>
        </ul>

        <div className="intro-cta">
          <div className="intro-cta-inner">
            <button
              type="button"
              className={`intro-review${pulsing ? " is-pulsing" : ""}${showHand && hints ? " has-arrow" : ""}`}
              data-intro-pulse={pulsing ? "true" : "false"}
              onClick={openOverview}
            >
              Review Assignment
            </button>
            {showHand && hints && (
              <span className="intro-arrow" data-intro-arrow="true" aria-hidden="true">
                <MousePointer2 size={28} strokeWidth={1.75} />
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
