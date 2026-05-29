import type { Property } from "@/data/site";

export type PropertyFilters = {
  location: string;
  intent: string;
  propertyType: string;
  sort: string;
};

export const defaultFilters: PropertyFilters = {
  location: "All Locations",
  intent: "Buy / Rent",
  propertyType: "All Property Types",
  sort: "Popular",
};

export function filterProperties(properties: Property[], filters: PropertyFilters) {
  const filtered = properties.filter((property) => {
    const locationMatch =
      filters.location === "All Locations" || property.locality === filters.location;
    const intentMatch = filters.intent === "Buy / Rent" || property.intent === filters.intent;
    const typeMatch =
      filters.propertyType === "All Property Types" ||
      property.propertyType.toLowerCase().includes(filters.propertyType.toLowerCase());

    return locationMatch && intentMatch && typeMatch;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === "Price") {
      const aPrice = a.priceValue || Number.MAX_SAFE_INTEGER;
      const bPrice = b.priceValue || Number.MAX_SAFE_INTEGER;
      return aPrice - bPrice;
    }

    if (filters.sort === "Newest") {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }

    return b.popular - a.popular;
  });
}
