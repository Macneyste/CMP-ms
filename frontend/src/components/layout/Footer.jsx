import { Link } from 'react-router-dom';

const columns = [
  {
    title: 'Marketplace',
    items: [
      ['Explore', '/explore'],
      ['Compare', '/compare'],
      ['Favorites', '/favorites'],
      ['Recently Viewed', '/recently-viewed']
    ]
  },
  {
    title: 'Services',
    items: [
      ['Financing', '/financing'],
      ['Trade-In', '/trade-in'],
      ['Shipping', '/shipping'],
      ['Warranty', '/warranty']
    ]
  },
  {
    title: 'Company',
    items: [
      ['About', '/about'],
      ['Contact', '/contact'],
      ['Privacy', '/privacy-policy'],
      ['Terms', '/terms-of-service']
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.5fr_repeat(3,1fr)] lg:px-8">
        <div className="space-y-4">
          <h3 className="font-display text-2xl font-bold">Velora Motors</h3>
          <p className="max-w-sm text-sm leading-7 text-white/65">
            Premium vehicle discovery with trusted sellers, cinematic browsing, and enterprise-grade
            control for buyers, dealers, and admins.
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.title} className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-white/55">
              {column.title}
            </h4>
            <div className="space-y-3">
              {column.items.map(([label, href]) => (
                <Link key={href} className="block text-sm text-white/70 transition hover:text-white" to={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}

