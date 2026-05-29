import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CardSkeleton } from "@/components/StateBlocks";
import { SectionHeader } from "@/components/SectionHeader";
import { blogPosts } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog / Insights",
  description: "Hyderabad real estate insights for Kokapet, Tellapur, Neopolis, investment planning, and first-time buyers.",
};

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Insights"
        title="Blog / Insights"
        description="Placeholder SEO-ready insight cards for future location and buyer education content."
      />
      <div className="sr-only" aria-hidden="true">
        <CardSkeleton />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.title} className="rounded-lg border border-[#dbe4df] bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#b8924a]">{post.date}</p>
            <h2 className="mt-4 text-xl font-bold text-[#102a43]">{post.title}</h2>
            <p className="mt-3 min-h-20 leading-7 text-[#52616b]">{post.excerpt}</p>
            <ButtonLink href="/contact" variant="ghost" className="mt-4 px-0">
              Discuss This Topic <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </article>
        ))}
      </div>
    </section>
  );
}
