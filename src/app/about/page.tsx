import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";
import { futureAdminNotes } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Hyderabad Properties Consultant, a premium real estate consulting brand focused on trusted Hyderabad property guidance.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="About us"
            title="Buyer-first Real Estate Guidance in Hyderabad"
            description="Hyderabad Properties Consultant helps home buyers, renters, families, investors, and NRIs make clearer property decisions in premium Hyderabad locations."
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
            <div className="space-y-5 text-lg leading-8 text-[#52616b]">
              <p>
                We focus on Hyderabad real estate expertise, premium location guidance, transparent consultation, and support from property search to site visit.
              </p>
              <p>
                Our approach is simple: understand the requirement, shortlist relevant options, compare projects clearly, and help buyers move forward with confidence.
              </p>
            </div>
            <div className="rounded-lg border border-[#dbe4df] bg-[#fbfaf6] p-6">
              <h2 className="text-xl font-bold text-[#102a43]">What We Stand For</h2>
              <div className="mt-5 grid gap-3">
                {["Hyderabad real estate expertise", "Premium location guidance", "Trustworthy consultation", "Buyer-first approach", "End-to-end support"].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-semibold text-[#30475e]">
                    <CheckCircle2 className="h-5 w-5 text-[#0f6b4f]" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
              <ButtonLink href="/contact" className="mt-6">Book Free Consultation</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          title="Ready for Future Admin Features"
          description="Backend and admin tools are intentionally not built now, but the frontend structure is prepared for future feature expansion."
        />
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {futureAdminNotes.map((note) => (
            <div key={note} className="rounded-lg border border-[#dbe4df] bg-white p-4 text-sm font-semibold text-[#30475e]">
              {note}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
