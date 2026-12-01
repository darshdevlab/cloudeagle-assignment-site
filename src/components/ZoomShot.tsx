"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";

type Props = {
  k: string;
  alt: string;
  caption: string;
  w: number;
  h: number;
  fw: number;
  fh: number;
  sizes: string;
  /** Class for the trigger button (frame, border, shadow). */
  className?: string;
};

/**
 * A screenshot that opens its full frame in a native modal <dialog>.
 * The dialog gives a focus trap, Escape to close and focus return for free.
 * The display crop is a lazy, responsive WebP; the full frame loads only when opened.
 */
export default function ZoomShot({ k, alt, caption, w, h, fw, fh, sizes, className }: Props) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollY = useRef(0);

  useEffect(() => {
    const d = dialogRef.current;
    if (open && d && !d.open) {
      scrollY.current = window.scrollY;
      d.showModal();
      closeRef.current?.focus();
    }
  }, [open]);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`ca-zoom${className ? ` ${className}` : ""}`}
        aria-haspopup="dialog"
        style={{ maxWidth: Math.min(w, Math.round((w >= 1400 ? 420 : 480) * (w / h))) }}
        onClick={() => setOpen(true)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/analysis/${k}.webp`}
          srcSet={`/analysis/${k}-640.webp 640w, /analysis/${k}.webp ${w}w`}
          sizes={sizes}
          width={w}
          height={h}
          loading="lazy"
          decoding="async"
          alt={alt}
        />
        <span className="ca-enlarge">
          <Maximize2 size={14} strokeWidth={2} aria-hidden="true" />
          Enlarge
          <span className="sr-only"> (opens the full screenshot in a dialog)</span>
        </span>
      </button>

      {open && (
        <dialog
          ref={dialogRef}
          className="ca-lightbox"
          aria-label="Full screenshot"
          onClose={() => {
            setOpen(false);
            triggerRef.current?.focus({ preventScroll: true });
            // Closing must not move the page: put the scroll position back (the browser's own focus return can nudge it).
            const y = scrollY.current;
            window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
            requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior }));
          }}
          onClick={(e) => {
            if (e.target === dialogRef.current) close();
          }}
          onKeyDown={(e) => {
            // Keep Tab inside the dialog: wrap at either end.
            if (e.key !== "Tab") return;
            const f = [...e.currentTarget.querySelectorAll<HTMLElement>("button,[tabindex]")].filter((x) => x.tabIndex >= 0);
            if (!f.length) return;
            const first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          }}
        >
          <div className="ca-lightbox-bar">
            <p className="ca-lightbox-cap">{caption}</p>
            <button ref={closeRef} type="button" className="ca-lightbox-close" onClick={close}>
              <X size={16} strokeWidth={2} aria-hidden="true" />
              Close
            </button>
          </div>
          <div className="ca-lightbox-scroll" tabIndex={0} role="group" aria-label="Full frame, scrollable">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/analysis/${k}-full.webp`} width={fw} height={fh} alt={alt} decoding="async" />
          </div>
        </dialog>
      )}
    </>
  );
}
