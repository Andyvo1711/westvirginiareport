# West Virginia Report

**Clear Reporting Across the Mountain State.**

A statewide local-news website for West Virginia, built with Next.js (App Router), TypeScript, and Tailwind CSS. Content is authored as Markdown files — there is no database, no CMS, and no authentication.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

To create a production build:

```bash
npm run build
npm run start
```

## Configuring the Site URL

Set `NEXT_PUBLIC_SITE_URL` in a `.env.local` file (or in your hosting provider's environment variables) to your production domain. It's used for canonical URLs, Open Graph tags, structured data, and the sitemap.

```bash
NEXT_PUBLIC_SITE_URL=https://www.example.com
```

If unset, it safely falls back to `http://localhost:3000` — the site will never crash due to a missing value.

## Publishing a New Article

The site supports an **unlimited** number of Markdown articles. Adding a normal article never requires touching application source code.

1. Create a new `.md` file inside `content/articles/`. The filename (minus `.md`) becomes the article's fallback slug.
2. Add YAML frontmatter at the top of the file:

   ```yaml
   ---
   title: "Your Headline Here"
   slug: "your-headline-here"
   excerpt: "A one- or two-sentence summary of the story."
   date: "2026-08-01"
   author: "Reporter Name"
   authorRole: "Beat, e.g. Statewide Reporter"
   category: "west-virginia"
   location: "Charleston"
   region: "Kanawha Valley"
   image: "https://images.unsplash.com/photo-XXXXXXXXXXXXX?w=1600&q=80"
   featured: false
   breaking: false
   tags:
     - Example Tag
   ---
   ```

   - `category` must be one of: `west-virginia`, `politics`, `business`, `technology`, `communities`, `environment`, `travel`, `beauty-wellness`, `sports`, `culture`, `opinion`.
   - `location` and `region` are optional free-text fields used for local/regional archives and breadcrumbs.
   - `image` must be an `https://images.unsplash.com/...` URL (see **Images** below) or omitted entirely — a placeholder is used automatically.
   - `date` must be an ISO `YYYY-MM-DD` string. Invalid or missing dates never crash the build; the article is simply sorted after all validly dated articles and displays "Date unavailable."
3. Write the article body in Markdown below the frontmatter — paragraphs, `##`/`###` headings, lists, blockquotes, links, bold/italic, and images are all supported.
4. Commit the file and push to GitHub. Vercel (or your host) will redeploy automatically, and the article will immediately appear in its category archive, its local/regional archive (if `location`/`region` is set), search, tag pages (if `tags` is set), the sitemap, and related-article suggestions — no code changes required.

The homepage only ever displays a curated selection of recent/featured stories. It is not a publishing limit — every valid article remains reachable through `/archive`, category pages, local/regional pages, tag pages, and search, all of which are paginated (12 articles per page by default, configurable in `src/lib/pagination.ts`).

## Project Structure

```
app/                Routes (App Router)
components/          UI components
content/articles/    Markdown article source files
lib/                 Data-fetching and formatting utilities
types/               Shared TypeScript types
public/images/       Local fallback/placeholder images
```

## Images

Remote article images must be served from `images.unsplash.com` (configured in `next.config.ts`). Any other host, or a missing/malformed image value, automatically falls back to a bundled local placeholder — this is handled by `SafeImage` and `lib/images.ts` and never breaks rendering, metadata generation, or the production build.

## Deploying to Vercel

1. Push this repository to GitHub (see below).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Set the `NEXT_PUBLIC_SITE_URL` environment variable to your production URL in the Vercel project settings.
4. Deploy. No other configuration is required — there is no database or external service to provision.

## Git

```bash
git init
git add .
git commit -m "Initial West Virginia Report website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Notes on Scale

- Article parsing is cached per server invocation (`lib/articles.ts`) to avoid re-reading the content directory repeatedly during a single request.
- Category, local, regional, tag, search, and archive pages all paginate and are designed to remain usable with hundreds or thousands of articles.
- `generateStaticParams` for categories, local/regional pages, tags, and articles is derived dynamically from `content/articles/` and `types/article.ts` — nothing is hardcoded.
