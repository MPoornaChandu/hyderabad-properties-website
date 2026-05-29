import { Building2, MapPin, Phone, Ruler, Send, Sofa } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { callHref, type Property, whatsappHref } from "@/data/site";

export function PropertyCard({ property, featured = false }: { property: Property; featured?: boolean }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-[#dbe4df] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <ImageWithFallback
          src={property.image}
          alt={`${property.name} in ${property.location}`}
          className={`w-full object-cover ${featured ? "h-72" : "h-56"}`}
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0f6b4f] shadow-sm">
          {property.status}
        </div>
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold leading-snug text-[#102a43]">{property.shortName}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-[#52616b]">
              <MapPin className="h-4 w-4 text-[#b8924a]" aria-hidden="true" />
              {property.location}
            </p>
          </div>
          <p className="shrink-0 text-right text-sm font-bold text-[#0f6b4f]">{property.price}</p>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm text-[#52616b] sm:grid-cols-4">
          <div className="rounded-md bg-[#f6f8f6] p-3">
            <dt className="sr-only">Size</dt>
            <dd className="flex items-center gap-2">
              <Ruler className="h-4 w-4 text-[#b8924a]" aria-hidden="true" />
              {property.size}
            </dd>
          </div>
          <div className="rounded-md bg-[#f6f8f6] p-3">
            <dt className="sr-only">BHK</dt>
            <dd className="flex items-center gap-2">
              <Sofa className="h-4 w-4 text-[#b8924a]" aria-hidden="true" />
              {property.bhk}
            </dd>
          </div>
          <div className="rounded-md bg-[#f6f8f6] p-3 sm:col-span-2">
            <dt className="sr-only">Property type</dt>
            <dd className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#b8924a]" aria-hidden="true" />
              {property.propertyType}
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-[#52616b]">{property.floor}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <ButtonLink href={`/properties/${property.slug}`} variant="primary" className="px-4">
            View Details
          </ButtonLink>
          <ButtonLink href={whatsappHref} icon={Send} variant="secondary" className="px-4">
            WhatsApp
          </ButtonLink>
          <ButtonLink href={callHref} icon={Phone} variant="outline" className="px-4">
            Call Now
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
