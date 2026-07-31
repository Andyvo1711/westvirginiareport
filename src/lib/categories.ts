import { CATEGORIES, type Category } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface CategoryMeta {
  slug: Category;
  /** Editorial section name used in page headings and nav. */
  label: string;
  /** Plain technical name, used as a sub-label where the editorial name differs. */
  technicalLabel: string;
  subtitle: string;
  description: string;
  /** Small secondary kicker shown above the heading on the category page, if any. */
  secondaryLabel?: string;
}

const CATEGORY_META: Record<Category, CategoryMeta> = {
  "west-virginia": {
    slug: "west-virginia",
    label: "West Virginia",
    technicalLabel: "West Virginia",
    subtitle: "Statewide reporting from every region of the Mountain State.",
    description:
      "Statewide West Virginia reporting on the people, places, and decisions connecting Charleston, Morgantown, Huntington, and communities across the state.",
  },
  politics: {
    slug: "politics",
    label: "Politics",
    technicalLabel: "Politics",
    subtitle: "The Governor's office, the Legislature, and local government.",
    description:
      "Coverage of the Governor's office, the state Legislature, elections, local government, and public policy affecting West Virginia communities.",
  },
  business: {
    slug: "business",
    label: "Business & Economy",
    technicalLabel: "Business",
    subtitle: "The industries, employers, and local businesses shaping West Virginia.",
    description:
      "West Virginia business news covering energy, manufacturing, small business, workforce, housing, and the industries shaping the state's economy.",
  },
  technology: {
    slug: "technology",
    label: "Technology",
    technicalLabel: "Technology",
    subtitle: "Emerging industry and innovation across the Mountain State.",
    description:
      "Technology and emerging-industry reporting on data infrastructure, remote work, and innovation taking root in West Virginia.",
  },
  communities: {
    slug: "communities",
    label: "Communities",
    technicalLabel: "Communities",
    subtitle: "Local life, public institutions, and the people shaping West Virginia towns.",
    description:
      "Reporting on main streets, schools, housing, public safety, and the community institutions shaping life in West Virginia towns.",
  },
  environment: {
    slug: "environment",
    label: "New River & Environment",
    technicalLabel: "Environment",
    subtitle: "Water, land, communities, and the future of the Mountain State.",
    description:
      "Environmental reporting on the New River Gorge, water, conservation, state parks, and the land that shapes West Virginia's communities.",
  },
  travel: {
    slug: "travel",
    label: "Travel",
    technicalLabel: "Travel",
    subtitle: "Beyond the Bridge.",
    description:
      "Editorial travel coverage of scenic drives, state parks, small towns, and seasonal destinations across West Virginia.",
  },
  "beauty-wellness": {
    slug: "beauty-wellness",
    label: "Beauty & Wellness",
    technicalLabel: "Beauty & Wellness",
    subtitle: "Care, standards, and local service.",
    description:
      "Consumer-focused reporting on West Virginia's beauty and wellness businesses, including pricing transparency, cleanliness, and service quality.",
  },
  sports: {
    slug: "sports",
    label: "Sports",
    technicalLabel: "Sports",
    subtitle: "College, high school, and community athletics across the state.",
    description:
      "West Virginia sports coverage spanning college football and basketball, high school athletics, motorsports, and community competition.",
  },
  culture: {
    slug: "culture",
    label: "Arts & Culture",
    technicalLabel: "Culture",
    subtitle: "Music, dining, festivals, and the creative life of West Virginia.",
    description:
      "Arts and culture reporting on Appalachian music, theater, dining, festivals, museums, and the creators shaping West Virginia's cultural life.",
  },
  opinion: {
    slug: "opinion",
    label: "Opinion & Analysis",
    technicalLabel: "Opinion",
    subtitle: "Looking farther than the daily headline.",
    description:
      "Editorials, analysis, and guest essays on the issues and ideas defining West Virginia's future.",
    secondaryLabel: "Second Reading",
  },
};

export function getAllCategories(): CategoryMeta[] {
  return CATEGORIES.map((slug) => CATEGORY_META[slug]);
}

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && (CATEGORIES as readonly string[]).includes(value);
}

export function normalizeCategorySlug(value: unknown): Category | null {
  const normalized = normalizeSlug(value);
  return isCategory(normalized) ? normalized : null;
}

export function getCategoryMeta(slug: unknown): CategoryMeta | null {
  const category = normalizeCategorySlug(slug);
  return category ? CATEGORY_META[category] : null;
}
