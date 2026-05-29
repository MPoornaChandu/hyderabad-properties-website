"use client";

import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { properties } from "@/data/site";
import { defaultFilters, filterProperties, type PropertyFilters } from "@/lib/filter";
import { EmptyProperties, ErrorState, CardSkeleton } from "@/components/StateBlocks";
import { PropertyCard } from "@/components/PropertyCard";

const locations = ["All Locations", "Kokapet", "Tellapur", "Neopolis", "Hyderabad"];
const intents = ["Buy / Rent", "Buy", "Rent"];
const propertyTypes = [
  "All Property Types",
  "Apartment",
  "Luxury Apartment",
  "Premium High-Rise Apartment",
  "Villa",
];
const sorts = ["Popular", "Price", "Newest"];

export function PropertyExplorer({ limit }: { limit?: number }) {
  const [filters, setFilters] = useState<PropertyFilters>(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!loading) return;
    const timeout = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timeout);
  }, [loading]);

  const filtered = useMemo(() => filterProperties(properties, filters), [filters]);
  const visible = limit ? filtered.slice(0, limit) : filtered;

  const updateFilter = (key: keyof PropertyFilters, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
    setHasError(false);
  };

  return (
    <div>
      <div className="rounded-lg border border-[#dbe4df] bg-white p-4 shadow-lg shadow-[#102a4310]">
        <div className="grid gap-3 md:grid-cols-5">
          <label className="text-sm font-semibold text-[#102a43]">
            Location
            <select
              value={filters.location}
              onChange={(event) => updateFilter("location", event.target.value)}
              className="mt-2 w-full rounded-md border border-[#c9d3cf] bg-white px-3 py-3 text-sm text-[#102a43] focus:border-[#0f6b4f] focus:outline-none focus:ring-2 focus:ring-[#0f6b4f]/20"
            >
              {locations.map((location) => (
                <option key={location}>{location}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-[#102a43]">
            Buy / Rent
            <select
              value={filters.intent}
              onChange={(event) => updateFilter("intent", event.target.value)}
              className="mt-2 w-full rounded-md border border-[#c9d3cf] bg-white px-3 py-3 text-sm text-[#102a43] focus:border-[#0f6b4f] focus:outline-none focus:ring-2 focus:ring-[#0f6b4f]/20"
            >
              {intents.map((intent) => (
                <option key={intent}>{intent}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-[#102a43]">
            Property Type
            <select
              value={filters.propertyType}
              onChange={(event) => updateFilter("propertyType", event.target.value)}
              className="mt-2 w-full rounded-md border border-[#c9d3cf] bg-white px-3 py-3 text-sm text-[#102a43] focus:border-[#0f6b4f] focus:outline-none focus:ring-2 focus:ring-[#0f6b4f]/20"
            >
              {propertyTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-[#102a43]">
            Sort by
            <select
              value={filters.sort}
              onChange={(event) => updateFilter("sort", event.target.value)}
              className="mt-2 w-full rounded-md border border-[#c9d3cf] bg-white px-3 py-3 text-sm text-[#102a43] focus:border-[#0f6b4f] focus:outline-none focus:ring-2 focus:ring-[#0f6b4f]/20"
            >
              {sorts.map((sort) => (
                <option key={sort}>{sort}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => setLoading(true)}
            className="mt-0 inline-flex min-h-12 items-center justify-center gap-2 self-end rounded-md bg-[#0f6b4f] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0b563f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4f] focus-visible:ring-offset-2 md:mt-7"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Search
          </button>
        </div>
      </div>

      <div className="mt-8">
        {hasError ? <ErrorState onRetry={resetFilters} /> : null}
        {!hasError && loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: limit ?? 6 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        ) : null}
        {!hasError && !loading && visible.length === 0 ? <EmptyProperties onReset={resetFilters} /> : null}
        {!hasError && !loading && visible.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((property) => (
              <PropertyCard key={property.id} property={property} featured={property.id === "rajapushpa-sierra"} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
