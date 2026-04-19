import { CalendarDays, ShieldCheck, Star } from 'lucide-react';
import { useParams } from 'react-router-dom';

import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { mockCars } from '../../data/mockCars';

export function CarDetailsPage() {
  const { slug } = useParams();

  const car = mockCars.find((item) => item.slug === slug) || mockCars[0];

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-slate-900">
            <div className="h-[420px] p-8 text-white" style={{ backgroundImage: car.accent }}>
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <Badge tone="success">{car.sellerType}</Badge>
                  <Badge tone="accent">CARFAX ready</Badge>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-white/60">{car.location}</p>
                  <h1 className="mt-4 font-display text-5xl font-bold tracking-tight">{car.title}</h1>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-white/78">
                    Seller-verified premium listing with room for 360 interior, financing estimates,
                    virtual appointments, and document uploads.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-5 rounded-[32px] border border-slate-200 bg-slate-50 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Asking price</p>
                <p className="mt-2 font-display text-4xl font-bold text-slate-900">{car.price}</p>
              </div>
              <Badge tone="info">Fair market range</Badge>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Mileage', car.mileage],
                ['Fuel', car.fuelType],
                ['Transmission', car.transmission],
                ['Drive', car.driveType]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
                  <p className="mt-3 text-sm font-semibold text-slate-900">{value}</p>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <Button className="w-full">Message seller</Button>
              <Button className="w-full" variant="secondary">
                Book a test drive
              </Button>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white">
                  {car.sellerName.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{car.sellerName}</p>
                  <p className="text-sm text-slate-500">Verified seller</p>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-3 text-sm text-slate-500">
                <Star className="h-4 w-4 text-amber-500" />
                {car.rating} average rating
              </div>
              <div className="mt-3 flex items-center gap-3 text-sm text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Dealer identity and documents verified
              </div>
              <div className="mt-3 flex items-center gap-3 text-sm text-slate-500">
                <CalendarDays className="h-4 w-4 text-cyan-600" />
                Test-drive slots open this week
              </div>
            </div>
          </aside>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6">
            <h2 className="font-display text-3xl font-bold text-slate-900">Vehicle overview</h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-500">
              This detail page is structured for premium storytelling and future enhancements like
              history reports, rich text descriptions, document drawers, financing calculators,
              shipping estimates, and 360 interior viewers.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ['Horsepower', car.horsepower],
                ['Body Type', car.bodyType],
                ['Seats', `${car.seats}`],
                ['Location', car.location]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-400">{label}</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-[linear-gradient(180deg,#0F172A,#1E3A8A)] p-6 text-white">
            <p className="text-sm uppercase tracking-[0.22em] text-cyan-200">Finance snapshot</p>
            <h3 className="mt-4 font-display text-2xl font-bold">Estimated from $1,947/mo</h3>
            <p className="mt-4 text-sm leading-7 text-white/72">
              Placeholder block for lender integrations, approval CTA, and payment plan comparisons.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
