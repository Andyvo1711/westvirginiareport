import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCategories, getCategoryMeta } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/articles";
import { paginate, DEFAULT_PAGE_SIZE } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import { formatDateShort } from "@/lib/dates";
import SafeImage from "@/components/SafeImage";
import SectionLabel from "@/components/SectionLabel";
import ArticleList from "@/components/ArticleList";
import Pagination from "@/components/Pagination";
import type { Category, Article } from "@/types/article";

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ category: category.slug }));
}

interface PageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) {
    return buildMetadata({ title: "Section Not Found", description: "This section could not be found.", path: `/category/${category}` });
  }
  return buildMetadata({ title: meta.label, description: meta.description, path: `/category/${meta.slug}` });
}

function CategoryHero({ category, featured }: { category: Category; featured: Article }) {
  if (category === "west-virginia") {
    return (
      <div className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone/40">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="50vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="mono-label text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink-soft">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "politics") {
    return (
      <div className="border-b border-line-light bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[2fr_1fr] lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group block lg:border-r lg:border-line-light lg:pr-10">
            <p className="mono-label text-[11px] text-rust">Lead Report</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-ink transition group-hover:text-forest sm:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-ink-soft">{featured.excerpt}</p>
            <p className="mono-label mt-4 text-[10px] text-muted">
              {featured.author} &middot; {formatDateShort(featured.date)}
            </p>
          </Link>
          <div className="border border-line-light bg-paper p-6">
            <p className="mono-label text-[11px] text-rust">Policy Brief</p>
            <p className="mt-4 font-sans text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
          </div>
        </div>
      </div>
    );
  }

  if (category === "business") {
    return (
      <div className="border-b border-line-light bg-paper py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <p className="mono-label flex flex-wrap gap-x-6 gap-y-2 border-b border-line-light pb-4 text-[10px] text-muted">
            <span>Legacy Industries</span>
            <span>Emerging Economy</span>
            <span>Small Business</span>
            <span>Workforce</span>
            <span>Housing</span>
          </p>
          <Link href={`/article/${featured.slug}`} className="group mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone/40">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="50vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center">
              <SectionLabel category={featured.category} location={featured.location} />
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink-soft">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "technology") {
    return (
      <div className="border-b border-line-light bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group col-span-1 block sm:col-span-2 lg:col-span-2">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone/40">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="66vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <p className="mono-label mt-4 text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-ink transition group-hover:text-forest sm:text-4xl">
              {featured.title}
            </h2>
          </Link>
          <div className="flex flex-col justify-center border border-line-light bg-paper p-6">
            <p className="mono-label text-[11px] text-rust">Field Notes</p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
          </div>
        </div>
      </div>
    );
  }

  if (category === "communities") {
    return (
      <div className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="flex flex-col justify-center order-2 lg:order-1">
              <p className="mono-label text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink-soft">{featured.excerpt}</p>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone/40 order-1 lg:order-2">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="50vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "environment") {
    return (
      <div className="bg-river-dark py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group block">
            <div className="relative aspect-[21/9] w-full overflow-hidden bg-paper/10">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <p className="mono-label mt-6 text-[11px] text-rust">{featured.location ?? "New River Region"}</p>
            <h2 className="mt-2 max-w-2xl font-serif text-3xl leading-tight text-paper sm:text-4xl">{featured.title}</h2>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "travel") {
    return (
      <Link href={`/article/${featured.slug}`} className="group relative block aspect-[21/9] w-full overflow-hidden bg-ink">
        <SafeImage src={featured.image} alt={featured.title} fill sizes="100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <p className="mono-label text-[11px] text-stone">Beyond the Bridge</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-paper sm:text-5xl">{featured.title}</h2>
        </div>
      </Link>
    );
  }

  if (category === "beauty-wellness") {
    return (
      <div className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.55fr)_1fr]">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone/40">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="40vw" orientation="portrait" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="mono-label text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink-soft">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "sports") {
    return (
      <div className="bg-paper py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-ink/10">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="50vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center border-t-2 border-rust pt-4 lg:border-t-0 lg:pt-0">
              <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink-soft">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "culture") {
    return (
      <div className="bg-charcoal py-12 lg:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <Link href={`/article/${featured.slug}`} className="group grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.6fr)_1fr]">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-paper/10">
              <SafeImage src={featured.image} alt={featured.title} fill sizes="40vw" orientation="portrait" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="mono-label text-[11px] text-rust">{featured.location ?? "Statewide"}</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-paper sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-paper/70">{featured.excerpt}</p>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  if (category === "opinion") {
    return (
      <div className="bg-paper py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mono-label text-[11px] text-rust">Second Reading &middot; Featured</p>
          <h2 className="mt-4">
            <Link href={`/article/${featured.slug}`} className="font-serif text-3xl italic leading-tight text-ink transition hover:text-forest sm:text-5xl">
              {featured.title}
            </Link>
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-ink-soft">{featured.excerpt}</p>
          <p className="mono-label mt-4 text-[10px] text-muted">
            {featured.author} &middot; {formatDateShort(featured.date)}
          </p>
        </div>
      </div>
    );
  }

  return null;
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { category: categorySlug } = await params;
  const { page } = await searchParams;
  const meta = getCategoryMeta(categorySlug);
  if (!meta) notFound();

  const articles = getArticlesByCategory(meta.slug);
  const [featured, ...rest] = articles;
  const result = paginate(rest, page, DEFAULT_PAGE_SIZE);

  const headingBg = ["environment"].includes(meta.slug)
    ? "bg-river-dark"
    : ["culture"].includes(meta.slug)
      ? "bg-charcoal"
      : "bg-forest-dark";

  return (
    <div>
      <div className={`border-b border-line-light ${headingBg}`}>
        <div className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-6 lg:px-8">
          {meta.secondaryLabel ? <p className="mono-label text-[11px] text-rust">{meta.secondaryLabel}</p> : null}
          <p className="mono-label text-[11px] text-stone">
            {meta.label}
            {meta.technicalLabel !== meta.label ? ` · ${meta.technicalLabel}` : ""}
          </p>
          <h1 className="mt-2 font-serif text-4xl text-paper sm:text-5xl">{meta.label}</h1>
          <p className="mt-3 max-w-2xl pb-8 font-sans text-sm leading-relaxed text-paper/70">{meta.subtitle}</p>
        </div>
      </div>

      {featured ? <CategoryHero category={meta.slug} featured={featured} /> : null}

      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
        <ArticleList articles={result.items} emptyMessage="More reports from this section are on the way." />
        <Pagination result={result} basePath={`/category/${meta.slug}`} />
      </div>
    </div>
  );
}
