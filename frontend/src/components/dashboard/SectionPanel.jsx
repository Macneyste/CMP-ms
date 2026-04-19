export function SectionPanel({ title, description, children }) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-white">{title}</h2>
        {description ? <p className="mt-2 text-sm leading-7 text-white/55">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
