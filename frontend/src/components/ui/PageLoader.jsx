export function PageLoader({ label = 'Loading' }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4">
      <div className="rounded-[28px] border border-slate-200 bg-white px-8 py-10 text-center shadow-xl">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-cyan-500" />
        <p className="mt-4 text-sm font-semibold text-slate-900">{label}</p>
      </div>
    </div>
  );
}
