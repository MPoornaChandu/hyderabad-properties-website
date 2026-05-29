import type { Metadata } from "next";
import { PropertyExplorer } from "@/components/PropertyExplorer";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Browse premium Hyderabad properties for buying, renting, and investment across Kokapet, Tellapur, Neopolis, and more.",
};

export default function PropertiesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Verified property options"
        title="Premium Properties in Hyderabad"
        description="Filter curated mock listings by location, buy/rent preference, property type, price, newest, or popularity."
      />
      <PropertyExplorer />
    </section>
  );
}
