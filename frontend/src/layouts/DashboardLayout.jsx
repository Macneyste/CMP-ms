import { Link, NavLink } from 'react-router-dom';

export function DashboardLayout({ children, section, items }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
        <aside className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
          <Link className="font-display text-2xl font-bold" to="/">
            Velora
          </Link>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-white/45">{section} Workspace</p>
          <nav className="mt-8 space-y-2">
            {items.map(([href, label]) => (
              <NavLink
                key={href}
                className="block rounded-2xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
                to={href}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}

