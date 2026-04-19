import { mockCars } from '../../data/mockCars';

const comparison = mockCars.slice(0, 3);

const rows = [
  ['Price', (car) => car.price],
  ['Mileage', (car) => car.mileage],
  ['Power', (car) => car.horsepower],
  ['Drive', (car) => car.driveType],
  ['Fuel', (car) => car.fuelType],
  ['Body', (car) => car.bodyType]
];

export function ComparePage() {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600">Compare</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-slate-900">Side-by-side vehicle comparison</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-500">
            Compare up to four cars, highlight differences, and prepare for PDF or printable reports.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-[180px_repeat(3,1fr)] border-b border-slate-200">
            <div className="p-5" />
            {comparison.map((car) => (
              <div key={car.id} className="border-l border-slate-200 p-5">
                <div className="h-32 rounded-[24px]" style={{ backgroundImage: car.accent }} />
                <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">{car.title}</h2>
              </div>
            ))}
          </div>

          {rows.map(([label, formatter]) => (
            <div key={label} className="grid grid-cols-[180px_repeat(3,1fr)] border-b border-slate-100 last:border-b-0">
              <div className="bg-slate-50 p-5 text-sm font-semibold text-slate-500">{label}</div>
              {comparison.map((car) => (
                <div key={`${label}-${car.id}`} className="border-l border-slate-100 p-5 text-sm font-medium text-slate-900">
                  {formatter(car)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

