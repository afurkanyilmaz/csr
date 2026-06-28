type Spec = { label: string; value: string };

export default function SpecCard({
  title,
  subtitle,
  specs,
  className = "",
}: {
  title: string;
  subtitle?: string;
  specs: Spec[];
  className?: string;
}) {
  return (
    <div className={`spec-card relative overflow-hidden p-6 ${className}`}>
      <div className="absolute inset-0 -z-10 blueprint-grid opacity-40" />
      <div className="flex items-center justify-between border-b hairline pb-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">
          Teknik Spesifikasyon
        </p>
        <span className="h-2 w-2 rounded-full bg-titanium" />
      </div>

      <h3 className="mt-4 font-display text-xl font-semibold text-fg">{title}</h3>
      {subtitle && <p className="mt-1 text-sm text-fg-muted">{subtitle}</p>}

      <dl className="mt-5 space-y-3">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="flex items-baseline justify-between border-b border-white/[0.06] pb-2 last:border-none last:pb-0"
          >
            <dt className="text-sm text-fg-muted">{spec.label}</dt>
            <dd className="spec-value text-sm font-medium">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
