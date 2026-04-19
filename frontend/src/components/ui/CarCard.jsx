import { ArrowUpRight, Gauge, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Badge } from './Badge';

export function CarCard({ car }) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative h-60 overflow-hidden p-5 text-white" style={{ backgroundImage: car.accent }}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_36%)]" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <Badge tone="info">{car.sellerType}</Badge>
            <button className="rounded-full bg-white/15 p-2 backdrop-blur">
              <Star className="h-4 w-4" />
            </button>
          </div>
          <div>
            <p className="text-sm text-white/80">{car.year}</p>
            <h3 className="font-display text-2xl font-bold">{car.title}</h3>
            <div className="mt-4 flex items-center gap-4 text-sm text-white/85">
              <span className="inline-flex items-center gap-1">
                <Gauge className="h-4 w-4" />
                {car.mileage}
              </span>
              <span>{car.horsepower}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-2xl font-bold text-slate-900">{car.price}</p>
            <p className="mt-1 text-sm text-slate-500">
              {car.bodyType} • {car.driveType} • {car.transmission}
            </p>
          </div>
          <Badge tone="success">{car.rating} seller rating</Badge>
        </div>

        <div className="flex items-center justify-between text-sm text-slate-500">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-cyan-600" />
            {car.location}
          </span>
          <span>{car.fuelType}</span>
        </div>

        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-cyan-600"
          to={`/cars/${car.slug}`}
        >
          View listing
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

