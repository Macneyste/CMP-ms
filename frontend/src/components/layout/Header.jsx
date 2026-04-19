import { Command, Menu, Search } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

import { Button } from '../ui/Button';

const navigation = [
  ['Explore', '/explore'],
  ['Compare', '/compare'],
  ['Sell', '/sell-your-car'],
  ['Dealers', '/sellers'],
  ['Financing', '/financing']
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-3 text-white" to="/">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[linear-gradient(135deg,#1E3A8A,#06B6D4,#F97316)] font-display text-lg font-bold">
            V
          </div>
          <div>
            <p className="font-display text-lg font-bold">Velora Motors</p>
            <p className="text-xs uppercase tracking-[0.22em] text-white/55">Premium Marketplace</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map(([label, href]) => (
            <NavLink
              key={href}
              className="text-sm font-medium text-white/70 transition hover:text-white"
              to={href}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75">
            <Search className="h-4 w-4" />
            Search by make, model, or VIN
          </button>
          <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75">
            <Command className="h-4 w-4" />
            Cmd + K
          </button>
          <Button className="h-11">List Your Car</Button>
        </div>

        <button className="inline-flex rounded-full border border-white/10 p-3 text-white lg:hidden">
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

