import type { Metadata } from "next";
import { faqs } from "@/data/site";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Hyderabad real estate consulting, site visits, verified properties, and contact options.",
};

export default function FAQPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Common questions" title="FAQ" />
      <div className="space-y-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="rounded-lg border border-[#dbe4df] bg-white p-5 shadow-sm">
            <summary className="cursor-pointer text-lg font-bold text-[#102a43]">{faq.question}</summary>
            <p className="mt-3 leading-7 text-[#52616b]">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
