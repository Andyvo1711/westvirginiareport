export const CATEGORIES = [
  "west-virginia",
  "politics",
  "business",
  "technology",
  "communities",
  "environment",
  "travel",
  "beauty-wellness",
  "sports",
  "culture",
  "opinion",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const LOCATIONS = [
  "charleston",
  "morgantown",
  "huntington",
  "wheeling",
  "parkersburg",
  "beckley",
  "martinsburg",
  "fairmont",
  "clarksburg",
  "south-charleston",
  "bluefield",
  "princeton",
  "elkins",
  "buckhannon",
  "harpers-ferry",
] as const;

export type Location = (typeof LOCATIONS)[number];

export const REGIONS = [
  "northern-west-virginia",
  "central-west-virginia",
  "southern-west-virginia",
  "eastern-panhandle",
  "ohio-valley",
  "kanawha-valley",
  "new-river-region",
  "rural-west-virginia",
] as const;

export type Region = (typeof REGIONS)[number];

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole?: string;
  category: Category;
  location?: string;
  region?: string;
  image?: string;
  featured?: boolean;
  breaking?: boolean;
  tags?: string[];
}

export interface Article extends ArticleFrontmatter {
  content: string;
  readingTime: number;
  hasValidDate: boolean;
}

export interface ArticleSummary extends ArticleFrontmatter {
  readingTime: number;
  hasValidDate: boolean;
}
