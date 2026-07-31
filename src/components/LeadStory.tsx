import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import SectionLabel from "@/components/SectionLabel";
import { formatDateShort } from "@/lib/dates";
import type { Article } from "@/types/article";

interface LeadStoryProps {
  lead: Article;
  supporting: Article[];
}

export default function LeadStory({ lead, supporting }: LeadStoryProps) {
  return (
    <section aria-labelledby="lead-story-heading" className="bg-white">
      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Link href={`/article/${lead.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-[58fr_42fr] lg:gap-12">
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-stone/40 lg:aspect-[16/10]">
            <SafeImage
              src={lead.image}
              alt={lead.title}
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-[1.02]"
            />
          </div>
          <div className="flex flex-col justify-center">
            <SectionLabel category={lead.category} location={lead.location} />
            <h1 id="lead-story-heading" className="mt-3 font-serif text-3xl leading-[1.08] text-ink sm:text-4xl lg:text-5xl">
              {lead.title}
            </h1>
            <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink-soft">{lead.excerpt}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-sm text-muted">
              <span>{lead.author}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{formatDateShort(lead.date)}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{lead.readingTime} min read</span>
            </div>
            <span className="mono-label mt-6 inline-flex items-center gap-2 text-[11px] text-rust">
              Read Full Report
              <span aria-hidden="true" className="transition group-hover:translate-x-1">
                &rarr;
              </span>
            </span>
          </div>
        </Link>

        {supporting.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-line-light pt-10 sm:grid-cols-3">
            {supporting.map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-stone/40">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <SectionLabel category={article.category} location={article.location} className="mt-3" />
                <h3 className="mt-1.5 font-serif text-lg leading-snug text-ink transition group-hover:text-forest">
                  {article.title}
                </h3>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
