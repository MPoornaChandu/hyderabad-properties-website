import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { testimonials } from "@/data/site";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Placeholder client testimonials for Hyderabad Properties Consultant frontend prototype.",
};

export default function TestimonialsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Client feedback"
        title="Testimonials"
        description="Prototype testimonials showing the trust-building tone for future real client stories."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <blockquote key={testimonial.name} className="rounded-lg border border-[#dbe4df] bg-white p-6 shadow-sm">
            <p className="text-lg leading-8 text-[#30475e]">&ldquo;{testimonial.quote}&rdquo;</p>
            <footer className="mt-6">
              <p className="font-bold text-[#102a43]">{testimonial.name}</p>
              <p className="text-sm text-[#52616b]">{testimonial.role}</p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
