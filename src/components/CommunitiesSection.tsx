import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import type { Article } from "@/types/article";

interface CommunitiesSectionProps {
  featured: Article;
  supporting: Article[];
}

export default function CommunitiesSection({ featured, supporting }: CommunitiesSectionProps) {
  return (
    <section aria-labelledby="communities-heading" className="bg-white">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-center justify-between gap-4 border-b border-forest/20 pb-4">
          <div>
            <h2 id="communities-heading" className="font-serif text-3xl text-ink sm:text-4xl">
              Communities
            </h2>
            <p className="mt-2 max-w-xl font-sans text-sm text-ink-soft">
              Local life, public institutions, and the people shaping West Virginia towns.
            </p>
          </div>
          <Link href="/category/communities" className="mono-label shrink-0 text-[11px] text-rust transition hover:text-forest-dark">
            Full Section &rarr;
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone/40">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <p className="mono-label mt-4 text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
            <h3 className="mt-2 font-serif text-2xl leading-snug text-ink transition group-hover:text-forest sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
          </Link>

          <div className="flex flex-col divide-y divide-forest/15">
            {supporting.slice(0, 4).map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group flex items-start gap-4 py-4 first:pt-0">
                <div className="relative aspect-square w-20 shrink-0 overflow-hidden bg-stone/40">
                  <SafeImage src={article.image} alt={article.title} fill sizes="80px" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div>
                  <p className="mono-label text-[10px] text-rust">{article.location ?? "Statewide"}</p>
                  <h4 className="mt-1 font-serif text-base leading-snug text-ink transition group-hover:text-forest">
                    {article.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
