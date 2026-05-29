import { Home, Search, Send } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { whatsappHref } from "@/data/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl items-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="w-full rounded-lg border border-[#dbe4df] bg-white p-8 shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#b8924a]">404</p>
        <h1 className="mt-4 text-4xl font-extrabold text-[#102a43]">This page seems to have moved.</h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#52616b]">
          The property or page you&apos;re looking for may no longer be available. Explore our
          latest listings or contact our consultant for help.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" icon={Home}>Go to Home</ButtonLink>
          <ButtonLink href="/properties" icon={Search} variant="outline">Explore Properties</ButtonLink>
          <ButtonLink href={whatsappHref} icon={Send} variant="secondary">WhatsApp Us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
