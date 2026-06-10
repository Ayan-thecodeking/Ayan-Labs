import { supabase } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/utils";

export async function RevenueDashboard() {
  const { data: projects } = await supabase.from('projects').select('*');
  const projectList = projects || [];

  const mrr = projectList.reduce((sum, p) => sum + (p.mrr || 0), 0);
  const totalRevenue = projectList.reduce((sum, p) => sum + (p.revenue || 0), 0);
  const totalUsers = projectList.reduce((sum, p) => sum + (p.users || 0), 0);
  const waitlistSize = projectList.reduce((sum, p) => sum + (p.waitlist || 0), 0);
  
  const projectsActive = projectList.filter(p => ["building", "idea", "validation"].includes(p.stage)).length;
  const launches = projectList.filter(p => p.stage === "launched").length;
  const failures = projectList.filter(p => ["archived", "paused"].includes(p.stage)).length;
  
  // Calculate days building based on max buildDays across all projects
  const daysBuilding = Math.max(...projectList.map(p => p.buildDays || 0), 0);

  const metrics = [
    { label: "MRR",              value: formatCurrency(mrr),            note: "Monthly recurring" },
    { label: "Total Revenue",    value: formatCurrency(totalRevenue),   note: "All time" },
    { label: "Total Users",      value: totalUsers.toLocaleString(),    note: "Across projects" },
    { label: "Waitlist",         value: waitlistSize.toLocaleString(),  note: "Email subscribers" },
    { label: "Active Projects",  value: projectsActive.toString(),      note: "In development" },
    { label: "Launched",         value: launches.toString(),            note: "Products shipped" },
    { label: "Failures",         value: failures.toString(),            note: "Documented" },
    { label: "Days Building",    value: daysBuilding.toString(),        note: "Maximum consecutive" },
  ];

  return (
    <section className="py-24 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="section-label mb-3">Public Scoreboard</p>
          <h2 className="font-sans font-bold text-3xl text-white">Revenue Dashboard</h2>
          <p className="text-secondary text-sm font-inter mt-2">All numbers public. Zero means zero — no vanity metrics.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((m) => (
            <div key={m.label} className="relative bg-[#0A0A0A] border border-white/[0.06] rounded-2xl p-6 group hover:border-white/[0.15] hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 overflow-hidden">
              {/* Subtle hover glow background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-3 group-hover:text-white/70 transition-colors duration-300">{m.label}</div>
                <div className="font-sans font-extrabold text-3xl text-white tabular mb-1 group-hover:text-accent group-hover:scale-105 origin-left transition-all duration-500">
                  {m.value}
                </div>
                <div className="text-[11px] text-secondary font-inter group-hover:text-white/80 transition-colors duration-300">{m.note}</div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-[11px] font-mono text-muted mt-6">
          <span className="text-accent/60">// </span>Live synced from Supabase Database
        </p>
      </div>
    </section>
  );
}
