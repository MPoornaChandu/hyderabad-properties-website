import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Real estate consulting services for buying, selling, renting, investment guidance, site visits, loans, documentation, and NRI property assistance.",
};

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="End-to-end consulting"
        title="Real Estate Services"
        description="Premium, practical property guidance for buyers, sellers, renters, investors, and NRIs."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article key={service.title} className="rounded-lg border border-[#dbe4df] bg-white p-6 shadow-sm">
              <Icon className="h-10 w-10 text-[#b8924a]" aria-hidden="true" />
              <h2 className="mt-5 text-xl font-bold text-[#102a43]">{service.title}</h2>
              <p className="mt-3 min-h-20 text-sm leading-6 text-[#52616b]">{service.description}</p>
              <ButtonLink href="/contact" variant="ghost" className="mt-4 px-0">
                Get Help <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </article>
          );
        })}
      </div>
    </section>
  );
}
