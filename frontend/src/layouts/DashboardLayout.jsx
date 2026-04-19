import { Link, NavLink } from 'react-router-dom';

import { Button } from '../components/ui/Button';
import { useAuth } from '../features/auth/useAuth';

export function DashboardLayout({ children, section, items }) {
  const { logout, user } = useAuth();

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
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-sm transition ${
                    isActive
                      ? 'bg-white text-slate-950'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`
                }
                to={href}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-white/45">{section} control center</p>
              <h1 className="mt-2 font-display text-3xl font-bold text-white">
                {user?.fullName || user?.name?.first || 'Marketplace operator'}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
                {user?.role || section.toLowerCase()}
              </div>
              <Button onClick={logout} variant="ghost">
                Sign out
              </Button>
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
