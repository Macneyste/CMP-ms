export function Badge({ children, tone = 'default' }) {
  const classes = {
    default: 'bg-slate-100 text-slate-700',
    info: 'bg-cyan-50 text-cyan-700',
    accent: 'bg-orange-50 text-orange-700',
    success: 'bg-emerald-50 text-emerald-700'
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${classes[tone]}`}>
      {children}
    </span>
  );
}

