import Link from "next/link";
import { getCategoryMeta } from "@/lib/categories";
import type { Article } from "@/types/article";

interface LatestReportsProps {
  articles: Article[];
}

const BASE_HOUR = 10;
const BASE_MINUTE = 42;

function markerFor(index: number): string {
  const totalMinutes = BASE_HOUR * 60 + BASE_MINUTE - index * 21;
  const normalized = ((totalMinutes % (24 * 60)) + 24 * 60) % (24 * 60);
  const hour24 = Math.floor(normalized / 60);
  const minute = normalized % 60;
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
}

export default function LatestReports({ articles }: LatestReportsProps) {
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="latest-reports-heading" className="border-y border-line-light bg-paper">
      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 border-b border-line-light pb-4">
          <h2 id="latest-reports-heading" className="font-serif text-2xl text-ink sm:text-3xl">
            Latest Reports
          </h2>
          <Link href="/archive" className="mono-label text-[11px] text-rust transition hover:text-forest-dark">
            Full Archive &rarr;
          </Link>
        </div>
        <ul>
          {articles.map((article, index) => {
            const meta = getCategoryMeta(article.category);
            return (
              <li key={article.slug} className="border-b border-line-light py-3 last:border-b-0">
                <Link
                  href={`/article/${article.slug}`}
                  className="group grid grid-cols-[64px_auto_1fr] items-baseline gap-3 sm:grid-cols-[76px_120px_1fr] sm:gap-4"
                >
                  <span className="mono-label text-[10px] text-muted sm:text-[11px]">{markerFor(index)}</span>
                  <span className="mono-label truncate text-[10px] text-rust sm:text-[11px]">
                    {meta?.technicalLabel ?? "West Virginia"}
                  </span>
                  <span className="font-sans text-sm text-ink transition group-hover:text-forest sm:text-base">
                    {article.title}
                    {article.location ? <span className="ml-2 text-muted">&mdash; {article.location}</span> : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
