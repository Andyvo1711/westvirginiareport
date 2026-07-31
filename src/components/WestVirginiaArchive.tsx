import Link from "next/link";
import { FOOTER_CATEGORY_NAV, LOCAL_NAV } from "@/lib/nav";
import { tagLabel } from "@/lib/utils";
import type { Article } from "@/types/article";

interface WestVirginiaArchiveProps {
  recentArticles: Article[];
  tags: string[];
}

export default function WestVirginiaArchive({ recentArticles, tags }: WestVirginiaArchiveProps) {
  return (
    <section aria-labelledby="wv-archive-heading" className="border-t border-line-light bg-paper">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-2 border-b border-line-light pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="wv-archive-heading" className="font-serif text-3xl text-ink sm:text-4xl">
              West Virginia Archive
            </h2>
            <p className="mt-2 max-w-xl font-sans text-sm text-ink-soft">
              Reporting from every region of the Mountain State.
            </p>
          </div>
          <Link href="/archive" className="mono-label shrink-0 text-[11px] text-rust transition hover:text-forest-dark">
            All Stories &rarr;
          </Link>
        </div>

        {recentArticles.length > 0 ? (
          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2 border-b border-line-light pb-8 sm:grid-cols-2 lg:grid-cols-3">
            {recentArticles.slice(0, 9).map((article) => (
              <li key={article.slug} className="truncate">
                <Link href={`/article/${article.slug}`} className="font-sans text-sm text-ink-soft transition hover:text-forest">
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <p className="mono-label text-[11px] text-rust">Sections</p>
            <ul className="mt-4 flex flex-col gap-2">
              {FOOTER_CATEGORY_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-sans text-sm text-ink-soft transition hover:text-forest">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-label text-[11px] text-rust">Regional Archives</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {LOCAL_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-sans text-sm text-ink-soft transition hover:text-forest">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-label text-[11px] text-rust">Tag Archives</p>
            {tags.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {tags.slice(0, 16).map((tag) => (
                  <li key={tag}>
                    <Link
                      href={`/tag/${tag}`}
                      className="border border-line-light px-2.5 py-1 font-sans text-xs text-ink-soft transition hover:border-forest hover:text-forest"
                    >
                      {tagLabel(tag)}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 font-sans text-sm text-muted">Tags will appear here as stories publish.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
