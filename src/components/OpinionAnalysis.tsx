import Link from "next/link";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface OpinionAnalysisProps {
  lead: Article;
  supporting: Article[];
}

export default function OpinionAnalysis({ lead, supporting }: OpinionAnalysisProps) {
  return (
    <section aria-labelledby="opinion-heading" className="bg-white">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-center justify-between gap-4 border-b border-line-light pb-4">
          <div>
            <p className="mono-label text-[11px] text-rust">Second Reading</p>
            <h2 id="opinion-heading" className="mt-1 font-serif text-3xl text-ink sm:text-4xl">
              Opinion &amp; Analysis
            </h2>
          </div>
          <Link href="/category/opinion" className="mono-label shrink-0 text-[11px] text-rust transition hover:text-forest-dark">
            Full Section &rarr;
          </Link>
        </div>

        <div className="mx-auto mt-10 max-w-3xl text-center">
          <Link href={`/article/${lead.slug}`} className="group block">
            <h3 className="font-serif text-3xl italic leading-tight text-ink transition group-hover:text-forest sm:text-5xl">
              {lead.title}
            </h3>
          </Link>
          <p className="mt-5 font-sans text-base leading-relaxed text-ink-soft">{lead.excerpt}</p>
          <p className="mono-label mt-4 text-[10px] text-muted">
            {lead.author}
            {lead.authorRole ? `, ${lead.authorRole}` : ""} &middot; {formatDateShort(lead.date)}
          </p>
        </div>

        {supporting.length > 0 ? (
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 border-t border-line-light pt-10 sm:grid-cols-3">
            {supporting.slice(0, 3).map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <h4 className="font-serif text-xl leading-snug text-ink transition group-hover:text-forest">
                  {article.title}
                </h4>
                <p className="mono-label mt-3 text-[10px] text-muted">
                  {article.author}
                  {article.authorRole ? `, ${article.authorRole}` : ""}
                </p>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
