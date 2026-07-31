import { LOCATIONS, type Location } from "@/types/article";
import { normalizeSlug } from "@/lib/utils";

interface LocationMeta {
  slug: Location;
  label: string;
  region: string;
  description: string;
}

const LOCATION_META: Record<Location, LocationMeta> = {
  charleston: {
    slug: "charleston",
    label: "Charleston",
    region: "Kanawha Valley",
    description: "State government, city hall, and community reporting from West Virginia's capital.",
  },
  morgantown: {
    slug: "morgantown",
    label: "Morgantown",
    region: "Northern West Virginia",
    description: "University life, growth, and civic reporting from the state's northern hub.",
  },
  huntington: {
    slug: "huntington",
    label: "Huntington",
    region: "Ohio Valley",
    description: "Riverfront industry, healthcare, and community reporting from the Tri-State region.",
  },
  wheeling: {
    slug: "wheeling",
    label: "Wheeling",
    region: "Ohio Valley",
    description: "Downtown revitalization and Northern Panhandle reporting along the Ohio River.",
  },
  parkersburg: {
    slug: "parkersburg",
    label: "Parkersburg",
    region: "Ohio Valley",
    description: "Mid-Ohio Valley industry, infrastructure, and community coverage.",
  },
  beckley: {
    slug: "beckley",
    label: "Beckley",
    region: "New River Region",
    description: "Southern coalfields economy and New River Gorge gateway reporting.",
  },
  martinsburg: {
    slug: "martinsburg",
    label: "Martinsburg",
    region: "Eastern Panhandle",
    description: "Growth, commuting patterns, and community life in the Eastern Panhandle.",
  },
  fairmont: {
    slug: "fairmont",
    label: "Fairmont",
    region: "Northern West Virginia",
    description: "Technology, energy, and community reporting from Marion County.",
  },
  clarksburg: {
    slug: "clarksburg",
    label: "Clarksburg",
    region: "Central West Virginia",
    description: "Federal employment, infrastructure, and civic reporting from Harrison County.",
  },
  "south-charleston": {
    slug: "south-charleston",
    label: "South Charleston",
    region: "Kanawha Valley",
    description: "Industry, housing, and neighborhood reporting from the Kanawha Valley.",
  },
  bluefield: {
    slug: "bluefield",
    label: "Bluefield",
    region: "Southern West Virginia",
    description: "Border-city economy and community reporting from the southern coalfields.",
  },
  princeton: {
    slug: "princeton",
    label: "Princeton",
    region: "Southern West Virginia",
    description: "Mercer County business, schools, and infrastructure coverage.",
  },
  elkins: {
    slug: "elkins",
    label: "Elkins",
    region: "Central West Virginia",
    description: "Highlands community and forestry-region reporting from Randolph County.",
  },
  buckhannon: {
    slug: "buckhannon",
    label: "Buckhannon",
    region: "Central West Virginia",
    description: "Small-college town and Upshur County community coverage.",
  },
  "harpers-ferry": {
    slug: "harpers-ferry",
    label: "Harpers Ferry",
    region: "Eastern Panhandle",
    description: "Historic-district tourism, preservation, and Eastern Panhandle reporting.",
  },
};

export function getAllLocations(): LocationMeta[] {
  return LOCATIONS.map((slug) => LOCATION_META[slug]);
}

export function isLocation(value: unknown): value is Location {
  return typeof value === "string" && (LOCATIONS as readonly string[]).includes(value);
}

export function normalizeLocationSlug(value: unknown): Location | null {
  const normalized = normalizeSlug(value);
  return isLocation(normalized) ? normalized : null;
}

export function getLocationMeta(slug: unknown): LocationMeta | null {
  const location = normalizeLocationSlug(slug);
  return location ? LOCATION_META[location] : null;
}
