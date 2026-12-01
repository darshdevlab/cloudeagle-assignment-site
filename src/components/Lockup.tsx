import Link from "next/link";

/**
 * Official v2 stacked lockup, composed (not redrawn):
 * real signature PNG master + 2px border-colour rule + live type.
 * The lockup/ PNGs bake "AI PRODUCT MANAGER" at an unreadable size;
 * README has no tagline-free variant, so the tagline is live text.
 */
export default function Lockup() {
  return (
    <Link href="/" className="group block max-w-[232px] rounded-sm text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/signature-ink.png"
        alt=""
        width={800}
        height={343}
        className="mx-auto h-auto w-full"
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
