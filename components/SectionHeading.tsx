export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-titanium">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-fg-muted">{description}</p>
      )}
    </div>
  );
}
