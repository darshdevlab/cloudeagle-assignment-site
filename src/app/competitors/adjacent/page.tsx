import { chunk, render } from "@/lib/teardown";
import { PageFrame, PageHeader } from "@/components/Page";

export const metadata = { title: "Adjacent tools" };
const tools = [["6. Merge", "Merge", "Unified API"], ["8. Zylo", "Zylo", "SMAT"], ["9. Zluri", "Zluri", "SMAT + IGA"]];

export default async function Adjacent() {
  const parts = await Promise.all(tools.map(async ([h, name, cat]) => ({ name, cat, ...(await render(chunk(h).body.replace(/^### /gm, "#### "), { shift: 1 })) })));
  const toc = parts.map((p) => ({ id: p.name.toLowerCase(), title: p.name, depth: 2 }));
  return (
    <PageFrame href="/competitors/adjacent" toc={toc}
      header={<PageHeader eyebrow="Section 02 · Short teardowns" title="Adjacent tools" lede="A unified API and two SaaS-management incumbents. None generates a connector from docs; they set the bar for data depth, governance and the CloudEagle buyer." />}>
      {parts.map((p) => (
        <section key={p.name} id={p.name.toLowerCase()} aria-labelledby={`${p.name}-h`} className="scroll-mt-24 border-t border-ink pt-6 first:border-t-0 first:pt-0 [&+section]:mt-16">
          <p className="eyebrow">{p.cat}</p>
          <h2 id={`${p.name}-h`} className="display mt-1 text-[2rem]">{p.name}</h2>
          <div className="prose mt-2 [&_h3]:mt-6 [&_h3]:text-[.82rem] [&_h3]:font-medium [&_h3]:uppercase [&_h3]:tracking-[.06em] [&_h3]:text-ink-3" dangerouslySetInnerHTML={{ __html: p.html }} />
        </section>
      ))}
    </PageFrame>
  );
}
