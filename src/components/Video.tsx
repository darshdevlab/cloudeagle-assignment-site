const BASE = process.env.NEXT_PUBLIC_MEDIA_BASE ?? "/media/video";

export default function Video({ slug, title, duration, partial }: { slug: string; title: string; duration: string; partial?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-rule bg-surface">
      <video controls preload="metadata" playsInline poster={`${BASE}/${slug}.poster.jpg`} width={1280} height={800} className="block aspect-[16/10] w-full bg-ink" aria-label={`${title} walkthrough recording, ${duration}, no audio${partial ? ", partial recording" : ""}`}>
        <source src={`${BASE}/${slug}.webm`} type="video/webm" />
        <source src={`${BASE}/${slug}.mp4`} type="video/mp4" />
      </video>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-rule px-4 py-3 text-[13.5px] text-ink-2">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-ink">{title} walkthrough</span>
          <span>· free tier, 1 Dec 2026 · screen recording, no audio</span>
          {partial && <span className="num inline-flex items-center rounded-sm bg-caution-soft px-1.5 py-0.5 text-[12px] font-medium text-caution">Partial recording</span>}
        </span>
        <span className="num text-[12px] text-ink-3">{duration}</span>
      </figcaption>
    </figure>
  );
}
