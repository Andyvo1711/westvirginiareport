import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import SectionLabel from "@/components/SectionLabel";
import { getArticlesByLocation, getArticlesByRegion } from "@/lib/articles";
import type { Article } from "@/types/article";

interface AcrossWestVirginiaProps {
  featured: Article;
  reports: Article[];
}

interface RegionCity {
  label: string;
  slug: string;
  isRegion?: boolean;
}

const REGION_GROUPS: { label: string; cities: RegionCity[] }[] = [
  {
    label: "North",
    cities: [
      { label: "Wheeling", slug: "wheeling" },
      { label: "Morgantown", slug: "morgantown" },
      { label: "Fairmont", slug: "fairmont" },
    ],
  },
  {
    label: "Central",
    cities: [
      { label: "Clarksburg", slug: "clarksburg" },
      { label: "Buckhannon", slug: "buckhannon" },
      { label: "Elkins", slug: "elkins" },
    ],
  },
  {
    label: "Kanawha",
    cities: [
      { label: "Charleston", slug: "charleston" },
      { label: "South Charleston", slug: "south-charleston" },
    ],
  },
  {
    label: "West",
    cities: [
      { label: "Huntington", slug: "huntington" },
      { label: "Parkersburg", slug: "parkersburg" },
    ],
  },
  {
    label: "South",
    cities: [
      { label: "Beckley", slug: "beckley" },
      { label: "Bluefield", slug: "bluefield" },
      { label: "Princeton", slug: "princeton" },
    ],
  },
  {
    label: "East",
    cities: [
      { label: "Martinsburg", slug: "martinsburg" },
      { label: "Harpers Ferry", slug: "harpers-ferry" },
      { label: "Eastern Panhandle", slug: "eastern-panhandle", isRegion: true },
    ],
  },
];

function countFor(city: RegionCity): number {
  return city.isRegion ? getArticlesByRegion(city.slug).length : getArticlesByLocation(city.slug).length;
}

export default function AcrossWestVirginia({ featured, reports }: AcrossWestVirginiaProps) {
  return (
    <section aria-labelledby="across-wv-heading" className="bg-paper">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="border-b border-line-light pb-6">
          <h2 id="across-wv-heading" className="font-serif text-3xl text-ink sm:text-4xl">
            Across West Virginia
          </h2>
          <p className="mt-2 max-w-xl font-sans text-sm text-ink-soft">
            Reporting from every region of the Mountain State.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone/40">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <SectionLabel category={featured.category} location={featured.location} className="mt-4" />
            <h3 className="mt-2 font-serif text-2xl leading-snug text-ink transition group-hover:text-forest sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
          </Link>

          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-1">
            {REGION_GROUPS.map((group) => (
              <div key={group.label} className="border-t border-line-light pt-4">
                <p className="mono-label text-[11px] text-rust">{group.label}</p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {group.cities.map((city) => (
                    <li key={city.slug}>
                      <Link
                        href={`/local/${city.slug}`}
                        className="flex items-center justify-between font-sans text-sm text-ink-soft transition hover:text-forest"
                      >
                        <span>{city.label}</span>
                        <span className="mono-label text-[10px] text-muted">{countFor(city)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {reports.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-line-light pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {reports.slice(0, 6).map((article) => (
              <Link key={article.slug} href={`/article/${article.slug}`} className="group block">
                <SectionLabel category={article.category} location={article.location} />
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
