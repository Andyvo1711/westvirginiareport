import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import type { Article } from "@/types/article";

interface TravelSectionProps {
  featured: Article;
  supporting: Article[];
}

const TRAVEL_NOTES = [
  "Mountain roads climb quickly — check elevation and weather before a fall or winter drive.",
  "Small-town main streets often close early; plan dinner stops before 8 p.m.",
  "Cell coverage thins out in the highlands. Download maps before you leave town.",
  "State park visitor centers are a reliable source for current trail and road conditions.",
];

export default function TravelSection({ featured, supporting }: TravelSectionProps) {
  return (
    <section aria-labelledby="travel-heading" className="bg-paper">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex items-center justify-between gap-4 border-b border-line-light pb-4">
          <div>
            <h2 id="travel-heading" className="font-serif text-3xl text-ink sm:text-4xl">
              Travel
            </h2>
            <p className="mt-2 font-serif text-lg italic text-ink-soft">Beyond the Bridge</p>
          </div>
          <Link href="/category/travel" className="mono-label shrink-0 text-[11px] text-rust transition hover:text-forest-dark">
            Full Section &rarr;
          </Link>
        </div>

        <Link href={`/article/${featured.slug}`} className="group mt-8 block">
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-stone/40">
            <SafeImage src={featured.image} alt={featured.title} fill sizes="100vw" className="object-cover transition duration-700 group-hover:scale-105" />
          </div>
          <p className="mono-label mt-5 text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
          <h3 className="mt-2 max-w-3xl font-serif text-2xl leading-tight text-ink transition group-hover:text-forest sm:text-4xl">
            {featured.title}
          </h3>
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
          {supporting.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {supporting.slice(0, 3).map((article) => (
                <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone/40">
                    <SafeImage src={article.image} alt={article.title} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <p className="mono-label mt-3 text-[10px] text-rust">{article.location ?? "Statewide"}</p>
                  <h4 className="mt-1.5 font-serif text-lg leading-snug text-ink transition group-hover:text-forest">
                    {article.title}
                  </h4>
                </Link>
              ))}
            </div>
          ) : null}

          <div className="border border-line-light bg-white p-6">
            <p className="mono-label text-[11px] text-rust">Travel Notes</p>
            <ul className="mt-4 flex flex-col gap-3">
              {TRAVEL_NOTES.map((note) => (
                <li key={note} className="font-sans text-sm leading-relaxed text-ink-soft">
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
