import Link from "next/link";

/** Official Seal lockup: the द mark beside the name, never inside it. Gap is 0.32 S. */
export default function Lockup({ inverted = false }: { inverted?: boolean }) {
  const src = inverted ? "/brand/seal-khadi-96.png" : "/brand/seal-tobacco-96.png";
  const nameCls = inverted ? "text-khadi" : "text-tobacco";
  return (
    <Link href="/" className="group flex flex-nowrap items-center rounded-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={48} height={48} className="h-12 w-12 shrink-0" style={{ width: 48, height: 48 }} />
      <span className={`ml-[15px] whitespace-nowrap font-serif text-[22px] font-semibold leading-none tracking-[-0.015em] ${nameCls}`}>Darsh Dave</span>
    </Link>
  );
}
