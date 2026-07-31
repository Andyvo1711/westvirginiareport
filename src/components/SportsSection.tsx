import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import type { Article } from "@/types/article";

interface SportsSectionProps {
  featured: Article;
  supporting: Article[];
}

const SAMPLE_SCORES = [
  "Mountaineers 27, Visiting Rivals 20 (Final)",
  "Herd 14, Regional Opponent 10 (Final)",
  "State Class AAA Semifinal — Saturday, 7:00 PM",
];

export default function SportsSection({ featured, supporting }: SportsSectionProps) {
  return (
    <section aria-labelledby="sports-heading" className="bg-paper">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-center justify-between gap-4 border-b border-line-light pb-4">
          <h2 id="sports-heading" className="font-serif text-3xl text-ink sm:text-4xl">
            Sports
          </h2>
          <Link href="/category/sports" className="mono-label text-[11px] text-rust transition hover:text-forest-dark">
            Full Section &rarr;
          </Link>
        </div>

        <Link href={`/article/${featured.slug}`} className="group mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-stone/40">
            <SafeImage src={featured.image} alt={featured.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-center border-t-2 border-rust pt-4 lg:border-t-0 lg:pt-0">
            <p className="mono-label text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
            <h3 className="mt-2 font-serif text-3xl leading-tight text-ink transition group-hover:text-forest">
              {featured.title}
            </h3>
            <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink-soft">{featured.excerpt}</p>
          </div>
        </Link>

        {supporting.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-line-light pt-8 sm:grid-cols-3">
            {supporting.slice(0, 3).map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <p className="mono-label text-[10px] text-rust">{article.location ?? "Statewide"}</p>
                <h4 className="mt-1.5 font-serif text-lg leading-snug text-ink transition group-hover:text-forest">
                  {article.title}
                </h4>
              </Link>
            ))}
          </div>
        ) : null}

        <div className="mt-10 border border-line-light bg-white p-5">
          <p className="mono-label text-[10px] text-muted">Sample Data &mdash; Illustrative Only</p>
          <ul className="mt-2 flex flex-col gap-1.5 font-mono text-xs text-ink-soft sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-1.5">
            {SAMPLE_SCORES.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
