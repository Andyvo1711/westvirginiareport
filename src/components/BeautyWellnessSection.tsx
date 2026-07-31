import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface BeautyWellnessSectionProps {
  featured: Article;
  supporting: Article[];
}

export default function BeautyWellnessSection({ featured, supporting }: BeautyWellnessSectionProps) {
  return (
    <section aria-labelledby="beauty-heading" className="bg-white">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-center justify-between gap-4 border-b border-line-light pb-4">
          <div>
            <h2 id="beauty-heading" className="font-serif text-3xl text-ink sm:text-4xl">
              Beauty &amp; Wellness
            </h2>
            <p className="mt-2 max-w-xl font-sans text-sm text-ink-soft">Care, standards, and local service.</p>
          </div>
          <Link href="/category/beauty-wellness" className="mono-label shrink-0 text-[11px] text-rust transition hover:text-forest-dark">
            Full Section &rarr;
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[0.6fr_1fr]">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone/40">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                orientation="portrait"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mono-label mt-4 text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
            <h3 className="mt-2 font-serif text-2xl leading-snug text-ink transition group-hover:text-forest">
              {featured.title}
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
          </Link>

          <div className="flex flex-col divide-y divide-forest/15">
            {supporting.slice(0, 4).map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block py-4 first:pt-0">
                <p className="mono-label text-[10px] text-rust">{article.location ?? "Statewide"}</p>
                <h4 className="mt-1.5 font-serif text-lg leading-snug text-ink transition group-hover:text-forest">
                  {article.title}
                </h4>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
                <p className="mono-label mt-2 text-[10px] text-muted">{formatDateShort(article.date)}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
