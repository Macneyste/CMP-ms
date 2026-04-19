export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">{eyebrow}</p>
      <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900">{title}</h2>
      <p className="text-base leading-7 text-slate-500">{description}</p>
    </div>
  );
}

