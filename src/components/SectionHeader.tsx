type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div className={`mb-8 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#b8924a]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold text-[#102a43] md:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-[#52616b]">{description}</p>
      ) : null}
    </div>
  );
}
