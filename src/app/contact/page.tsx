import type { Metadata } from "next";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { LeadForm } from "@/components/LeadForm";
import { SectionHeader } from "@/components/SectionHeader";
import { brand, callHref, whatsappHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Hyderabad Properties Consultant by phone, WhatsApp, email, or office visit for premium property consultation.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Contact"
        title="Book a Free Property Consultation"
        description="Share your property requirement and our consultant will help with curated options, site visits, and practical next steps."
      />
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <div className="rounded-lg border border-[#dbe4df] bg-white p-5 shadow-sm">
            <Phone className="h-7 w-7 text-[#b8924a]" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-[#102a43]">Phone</h2>
            <a href={callHref} className="mt-1 block text-[#52616b] hover:text-[#0f6b4f]">{brand.phone}</a>
          </div>
          <div className="rounded-lg border border-[#dbe4df] bg-white p-5 shadow-sm">
            <Send className="h-7 w-7 text-[#b8924a]" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-[#102a43]">WhatsApp</h2>
            <a href={whatsappHref} className="mt-1 block text-[#52616b] hover:text-[#0f6b4f]">{brand.phone}</a>
          </div>
          <div className="rounded-lg border border-[#dbe4df] bg-white p-5 shadow-sm">
            <Mail className="h-7 w-7 text-[#b8924a]" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-[#102a43]">Email</h2>
            <a href={`mailto:${brand.email}`} className="mt-1 block break-words text-[#52616b] hover:text-[#0f6b4f]">{brand.email}</a>
          </div>
          <div className="rounded-lg border border-[#dbe4df] bg-white p-5 shadow-sm">
            <MapPin className="h-7 w-7 text-[#b8924a]" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-[#102a43]">Office Address</h2>
            <p className="mt-1 text-[#52616b]">{brand.address}</p>
          </div>
        </div>
        <div>
          <LeadForm />
          <div className="mt-6 flex min-h-72 items-center justify-center rounded-lg border border-dashed border-[#c9d3cf] bg-[#f6f8f6] text-center">
            <div>
              <MapPin className="mx-auto mb-3 h-10 w-10 text-[#b8924a]" aria-hidden="true" />
              <p className="font-bold text-[#102a43]">Google Maps placeholder</p>
              <p className="mt-1 text-sm text-[#52616b]">{brand.address}</p>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={callHref} icon={Phone}>Business Enquiry CTA</ButtonLink>
            <ButtonLink href={whatsappHref} icon={Send} variant="secondary">WhatsApp Now</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
