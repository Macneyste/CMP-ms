import { BarChart3, Camera, MessageSquare, Sparkles } from 'lucide-react';

import { MetricCard } from '../../components/dashboard/MetricCard';
import { SectionPanel } from '../../components/dashboard/SectionPanel';
import { sellerDashboard } from '../../data/dashboard';

export function SellerDashboardPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,58,138,0.82),rgba(16,185,129,0.32))] p-6">
        <p className="text-sm uppercase tracking-[0.24em] text-white/65">Seller pulse</p>
        <h2 className="mt-3 font-display text-4xl font-bold text-white">Your showroom is performing well this week.</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-white/78">
          Track listing momentum, see where media quality is hurting engagement, and answer hot
          leads before they cool off.
        </p>
      </section>

      <div className="grid gap-4 xl:grid-cols-4">
        {sellerDashboard.stats.map((item) => (
          <MetricCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionPanel description="Prioritized conversations surfaced for rapid response." title="Today’s inbox">
          <div className="space-y-4">
            {sellerDashboard.inbox.map((message) => (
              <div
                key={`${message.buyer}-${message.subject}`}
                className="rounded-3xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{message.buyer}</p>
                    <p className="mt-2 text-sm text-white/60">{message.subject}</p>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                    {message.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionPanel>

        <SectionPanel
          description="Action-oriented insights show where listings need copy, price, or media improvements."
          title="Listing health"
        >
          <div className="space-y-4">
            {sellerDashboard.listingHealth.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-4"
              >
                <p className="font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-sm text-white/60">{item.detail}</p>
                <p className="mt-4 text-sm font-semibold text-cyan-200">{item.action}</p>
              </div>
            ))}
          </div>
        </SectionPanel>
      </div>

      <SectionPanel description="High-value shortcuts for daily seller workflow." title="Operator shortcuts">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Reply to leads', MessageSquare],
            ['Improve gallery quality', Camera],
            ['Launch featured boost', Sparkles],
            ['Review analytics', BarChart3]
          ].map(([label, Icon]) => (
            <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="inline-flex rounded-2xl bg-white/10 p-3">
                <Icon className="h-5 w-5 text-cyan-200" />
              </div>
              <p className="mt-4 text-sm font-semibold text-white">{label}</p>
            </div>
          ))}
        </div>
      </SectionPanel>
    </div>
  );
}
