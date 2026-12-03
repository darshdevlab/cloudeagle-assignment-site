import Link from "next/link";
import { SectionHead } from "@/components/Prd";
import { PRD_MORE, type MoreBlock } from "@/lib/prd-more";
import { PRD_SECTIONS } from "@/lib/prd";

function Blocks({ blocks }: { blocks: MoreBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.k === "para") return <p key={i} className="prd-flow-intro">{b.t}</p>;
        const title = "title" in b && b.title ? <h3 className="hn-h3 hn-more-h">{b.title}</h3> : null;
        if (b.k === "list")
          return (
            <div key={i} className="hn-more">
              {title}
              <ul className="hn-list">{b.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          );
        if (b.k === "cards")
          return (
            <div key={i} className="hn-more">
              {title}
              <ul className="hn-cards">
                {b.items.map((x) => (
                  <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p></li>
                ))}
              </ul>
            </div>
          );
        if (b.k === "links")
          return (
            <p key={i} className="prd-deliv-links">
              {b.items.map((l) => <Link key={l.href} href={l.href} className="prd-btn">{l.label}</Link>)}
            </p>
          );
        return (
          <div key={i} className="hn-more">
            {title}
            <div className="hn-table-wrap" role="region" aria-label={b.title ?? "Table"}>
              <table className="hn-table">
                <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {b.rows.map((r, ri) => (
                    <tr key={ri}>{r.map((cell, ci) => <td key={ci} data-label={b.head[ci]}>{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </>
  );
}

/** PRD sections 10 to 24. */
export default function PrdMore() {
  return (
    <>
      {PRD_MORE.map((s) => {
        const meta = PRD_SECTIONS.find((x) => x.n === s.n)!;
        return (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="prd-section scroll-mt-24">
            <SectionHead n={s.n} id={s.id} title={meta.title} lede={s.lede} />
            <Blocks blocks={s.blocks} />
          </section>
        );
      })}
    </>
  );
}
