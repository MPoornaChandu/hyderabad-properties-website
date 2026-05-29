import Link from "next/link";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { brand, callHref, locations, navLinks, services, whatsappHref } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#102a43] pb-20 text-white lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <h2 className="text-xl font-extrabold">{brand.name}</h2>
          <p className="mt-3 text-sm leading-6 text-[#d9e2ec]">{brand.slogan}</p>
          <div className="mt-5 space-y-3 text-sm text-[#d9e2ec]">
            <a href={callHref} className="flex gap-2 hover:text-white">
              <Phone className="h-4 w-4 text-[#d1a85c]" aria-hidden="true" />
              {brand.phone}
            </a>
            <a href={whatsappHref} className="flex gap-2 hover:text-white">
              <Send className="h-4 w-4 text-[#d1a85c]" aria-hidden="true" />
              WhatsApp {brand.phone}
            </a>
            <a href={`mailto:${brand.email}`} className="flex gap-2 hover:text-white">
              <Mail className="h-4 w-4 text-[#d1a85c]" aria-hidden="true" />
              {brand.email}
            </a>
            <p className="flex gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#d1a85c]" aria-hidden="true" />
              {brand.address}
            </p>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Quick Links</h3>
          <div className="mt-4 grid gap-3 text-sm text-[#d9e2ec]">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
            <Link href="/blog" className="hover:text-white">Blog / Insights</Link>
            <Link href="/faq" className="hover:text-white">FAQ</Link>
            <Link href="/testimonials" className="hover:text-white">Testimonials</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Services</h3>
          <div className="mt-4 grid gap-3 text-sm text-[#d9e2ec]">
            {services.slice(0, 7).map((service) => (
              <Link key={service.title} href="/services" className="hover:text-white">
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold">Locations & Legal</h3>
          <div className="mt-4 grid gap-3 text-sm text-[#d9e2ec]">
            {locations.map((location) => (
              <Link key={location.name} href="/locations" className="hover:text-white">
                {location.name}
              </Link>
            ))}
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms & Conditions</Link>
            <Link href="/cookie-policy" className="hover:text-white">Cookie Policy</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-[#bcccdc]">
        © 2026 {brand.name}. Premium real estate consultation for Hyderabad property buyers.
      </div>
    </footer>
  );
}
