import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import type { Article } from "@/types/article";

interface NewRiverEnvironmentProps {
  featured: Article;
  reports: Article[];
}

export default function NewRiverEnvironment({ featured, reports }: NewRiverEnvironmentProps) {
  return (
    <section aria-labelledby="new-river-heading" className="bg-river-dark">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-center justify-between gap-4 border-b border-paper/15 pb-4">
          <div>
            <h2 id="new-river-heading" className="font-serif text-3xl text-paper sm:text-4xl">
              New River &amp; Environment
            </h2>
            <p className="mt-2 max-w-xl font-sans text-sm text-paper/70">
              Water, land, communities, and the future of the Mountain State.
            </p>
          </div>
          <Link href="/category/environment" className="mono-label shrink-0 text-[11px] text-rust transition hover:text-stone">
            Full Section &rarr;
          </Link>
        </div>

        <Link href={`/article/${featured.slug}`} className="group mt-8 block">
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-paper/10">
            <SafeImage
              src={featured.image}
              alt={featured.title}
              fill
              sizes="100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <p className="mono-label mt-5 text-[11px] text-rust">{featured.location ?? "New River Region"}</p>
          <h3 className="mt-2 max-w-3xl font-serif text-2xl leading-tight text-paper transition group-hover:text-stone sm:text-4xl">
            {featured.title}
          </h3>
          <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-paper/70">{featured.excerpt}</p>
        </Link>

        {reports.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-paper/15 pt-8 sm:grid-cols-3">
            {reports.slice(0, 3).map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <p className="mono-label text-[10px] text-rust">{article.location ?? "Statewide"}</p>
                <h4 className="mt-1.5 font-serif text-lg leading-snug text-paper transition group-hover:text-stone">
                  {article.title}
                </h4>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
