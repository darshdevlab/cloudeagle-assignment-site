"use client";

import { jumpToSite } from "@/lib/jump-to-site";

/**
 * Full-viewport opening screen on About me. No chrome.
 * The app shell (sidebar, toggle, About me content) sits below and is reached by scroll or the cue.
 */
export default function IntroScreen() {
  return (
    <section className="intro-screen" aria-label="Introduction">
      <div className="intro-screen-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/about/darsh-dave-480.jpg"
          srcSet="/about/darsh-dave-320.jpg 320w, /about/darsh-dave-480.jpg 480w"
          sizes="(min-width: 1024px) 240px, 160px"
          alt="Photograph of Darsh Dave"
          width={480}
          height={480}
          className="intro-photo"
        />
        <h1 className="intro-name">Darsh Dave</h1>
        <hr className="intro-rule" aria-hidden="true" />
        <p className="intro-assignment">CloudEagle.ai Assignment</p>
      </div>
      <a className="intro-cue" href="#site" aria-labelledby="intro-cue-label" onClick={jumpToSite}>
        <svg className="intro-cue-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 7.5 10 13.5 16 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span id="intro-cue-label" className="sr-only">Continue to the assignment</span>
      </a>
    </section>
  );
}
