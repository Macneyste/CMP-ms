import { SlidersHorizontal } from 'lucide-react';

import { CarCard } from '../../components/ui/CarCard';
import { mockCars } from '../../data/mockCars';

const filters = [
  'Price under $100k',
  '2022 and newer',
  'Certified sellers',
  'AWD / 4WD',
  'Electric & hybrid',
  'Backup camera'
];

export function ExplorePage() {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Search & discovery</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-slate-900">Explore premium inventory</h1>
            <p className="mt-3 max-w-2xl text-base text-slate-500">
              Sticky filters on desktop, slide-out filters on mobile, and fast comparison-ready cards.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm">
            <SlidersHorizontal className="h-4 w-4" />
            Open advanced filters
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="space-y-5 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">Filters</h2>
              <p className="mt-2 text-sm text-slate-500">Prepared for range sliders, facets, and saved searches.</p>
            </div>
            <div className="grid gap-3">
              {filters.map((filter) => (
                <button key={filter} className="rounded-2xl border border-slate-200 px-4 py-3 text-left text-sm text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50">
                  {filter}
                </button>
              ))}
            </div>
          </aside>

          <div>
            <div className="mb-5 flex items-center justify-between rounded-[24px] border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <p className="text-sm text-slate-500">Showing {mockCars.length} spotlight listings</p>
              <p className="text-sm font-semibold text-slate-900">Sort: Featured first</p>
            </div>
            <div className="grid gap-6 xl:grid-cols-2">
              {mockCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

