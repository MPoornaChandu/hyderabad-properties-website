import { brand } from "@/data/site";

type LegalPageProps = {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
};

export function LegalPage({ title, updated, sections }: LegalPageProps) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b8924a]">Legal</p>
      <h1 className="mt-3 text-4xl font-extrabold text-[#102a43]">{title}</h1>
      <p className="mt-3 text-sm text-[#52616b]">Last updated: {updated}</p>
      <div className="mt-8 space-y-6 rounded-lg border border-[#dbe4df] bg-white p-6 shadow-sm">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-bold text-[#102a43]">{section.heading}</h2>
            <p className="mt-2 leading-7 text-[#52616b]">{section.body}</p>
          </section>
        ))}
        <section>
          <h2 className="text-xl font-bold text-[#102a43]">Contact</h2>
          <p className="mt-2 leading-7 text-[#52616b]">
            For questions, contact {brand.name} at {brand.email} or {brand.phone}.
          </p>
        </section>
      </div>
    </section>
  );
}
