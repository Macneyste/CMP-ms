import { ArrowUpRight, BellDot, Heart, SearchCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

import { MetricCard } from '../../components/dashboard/MetricCard';
import { SectionPanel } from '../../components/dashboard/SectionPanel';
import { buyerDashboard } from '../../data/dashboard';
import { mockCars } from '../../data/mockCars';
import { useAuth } from '../../features/auth/useAuth';

export function BuyerDashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(30,58,138,0.9),rgba(6,182,212,0.55),rgba(249,115,22,0.3))] p-6">
        <p className="text-sm uppercase tracking-[0.24em] text-white/65">Buyer overview</p>
        <h2 className="mt-3 font-display text-4xl font-bold text-white">
          Welcome back{user?.name?.first ? `, ${user.name.first}` : ''}.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-white/78">
          Your saved searches, price-drop alerts, and inquiry activity are organized here so you can
          move quickly when the right car appears.
        </p>
      </section>

      <div className="grid gap-4 xl:grid-cols-4">
        {buyerDashboard.stats.map((item) => (
          <MetricCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionPanel
          description="The system is prepared for push notifications, saved search email digests, and favorites-based automation."
          title="Live buyer alerts"
        >
          <div className="space-y-4">
            {buyerDashboard.alerts.map((alert) => (
              <div
                key={alert.title}
                className="flex items-start justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-4"
              >
                <div>
                  <p className="font-semibold text-white">{alert.title}</p>
                  <p className="mt-2 text-sm text-white/60">{alert.meta}</p>
                </div>
                <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-200">
                  {alert.status}
                </span>
              </div>
            ))}
          </div>
        </SectionPanel>

        <SectionPanel
          description="Shortlisted vehicles are surfaced here so buyers can jump back into action in one click."
          title="Recommended next steps"
        >
          <div className="space-y-4">
            {mockCars.slice(0, 3).map((car) => (
              <Link
                key={car.id}
                className="block rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
                to={`/cars/${car.slug}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{car.title}</p>
                    <p className="mt-2 text-sm text-white/60">
                      {car.price} • {car.location}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-cyan-200" />
                </div>
              </Link>
            ))}
          </div>
        </SectionPanel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <SectionPanel description="Conversation summaries and seller follow-ups can land here." title="Recent inquiries">
          <div className="space-y-4">
            {buyerDashboard.inquiries.map((inquiry) => (
              <div
                key={`${inquiry.seller}-${inquiry.subject}`}
                className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 md:grid-cols-[1fr_1fr_auto]"
              >
                <div>
                  <p className="text-sm text-white/45">Seller</p>
                  <p className="mt-1 font-semibold text-white">{inquiry.seller}</p>
                </div>
                <div>
                  <p className="text-sm text-white/45">Subject</p>
                  <p className="mt-1 font-semibold text-white">{inquiry.subject}</p>
                </div>
                <div className="text-sm font-semibold text-cyan-200">{inquiry.status}</div>
              </div>
            ))}
          </div>
        </SectionPanel>

        <SectionPanel title="Quick actions">
          <div className="space-y-3">
            {[
              ['Review favorites', Heart],
              ['Update saved searches', SearchCheck],
              ['Manage alerts', BellDot]
            ].map(([label, Icon]) => (
              <div key={label} className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="rounded-2xl bg-white/10 p-3">
                  <Icon className="h-4 w-4 text-cyan-200" />
                </div>
                <span className="text-sm font-semibold text-white">{label}</span>
              </div>
            ))}
          </div>
        </SectionPanel>
      </div>
    </div>
  );
}
