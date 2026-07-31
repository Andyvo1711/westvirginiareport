import Link from "next/link";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface PoliticsSectionProps {
  lead: Article;
  reports: Article[];
}

export default function PoliticsSection({ lead, reports }: PoliticsSectionProps) {
  return (
    <section aria-labelledby="politics-heading" className="border-y border-line-light bg-white">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-center justify-between gap-4 border-b border-line-light pb-4">
          <h2 id="politics-heading" className="font-serif text-3xl text-ink sm:text-4xl">
            Politics
          </h2>
          <Link href="/category/politics" className="mono-label text-[11px] text-rust transition hover:text-forest-dark">
            Full Section &rarr;
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="flex flex-col gap-8 lg:border-r lg:border-line-light lg:pr-10">
            <Link href={`/article/${lead.slug}`} className="group block">
              <p className="mono-label text-[11px] text-rust">Lead Report</p>
              <h3 className="mt-3 font-serif text-2xl leading-tight text-ink transition group-hover:text-forest sm:text-3xl">
                {lead.title}
              </h3>
              <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-ink-soft">{lead.excerpt}</p>
              <p className="mono-label mt-4 text-[10px] text-muted">
                {lead.author} &middot; {formatDateShort(lead.date)}
              </p>
            </Link>

            {reports.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 border-t border-line-light pt-6 sm:grid-cols-3">
                {reports.slice(0, 3).map((article) => (
                  <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                    <p className="mono-label text-[10px] text-muted">{article.location ?? "Statewide"}</p>
                    <h4 className="mt-1.5 font-serif text-base leading-snug text-ink transition group-hover:text-forest">
                      {article.title}
                    </h4>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <div className="border border-line-light bg-paper p-6">
            <p className="mono-label text-[11px] text-rust">Policy Brief</p>
            <div className="mt-4 flex flex-col gap-4 font-sans text-sm leading-relaxed text-ink-soft">
              <div>
                <p className="mono-label text-[10px] text-ink">What Happened</p>
                <p className="mt-1">{lead.excerpt}</p>
              </div>
              <div>
                <p className="mono-label text-[10px] text-ink">Who Is Affected</p>
                <p className="mt-1">
                  {lead.location ? `${lead.location} residents and` : "Residents and"} local officials tracking the
                  outcome of this decision.
                </p>
              </div>
              <div>
                <p className="mono-label text-[10px] text-ink">What Happens Next</p>
                <p className="mt-1">
                  West Virginia Report will continue following this story as it moves through the next stage of
                  review.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
