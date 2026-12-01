import Link from "next/link";
import { brandMark } from "@/lib/brand-mark";

/**
 * Stacked lockup: mark from brandMark (PNG master, never a redraw),
 * 2px border-colour rule, then live name and tagline.
 */
export default function Lockup() {
  const { src, width, height, displayMaxWidth } = brandMark.sidebar;
  return (
    <Link href="/" className="group block w-full max-w-full rounded-sm text-center" style={{ maxWidth: displayMaxWidth }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        className="mark-on-light mx-auto h-auto w-full"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={brandMark.sidebar.darkSrc}
        alt=""
        width={width}
        height={height}
        className="mark-on-dark mx-auto h-auto w-full"
      />
      <span className="mx-auto mt-5 block h-[2px] w-full bg-rule" aria-hidden />
      <span className="mt-3 block font-sans text-[18px] font-semibold leading-none tracking-tight text-ink">
        Darsh Dave
      </span>
      <span className="mt-2 block font-mono text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-muted">
        AI Product Manager
      </span>
    </Link>
  );
}
