export function MetricCard({ label, value, change, tone = 'default' }) {
  const accentClass = {
    default: 'text-cyan-300',
    success: 'text-emerald-300',
    warning: 'text-amber-300',
    danger: 'text-rose-300'
  };

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <p className="text-sm uppercase tracking-[0.22em] text-white/45">{label}</p>
      <p className="mt-4 font-display text-4xl font-bold text-white">{value}</p>
      {change ? <p className={`mt-3 text-sm font-semibold ${accentClass[tone]}`}>{change}</p> : null}
    </div>
  );
}
