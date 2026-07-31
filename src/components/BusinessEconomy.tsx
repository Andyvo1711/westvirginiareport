import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface BusinessEconomyProps {
  featured: Article;
  supporting: Article[];
  profile?: Article;
}

const SUBLABELS = ["Legacy Industries", "Emerging Economy", "Small Business", "Workforce", "Housing"];

export default function BusinessEconomy({ featured, supporting, profile }: BusinessEconomyProps) {
  return (
    <section aria-labelledby="business-heading" className="bg-paper">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="border-b border-line-light pb-4">
          <div className="flex items-center justify-between gap-4">
            <h2 id="business-heading" className="font-serif text-3xl text-ink sm:text-4xl">
              Business &amp; Economy
            </h2>
            <Link href="/category/business" className="mono-label text-[11px] text-rust transition hover:text-forest-dark">
              Full Section &rarr;
            </Link>
          </div>
          <p className="mt-2 max-w-xl font-sans text-sm text-ink-soft">
            The industries, employers, and local businesses shaping West Virginia.
          </p>
          <p className="mono-label mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[10px] text-muted">
            {SUBLABELS.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone/40">
                <SafeImage src={featured.image} alt={featured.title} fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="mono-label text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
                <h3 className="mt-2 font-serif text-2xl leading-tight text-ink transition group-hover:text-forest">
                  {featured.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
              </div>
            </Link>

            {supporting.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-line-light pt-6 sm:grid-cols-2">
                {supporting.slice(0, 2).map((article) => (
                  <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                    <p className="mono-label text-[10px] text-muted">
                      {article.category === "technology" ? "Technology" : "Business"}
                    </p>
                    <h4 className="mt-1.5 font-serif text-lg leading-snug text-ink transition group-hover:text-forest">
                      {article.title}
                    </h4>
                    <p className="mono-label mt-2 text-[10px] text-muted">{formatDateShort(article.date)}</p>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <div className="flex flex-col gap-6">
            <div className="border border-line-light bg-white p-6">
              <p className="mono-label text-[11px] text-rust">Economy Brief</p>
              <p className="mt-3 font-sans text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
              <p className="mt-3 font-sans text-sm leading-relaxed text-ink-soft">
                West Virginia Report tracks employment, investment, and industry shifts across the state&rsquo;s
                legacy and emerging sectors.
              </p>
            </div>

            {profile ? (
              <Link href={`/article/${profile.slug}`} className="group block border border-line-light bg-white p-6">
                <p className="mono-label text-[11px] text-rust">Local Business Profile</p>
                <h4 className="mt-3 font-serif text-xl leading-snug text-ink transition group-hover:text-forest">
                  {profile.title}
                </h4>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">{profile.excerpt}</p>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
