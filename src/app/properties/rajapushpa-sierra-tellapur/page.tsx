import type { Metadata } from "next";
import { CalendarCheck, MapPin, Phone, Send } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { LeadForm } from "@/components/LeadForm";
import { PropertyCard } from "@/components/PropertyCard";
import { SectionHeader } from "@/components/SectionHeader";
import { callHref, nearbyPlaces, properties, whatsappHref } from "@/data/site";

const property = properties[0];

export const metadata: Metadata = {
  title: "Rajapushpa Sierra Tellapur",
  description:
    "Rajapushpa Sierra Tellapur premium 2 and 3 BHK apartment details, amenities, enquiry form, and site visit booking.",
};

export default function RajapushpaSierraPage() {
  const similar = properties.filter((item) => item.id !== property.id).slice(0, 3);

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
            <div>
              <div className="grid gap-3 md:grid-cols-[1.3fr_0.7fr]">
                <ImageWithFallback src={property.gallery[0]} alt={property.name} className="h-96 w-full rounded-lg object-cover" />
                <div className="grid gap-3">
                  {property.gallery.slice(1, 4).map((image, index) => (
                    <ImageWithFallback key={image} src={image} alt={`${property.name} gallery image ${index + 2}`} className="h-[122px] w-full rounded-lg object-cover" />
                  ))}
                </div>
              </div>
              <div className="mt-8">
                <p className="inline-flex rounded-full bg-[#eef8f2] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#0f6b4f]">
                  {property.status}
                </p>
                <h1 className="mt-4 text-3xl font-extrabold text-[#102a43] md:text-5xl">
                  {property.name}
                </h1>
                <p className="mt-3 flex items-center gap-2 text-[#52616b]">
                  <MapPin className="h-4 w-4 text-[#b8924a]" aria-hidden="true" />
                  {property.location}
                </p>
                <p className="mt-5 max-w-3xl text-lg leading-8 text-[#52616b]">{property.description}</p>
              </div>
            </div>
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-lg border border-[#dbe4df] bg-[#fbfaf6] p-5 shadow-sm">
                <h2 className="text-xl font-bold text-[#102a43]">Schedule a Site Visit</h2>
                <p className="mt-2 text-sm leading-6 text-[#52616b]">
                  Share your details and our consultant will coordinate the next available visit slot.
                </p>
                <div className="mt-5 grid gap-3">
                  <ButtonLink href={whatsappHref} icon={Send} variant="secondary">WhatsApp</ButtonLink>
                  <ButtonLink href={callHref} icon={Phone} variant="outline">Call Now</ButtonLink>
                  <ButtonLink href="/contact" icon={CalendarCheck}>Schedule Site Visit</ButtonLink>
                </div>
              </div>
              <div className="mt-5">
                <LeadForm compact />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Size", property.size],
            ["Configuration", property.bhk],
            ["Floor", property.floor],
            ["Property Type", property.propertyType],
            ["Status", property.status],
            ["Price", property.price],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-[#dbe4df] bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7b8794]">{label}</p>
              <p className="mt-2 text-lg font-bold text-[#102a43]">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Project Overview"
            description="Rajapushpa Sierra is presented in this prototype as a premium Tellapur high-rise option for families and investors evaluating modern apartment communities."
          />
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-bold text-[#102a43]">Project Highlights</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {property.highlights.map((highlight) => (
                  <div key={highlight} className="rounded-md border border-[#dbe4df] bg-[#fbfaf6] p-4 text-sm font-semibold text-[#30475e]">
                    {highlight}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#102a43]">Nearby Places</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {nearbyPlaces.map((place) => (
                  <div key={place} className="rounded-md border border-[#dbe4df] bg-[#fbfaf6] p-4 text-sm font-semibold text-[#30475e]">
                    {place}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex min-h-64 items-center justify-center rounded-lg border border-dashed border-[#c9d3cf] bg-[#f6f8f6] text-center">
                <div>
                  <MapPin className="mx-auto mb-3 h-9 w-9 text-[#b8924a]" aria-hidden="true" />
                  <p className="font-bold text-[#102a43]">Google Maps placeholder</p>
                  <p className="mt-1 text-sm text-[#52616b]">Tellapur, Hyderabad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader title="Similar Properties" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {similar.map((item) => (
            <PropertyCard key={item.id} property={item} />
          ))}
        </div>
      </section>
    </>
  );
}
