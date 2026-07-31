import { REGIONS, type Region } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface RegionMeta {
  slug: Region;
  label: string;
  description: string;
}

const REGION_META: Record<Region, RegionMeta> = {
  "northern-west-virginia": {
    slug: "northern-west-virginia",
    label: "Northern West Virginia",
    description: "Reporting from Morgantown, Fairmont, and the state's northern communities.",
  },
  "central-west-virginia": {
    slug: "central-west-virginia",
    label: "Central West Virginia",
    description: "Reporting from Clarksburg, Buckhannon, Elkins, and the central highlands.",
  },
  "southern-west-virginia": {
    slug: "southern-west-virginia",
    label: "Southern West Virginia",
    description: "Reporting from Beckley, Bluefield, Princeton, and the southern coalfields.",
  },
  "eastern-panhandle": {
    slug: "eastern-panhandle",
    label: "Eastern Panhandle",
    description: "Reporting from Martinsburg, Harpers Ferry, and the Eastern Panhandle.",
  },
  "ohio-valley": {
    slug: "ohio-valley",
    label: "Ohio Valley",
    description: "Reporting from Wheeling, Parkersburg, Huntington, and the Ohio River corridor.",
  },
  "kanawha-valley": {
    slug: "kanawha-valley",
    label: "Kanawha Valley",
    description: "Reporting from Charleston, South Charleston, and the Kanawha Valley.",
  },
  "new-river-region": {
    slug: "new-river-region",
    label: "New River Region",
    description: "Reporting from Beckley and the communities surrounding the New River Gorge.",
  },
  "rural-west-virginia": {
    slug: "rural-west-virginia",
    label: "Rural West Virginia",
    description: "Reporting from West Virginia's rural counties and small-town communities.",
  },
};

export function getAllRegions(): RegionMeta[] {
  return REGIONS.map((slug) => REGION_META[slug]);
}

export function isRegion(value: unknown): value is Region {
  return typeof value === "string" && (REGIONS as readonly string[]).includes(value);
}

export function normalizeRegionSlug(value: unknown): Region | null {
  const normalized = normalizeSlug(value);
  return isRegion(normalized) ? normalized : null;
}

export function getRegionMeta(slug: unknown): RegionMeta | null {
  const region = normalizeRegionSlug(slug);
  return region ? REGION_META[region] : null;
}
