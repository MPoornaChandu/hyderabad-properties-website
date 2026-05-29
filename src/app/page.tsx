import { ArrowRight, CalendarCheck, CheckCircle2, Phone, Search, Send } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { LeadForm } from "@/components/LeadForm";
import { PropertyExplorer } from "@/components/PropertyExplorer";
import { SectionHeader } from "@/components/SectionHeader";
import {
  brand,
  callHref,
  heroImage,
  locations,
  properties,
  services,
  steps,
  testimonials,
  whatsappHref,
  whyChooseUs,
} from "@/data/site";

export default function Home() {
  const featured = properties[0];

  return (
    <>
      <section className="relative min-h-[calc(100vh-72px)] overflow-hidden bg-[#102a43]">
        <Image
          src={heroImage}
          alt="Luxury residential villa and apartment setting"
          className="absolute inset-0 h-full w-full object-cover"
          fill
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-[#102a43]/70" />
        <div className="relative mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-4xl pb-10 text-white">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[#d1a85c]">
              {brand.slogan}
            </p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Find Premium Properties in Hyderabad&apos;s Most Promising Locations
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#f0f4f8]">
              Explore verified apartments, villas, plots, and investment properties in Kokapet,
              Tellapur, Neopolis, and prime Hyderabad locations with trusted real estate guidance.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/properties" icon={Search}>Explore Properties</ButtonLink>
              <ButtonLink href="/contact" icon={CalendarCheck} variant="secondary">Book Site Visit</ButtonLink>
              <ButtonLink href={callHref} icon={Phone} variant="outline" className="border-white/50 bg-white/10 text-white hover:bg-white hover:text-[#102a43]">Contact Agent</ButtonLink>
              <ButtonLink href="/contact" variant="outline" className="border-white/50 bg-white/10 text-white hover:bg-white hover:text-[#102a43]">Get Free Consultation</ButtonLink>
              <ButtonLink href={whatsappHref} icon={Send} variant="secondary">WhatsApp Now</ButtonLink>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#fbfaf6] to-transparent" />
      </section>

      <section className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <PropertyExplorer limit={3} />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured property"
          title="Rajapushpa Sierra Tellapur"
          description="A premium new-launch high-rise option for buyers comparing 2 and 3 BHK apartments in a fast-growing Hyderabad location."
        />
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ImageWithFallback
            src={featured.image}
            alt={featured.name}
            className="h-full min-h-80 rounded-lg object-cover"
          />
          <div className="rounded-lg border border-[#dbe4df] bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#b8924a]">
              {featured.status}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#102a43]">{featured.name}</h2>
            <p className="mt-3 text-[#52616b]">{featured.description}</p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["Location", featured.location],
                ["Example listing", "2 BHK Apartment / Flat for Sale"],
                ["Size", featured.size],
                ["Floor", featured.floor],
                ["Type", featured.propertyType],
                ["Price", featured.price],
              ].map(([label, value]) => (
                <div key={label} className="rounded-md bg-[#f6f8f6] p-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-[#7b8794]">{label}</dt>
                  <dd className="mt-1 font-semibold text-[#102a43]">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`/properties/${featured.slug}`}>View Details</ButtonLink>
              <ButtonLink href={callHref} icon={Phone} variant="outline">Call Now</ButtonLink>
              <ButtonLink href={whatsappHref} icon={Send} variant="secondary">WhatsApp</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Prime Hyderabad locations"
            title="Popular Locations"
            description="Focused guidance for Hyderabad's premium residential and investment corridors."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {locations.map((location) => (
              <article key={location.name} className="overflow-hidden rounded-lg border border-[#dbe4df] bg-white shadow-sm">
                <ImageWithFallback src={location.image} alt={`${location.name} real estate`} className="h-52 w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-bold text-[#102a43]">{location.name}</h3>
                  <p className="mt-2 min-h-16 text-sm leading-6 text-[#52616b]">{location.description}</p>
                  <ButtonLink href="/locations" variant="outline" className="mt-4 w-full">
                    Explore Properties
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Consulting services"
          title="Premium Property Support"
          description="From buying and renting to site visits and investment comparisons, every service is built around clear decisions."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="rounded-lg border border-[#dbe4df] bg-white p-5 shadow-sm">
                <Icon className="h-9 w-9 text-[#b8924a]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-[#102a43]">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#52616b]">{service.description}</p>
                <ButtonLink href="/services" variant="ghost" className="mt-4 px-0">
                  Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#102a43] py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#d1a85c]">
              Why choose us
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              Why Buyers Trust Hyderabad Properties Consultant
            </h2>
            <p className="mt-4 leading-7 text-[#d9e2ec]">
              We combine local market knowledge with transparent, buyer-first consultation for premium Hyderabad property decisions.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 p-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#d1a85c]" aria-hidden="true" />
                <span className="text-sm font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader title="How It Works" description="A simple path from requirement sharing to confident property decisions." />
        <div className="grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step} className="rounded-lg border border-[#dbe4df] bg-white p-5 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f6b4f] text-sm font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#102a43]">{step}</h3>
            </article>
          ))}
        </div>
        <ButtonLink href="/contact" className="mt-8">Start Your Property Search</ButtonLink>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Client voices" title="Testimonials" />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.name} className="rounded-lg border border-[#dbe4df] bg-[#fbfaf6] p-6">
                <p className="text-base leading-7 text-[#30475e]">&ldquo;{testimonial.quote}&rdquo;</p>
                <footer className="mt-5">
                  <p className="font-bold text-[#102a43]">{testimonial.name}</p>
                  <p className="text-sm text-[#52616b]">{testimonial.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f2efe7] py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
          <div>
            <h2 className="text-3xl font-bold text-[#102a43] md:text-4xl">
              Looking for the Right Property in Hyderabad?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#52616b]">
              Share your budget and preferred location. Our consultant will help you find the best
              options in Kokapet, Tellapur, Neopolis, and other prime Hyderabad areas.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={callHref} icon={Phone}>Call Now</ButtonLink>
              <ButtonLink href={whatsappHref} icon={Send} variant="secondary">WhatsApp</ButtonLink>
              <ButtonLink href="/contact" variant="outline">Request Callback</ButtonLink>
            </div>
          </div>
          <LeadForm compact />
        </div>
      </section>
    </>
  );
}
