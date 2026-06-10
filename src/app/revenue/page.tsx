import { supabase } from "@/lib/supabase/client";
import { studioStats } from "@/data";
import { formatCurrency } from "@/lib/utils";

export default async function RevenuePage() {
  const { data: projects } = await supabase.from('projects').select('*');
  const projectList = projects || [];
  
  const totalWaitlist = projectList.reduce((s: number, p: any) => s + p.waitlist, 0);

  const metrics = [
    { label: "MRR",             value: formatCurrency(studioStats.mrr),          note: "Monthly Recurring Revenue",  color: "#10B981" },
    { label: "Total Revenue",   value: formatCurrency(studioStats.totalRevenue), note: "All time earnings",           color: "#10B981" },
    { label: "Total Users",     value: studioStats.totalUsers.toString(),         note: "Across all products",        color: "#7C3AED" },
    { label: "Waitlist",        value: totalWaitlist.toString(),                  note: "Email signups",              color: "#F59E0B" },
    { label: "Projects Active", value: studioStats.projectsActive.toString(),     note: "In development",             color: "#7C3AED" },
    { label: "Shipped",         value: studioStats.projectsShipped.toString(),    note: "Launched to public",         color: "#8B5CF6" },
    { label: "Launches",        value: studioStats.launches.toString(),            note: "Product hunt launches",     color: "#10B981" },
    { label: "Failures",        value: studioStats.failures.toString(),            note: "Documented & learned from", color: "#EF4444" },
    { label: "Days Building",   value: studioStats.daysBuilding.toString(),        note: "Consecutive build days",    color: "#F59E0B" },
    { label: "Contributors",    value: studioStats.contributors.toString(),         note: "Community contributors",   color: "#8B5CF6" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-16">
          <p className="section-label mb-3">Transparency</p>
          <h1 className="font-sans font-bold text-4xl md:text-5xl text-white mb-3">
            Public Revenue Dashboard
          </h1>
          <p className="text-secondary font-inter max-w-xl leading-relaxed">
            Every metric, public. Zero means zero — no inflated numbers, no vanity metrics. This page updates as the numbers change.
          </p>
        </div>

        {/* Main metrics */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-[rgba(255,255,255,0.06)] rounded-xl overflow-hidden mb-8">
          {metrics.slice(0, 5).map((m) => (
            <div key={m.label} className="bg-surface p-5 hover:bg-elevated transition-colors group">
              <div className="section-label mb-2">{m.label}</div>
              <div className="font-sans font-bold text-2xl text-white tabular mb-1 group-hover:transition-colors" style={{ color: "inherit" }}>
                {m.value}
              </div>
              <div className="text-[11px] text-muted font-inter">{m.note}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-[rgba(255,255,255,0.06)] rounded-xl overflow-hidden mb-12">
          {metrics.slice(5).map((m) => (
            <div key={m.label} className="bg-surface p-5 hover:bg-elevated transition-colors">
              <div className="section-label mb-2">{m.label}</div>
              <div className="font-sans font-bold text-2xl tabular mb-1" style={{ color: m.color }}>
                {m.value}
              </div>
              <div className="text-[11px] text-muted font-inter">{m.note}</div>
            </div>
          ))}
        </div>

        {/* Per-project breakdown */}
        <div className="mb-12">
          <h2 className="font-sans font-semibold text-[18px] text-white mb-5">Per-Project Breakdown</h2>
          <div className="space-y-3">
            {projectList.map((p: any) => (
              <div key={p.id} className="card p-5 flex items-center gap-6">
                <div className="w-2 h-8 rounded-full flex-shrink-0" style={{ background: p.color }} />
                <div className="flex-1">
                  <div className="font-sans font-semibold text-[14px] text-white mb-0.5">{p.name}</div>
                  <div className="text-[12px] font-mono text-muted">{p.stage}</div>
                </div>
                <div className="grid grid-cols-4 gap-8 text-right">
                  {[
                    { label: "Users",    value: p.users.toString() },
                    { label: "MRR",      value: formatCurrency(p.mrr) },
                    { label: "Revenue",  value: formatCurrency(p.revenue) },
                    { label: "Waitlist", value: p.waitlist.toString() },
                  ].map((m) => (
                    <div key={m.label}>
                      <div className="section-label mb-1">{m.label}</div>
                      <div className="font-bold text-[14px] text-white tabular">{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-4">
          <p className="text-[12px] font-mono text-muted">
            <span className="text-accent/60">// </span>
            Data updated live from Supabase. Transparency is the brand — if it&apos;s zero, it says zero.
          </p>
        </div>
      </div>
    </div>
  );
}
