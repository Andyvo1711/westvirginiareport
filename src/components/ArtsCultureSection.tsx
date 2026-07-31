import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import type { Article } from "@/types/article";

interface ArtsCultureSectionProps {
  featured: Article;
  supporting: Article[];
}

const EVENTS = [
  { date: "Aug 15", event: "Capitol Street Art Walk", place: "Charleston" },
  { date: "Aug 23", event: "Morgantown Songwriters Series", place: "Morgantown" },
  { date: "Sep 06", event: "Mountain Stage Homecoming", place: "Huntington" },
  { date: "Sep 20", event: "Wheeling Heritage Festival", place: "Wheeling" },
];

export default function ArtsCultureSection({ featured, supporting }: ArtsCultureSectionProps) {
  return (
    <section aria-labelledby="culture-heading" className="bg-charcoal">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-center justify-between gap-4 border-b border-paper/15 pb-4">
          <div>
            <h2 id="culture-heading" className="font-serif text-3xl text-paper sm:text-4xl">
              Arts &amp; Culture
            </h2>
            <p className="mt-2 max-w-xl font-sans text-sm text-paper/70">
              Music, dining, festivals, and the creative life of West Virginia.
            </p>
          </div>
          <Link href="/category/culture" className="mono-label shrink-0 text-[11px] text-rust transition hover:text-stone">
            Full Section &rarr;
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[0.6fr_1fr_0.8fr]">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-paper/10">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="(min-width: 1024px) 30vw, 100vw" orientation="portrait" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <p className="mono-label mt-4 text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
            <h3 className="mt-2 font-serif text-2xl leading-snug text-paper transition group-hover:text-stone">
              {featured.title}
            </h3>
          </Link>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {supporting.slice(0, 2).map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper/10">
                  <SafeImage src={article.image} alt={article.title} fill sizes="(min-width: 640px) 25vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <p className="mono-label mt-3 text-[10px] text-rust">{article.location ?? "Statewide"}</p>
                <h4 className="mt-1.5 font-serif text-lg leading-snug text-paper transition group-hover:text-stone">
                  {article.title}
                </h4>
              </Link>
            ))}
          </div>

          <div className="border border-paper/15 p-6">
            <p className="mono-label text-[11px] text-rust">Upcoming</p>
            <ul className="mt-4 flex flex-col gap-4">
              {EVENTS.map((item) => (
                <li key={item.event} className="flex items-start gap-3">
                  <span className="mono-label w-14 shrink-0 text-[10px] text-stone">{item.date}</span>
                  <span className="font-sans text-sm text-paper/85">
                    {item.event}
                    <span className="block text-xs text-paper/55">{item.place}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
