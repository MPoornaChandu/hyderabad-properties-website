import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { SectionHeader } from "@/components/SectionHeader";
import { locations } from "@/data/site";

export const metadata: Metadata = {
  title: "Popular Locations",
  description:
    "Explore Kokapet, Tellapur, Neopolis, and prime Hyderabad real estate locations for premium buying and investment decisions.",
};

export default function LocationsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Hyderabad growth corridors"
        title="Popular Locations"
        description="Clear location guidance for families, investors, renters, and premium home buyers."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {locations.map((location) => (
          <article key={location.name} className="grid overflow-hidden rounded-lg border border-[#dbe4df] bg-white shadow-sm md:grid-cols-[0.9fr_1fr]">
            <ImageWithFallback src={location.image} alt={`${location.name} properties`} className="h-64 w-full object-cover md:h-full" />
            <div className="p-6">
              <h2 className="text-2xl font-bold text-[#102a43]">{location.name}</h2>
              <p className="mt-3 leading-7 text-[#52616b]">{location.description}</p>
              <ButtonLink href="/properties" variant="outline" className="mt-6">
                Explore Properties <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
