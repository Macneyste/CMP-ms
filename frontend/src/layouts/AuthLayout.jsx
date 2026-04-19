export function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.12),transparent_28%),linear-gradient(180deg,#F8FAFC,#FFFFFF)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl lg:grid-cols-[1.1fr_0.9fr]">
          <div className="hidden bg-[linear-gradient(160deg,#0F172A,#1E3A8A,#06B6D4)] p-10 text-white lg:block">
            <p className="text-sm uppercase tracking-[0.24em] text-white/65">Secure Access</p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-tight">
              Sign in to a marketplace built for premium transactions.
            </h1>
            <p className="mt-6 max-w-md text-base leading-8 text-white/80">
              Device tracking, role-based dashboards, and verified profiles are part of the
              product foundation from day one.
            </p>
          </div>
          <div className="p-6 sm:p-10">{children}</div>
        </div>
      </div>
    </div>
  );
}

