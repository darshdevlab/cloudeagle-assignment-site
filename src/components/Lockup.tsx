import Link from "next/link";

/** Official v2 lockup: the real signature PNG plus typeset name, never a redraw. */
export default function Lockup() {
  return (
    <Link href="/" className="group block rounded-sm" aria-label="Darsh Dave, home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/lockup-stacked-light.png"
        alt="Darsh Dave, AI Product Manager"
        width={740}
        height={456}
        className="h-auto w-full max-w-[232px]"
      />
    </Link>
  );
}
