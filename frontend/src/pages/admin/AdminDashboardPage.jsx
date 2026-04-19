import { Activity, ShieldAlert, Users, Workflow } from 'lucide-react';

import { MetricCard } from '../../components/dashboard/MetricCard';
import { SectionPanel } from '../../components/dashboard/SectionPanel';
import { adminDashboard } from '../../data/dashboard';

export function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,0.96),rgba(30,58,138,0.78),rgba(249,115,22,0.22))] p-6">
        <p className="text-sm uppercase tracking-[0.24em] text-white/65">Platform command</p>
        <h2 className="mt-3 font-display text-4xl font-bold text-white">Marketplace operations at a glance.</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-white/78">
          See moderation pressure, trust signals, and top-line marketplace health without leaving the
          admin overview.
        </p>
      </section>

      <div className="grid gap-4 xl:grid-cols-4">
        {adminDashboard.stats.map((item) => (
          <MetricCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionPanel
          description="Flagged items, duplicate detections, and image review issues bubble up here first."
          title="Moderation queue"
        >
          <div className="space-y-4">
            {adminDashboard.moderationQueue.map((entry) => (
              <div key={entry.item} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{entry.item}</p>
                    <p className="mt-2 text-sm text-white/60">{entry.owner}</p>
                  </div>
                  <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200">
                    {entry.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionPanel>

        <SectionPanel description="Operational highlights for fast executive review." title="Audit highlights">
          <div className="space-y-4">
            {adminDashboard.auditHighlights.map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-white/45">{item.title}</p>
                <p className="mt-2 font-display text-3xl font-bold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </SectionPanel>
      </div>

      <SectionPanel description="High-level ops shortcuts for the next phase of the admin suite." title="Admin controls">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['User management', Users],
            ['Trust reviews', ShieldAlert],
            ['Workflow logs', Workflow],
            ['Live metrics', Activity]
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
