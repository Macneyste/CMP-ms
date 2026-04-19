import { ArrowRight, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

import { CarCard } from '../../components/ui/CarCard';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { mockCars } from '../../data/mockCars';

const stats = [
  ['12k+', 'active buyers'],
  ['3.2k', 'verified sellers'],
  ['98%', 'response satisfaction'],
  ['24h', 'average inquiry turnaround']
];

export function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.2),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.18),transparent_22%)]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div className="relative space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 backdrop-blur-xl">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              Premium discovery for buyers, dealers, and collectors
            </div>
            <div className="space-y-6">
              <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
                Find the next car you will be proud to keep in your driveway.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/72">
                Velora blends cinematic browsing, verified sellers, and enterprise-grade trust
                systems so the journey from search to handshake feels premium on every screen.
              </p>
            </div>

            <div className="grid gap-4 rounded-[28px] border border-white/10 bg-white/10 p-4 backdrop-blur-2xl md:grid-cols-[1.8fr_repeat(3,1fr)_auto]">
              <input className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-sm outline-none placeholder:text-white/45" placeholder="Make, model, VIN, or keyword" />
              <select className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-sm text-white/75 outline-none">
                <option>Price</option>
              </select>
              <select className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-sm text-white/75 outline-none">
                <option>Location</option>
              </select>
              <select className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-sm text-white/75 outline-none">
                <option>Body Type</option>
              </select>
              <button className="rounded-2xl bg-[linear-gradient(135deg,#1E3A8A,#06B6D4)] px-5 py-4 text-sm font-semibold shadow-2xl">
                Search
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map(([value, label]) => (
                <div key={label} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                  <p className="font-display text-3xl font-bold">{value}</p>
                  <p className="mt-2 text-sm text-white/62">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[36px] border border-white/10 bg-[linear-gradient(160deg,rgba(30,58,138,0.95),rgba(6,182,212,0.55),rgba(249,115,22,0.45))] p-6 shadow-2xl">
              <div className="rounded-[30px] border border-white/10 bg-slate-950/40 p-6 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.22em] text-white/60">Featured This Week</p>
                <h2 className="mt-4 font-display text-3xl font-bold">Performance, prestige, and verified history.</h2>
                <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-6">
                  <p className="text-sm text-white/62">Today’s highlight</p>
                  <h3 className="mt-3 font-display text-2xl font-bold">2024 Porsche 911 Carrera S</h3>
                  <p className="mt-3 text-white/70">CARFAX attached, one-owner, ceramic package, protected delivery available.</p>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-white/5 p-4">
                      <p className="text-sm text-white/55">Mileage</p>
                      <p className="mt-2 text-xl font-semibold">1,420 mi</p>
                    </div>
                    <div className="rounded-2xl bg-white/5 p-4">
                      <p className="text-sm text-white/55">Price</p>
                      <p className="mt-2 text-xl font-semibold">$148,900</p>
                    </div>
                  </div>
                  <Link className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200" to="/cars/2024-porsche-911-carrera-s">
                    View showcase listing
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Curated inventory"
              title="Listings designed to feel trustworthy before the first message."
              description="Premium cards, transparent data, seller credentials, and a layout that helps buyers compare quickly."
            />
            <Link className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900" to="/explore">
              Browse all inventory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {mockCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {[
            ['Verified sellers', 'Identity and business verification badges build transaction confidence.', ShieldCheck],
            ['Pricing intelligence', 'Surface deal context, similar inventory, and discount movement.', TrendingUp],
            ['Polished support', 'Guide buyers from shortlist to financing, shipping, and warranty. ', Sparkles]
          ].map(([title, text, Icon]) => (
            <div key={title} className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
              <div className="inline-flex rounded-2xl bg-slate-100 p-3 text-slate-900">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-slate-900">{title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

