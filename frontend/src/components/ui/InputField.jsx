export function InputField({
  label,
  type = 'text',
  hint,
  error,
  className = '',
  ...props
}) {
  return (
    <label className={`block space-y-2 ${className}`}>
      <span className="text-sm font-semibold text-slate-800">{label}</span>
      <input
        className={`w-full rounded-2xl border px-4 py-3 text-sm text-slate-900 outline-none transition ${
          error
            ? 'border-red-300 bg-red-50/60 focus:border-red-400'
            : 'border-slate-200 bg-white focus:border-cyan-400'
        }`}
        type={type}
        {...props}
      />
      {hint ? <span className="block text-xs text-slate-500">{hint}</span> : null}
      {error ? <span className="block text-xs font-medium text-red-600">{error}</span> : null}
    </label>
  );
}
