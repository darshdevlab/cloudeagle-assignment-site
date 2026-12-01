import { ArrowUpRight } from "lucide-react";
import { BrandIcon, PROFILE_LINKS } from "./BrandIcons";
import { ASSIGNMENT_DOC_URL } from "@/lib/overview";

/** New sidebar identity block: circular headshot, name, four icon links, assignment title. */
export default function SidebarProfile() {
  return (
    <div className="sidebar-profile">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/about/darsh-dave-320.jpg"
        srcSet="/about/darsh-dave-320.jpg 320w, /about/darsh-dave-480.jpg 480w"
        sizes="72px"
        alt="Photograph of Darsh Dave"
        width={72}
        height={72}
        className="sidebar-photo"
      />
      <p className="sidebar-name">Darsh Dave</p>
      <ul className="sidebar-socials">
        {PROFILE_LINKS.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label}
              className="sidebar-social"
            >
              <BrandIcon name={l.icon} />
              <span className="sidebar-tip">{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="sidebar-assignment">
        <a className="sidebar-assignment-link" href={ASSIGNMENT_DOC_URL} target="_blank" rel="noopener noreferrer">
          CloudEagle.ai Assignment
          <ArrowUpRight size={14} strokeWidth={2} aria-hidden />
          <span className="sr-only"> (opens the brief in a new tab)</span>
        </a>
      </p>
    </div>
  );
}
