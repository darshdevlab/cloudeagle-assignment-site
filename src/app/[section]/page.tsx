import { notFound } from "next/navigation";
import { sections } from "@/lib/nav";
import { PageFrame, PageHeader } from "@/components/Page";

const later = sections.filter((s) => Number(s.n) >= 4);
export const dynamicParams = false;
export function generateStaticParams() { return later.map((s) => ({ section: s.href.slice(1) })); }
export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  return { title: later.find((s) => s.href === `/${section}`)?.title };
}

export default async function SectionStub({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const s = later.find((x) => x.href === `/${section}`);
  if (!s) notFound();
  return (
    <PageFrame href={s.href}
      header={<PageHeader eyebrow={`Section ${s.n}`} title={s.title} lede={s.blurb} />}>
      {s.children && (
        <ol className="max-w-[68ch] divide-y divide-rule border-y border-rule">
          {s.children.map((c, i) => (
            <li key={c.href} id={c.href.split("#")[1]} className="grid scroll-mt-24 grid-cols-[44px_1fr] py-4"><span className="num text-[13px] text-ink-3">{String(i + 1).padStart(2, "0")}</span><span className="font-medium">{c.title}</span></li>
          ))}
        </ol>
      )}
    </PageFrame>
  );
}
