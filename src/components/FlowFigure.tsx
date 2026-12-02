"use client";

import { useEffect, useRef, useState } from "react";
import { ImageOff, Maximize2, X } from "lucide-react";
type FlowImageMeta = { src: string; width: number; height: number };

type Props = {
  file: string;
  alt: string;
  caption: string;
  image: FlowImageMeta | null;
};

/**
 * Responsive figure for a FigJam export at /solution-and-deliverables/flows/4-X.png.
 * Missing files show a 'Diagram loading' placeholder (expected until the board is exported).
 * Present files open a native <dialog> lightbox, same pattern as ZoomShot.
 */
export default function FlowFigure({ file, alt, caption, image }: Props) {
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

  if (!image) {
    return (
      <figure className="prd-flow-fig">
        <div className="prd-flow-missing" role="img" aria-label={`${caption}. Diagram loading.`}>
          <ImageOff size={22} strokeWidth={1.75} aria-hidden="true" />
          <p className="prd-flow-missing-title">Diagram loading</p>
          <p className="prd-flow-missing-file">This figure will appear here once {file} is attached.</p>
        </div>
        <figcaption className="sr-only">{caption}</figcaption>
      </figure>
    );
  }

  const pan = image.width / image.height >= 3;

  return (
    <figure className={`prd-flow-fig${pan ? " prd-flow-pan" : ""}`}>
      {pan ? <p className="prd-flow-pan-hint">Scroll sideways to see the full diagram, or enlarge it.</p> : null}
      <div className={pan ? "prd-flow-pan-scroll" : undefined}>
      <button
        ref={triggerRef}
        type="button"
        className="ca-zoom prd-flow-zoom"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          loading="lazy"
          decoding="async"
        />
        <span className="ca-enlarge">
          <Maximize2 size={14} strokeWidth={2} aria-hidden="true" />
          Enlarge
          <span className="sr-only"> (opens the full diagram in a dialog)</span>
        </span>
      </button>
      </div>
      <figcaption className="sr-only">{caption}</figcaption>

      {open && (
        <dialog
          ref={dialogRef}
          className="ca-lightbox"
          aria-label={caption}
          onClose={() => {
            setOpen(false);
            triggerRef.current?.focus({ preventScroll: true });
            const y = scrollY.current;
            window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
          }}
          onClick={(e) => {
            if (e.target === dialogRef.current) close();
          }}
          onKeyDown={(e) => {
            if (e.key !== "Tab" || !dialogRef.current) return;
            const f = [...dialogRef.current.querySelectorAll<HTMLElement>("button")];
            if (!f.length) return;
            const first = f[0];
            const last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }}
        >
          <div className="ca-lightbox-bar">
            <p className="ca-lightbox-cap">{caption}</p>
            <button ref={closeRef} type="button" className="ca-lightbox-close" onClick={close}>
              <X size={16} strokeWidth={2} aria-hidden="true" />
              Close
            </button>
          </div>
          <div className="ca-lightbox-scroll prd-flow-light" tabIndex={0} role="group" aria-label="Full diagram, scrollable">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.src} width={image.width} height={image.height} alt={alt} decoding="async" />
          </div>
        </dialog>
      )}
    </figure>
  );
}
