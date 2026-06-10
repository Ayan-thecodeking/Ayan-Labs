import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { stageConfig, formatCurrency } from "@/lib/utils";
import { ArrowRight, Clock, Users, TrendingUp, Star, Target, Zap } from "lucide-react";
import { JoinMissionButton } from "@/components/ui/JoinMissionButton";

export async function MissionProjects() {
  const { data: projects } = await supabase.from('projects').select('*');
  const projectList = projects || [];
  const featured = projectList.find((p: any) => p.featured);
  const rest = projectList.filter((p: any) => !p.featured);

  return (
    <section className="py-32 relative border-t border-[rgba(255,255,255,0.04)] overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-[0.03] pointer-events-none" style={{ background: 'radial-gradient(ellipse at top, #7C3AED, transparent 70%)' }} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
              <Zap size={12} className="text-accent" />
              <span className="text-[11px] font-mono text-secondary uppercase tracking-widest">Active Missions</span>
            </div>
            <h2 className="font-sans font-bold text-4xl md:text-5xl text-white tracking-tight mb-4">
              Projects in Progress
            </h2>
            <p className="text-secondary text-[15px] font-inter leading-relaxed">
              Each project is a live mission. Building in public from idea to revenue. Real numbers, real decisions, full transparency.
            </p>
          </div>
          <Link href="/projects" className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[13px] text-white hover:bg-white/10 transition-all font-medium group">
            Explore Vault <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Featured Project */}
        {featured && (
          <div className="mb-8 relative rounded-3xl overflow-hidden bg-[#0A0A0A] border border-white/[0.08] group transition-all duration-700 hover:border-white/[0.15]">
            {/* Dynamic Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: `radial-gradient(circle at 50% 0%, ${featured.color}15, transparent 70%)` }} />
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${featured.color}, transparent)` }} />

            <div className="relative p-8 md:p-12 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
              {/* Left Content (Span 3) */}
              <div className="lg:col-span-3">
                <div className="flex items-center gap-3 mb-6 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[12px] font-mono text-white shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                    <Star size={12} style={{ color: featured.color }} /> Featured Mission
                  </span>
                  {(() => {
                    const stage = stageConfig(featured.stage);
                    return (
                      <span className="px-3 py-1 rounded-full text-[12px] font-medium" style={{ color: stage.color, background: stage.bg, border: `1px solid ${stage.border}` }}>
                        {stage.label}
                      </span>
                    );
                  })()}
                  <div className="flex items-center gap-1.5 text-[12px] font-mono text-muted bg-white/5 px-3 py-1 rounded-full border border-white/5">
                    <Clock size={12} /> {featured.lastUpdated}
                  </div>
                </div>
                
                <h3 className="font-sans font-extrabold text-4xl md:text-5xl text-white mb-4 tracking-tight">{featured.name}</h3>
                <p className="text-secondary font-inter text-[16px] leading-relaxed mb-8 max-w-xl">{featured.description}</p>
                
                <div className="flex items-center gap-4 flex-wrap">
                  <Link href={`/projects/${featured.id}`} className="px-6 py-3 text-[14px] font-medium bg-white text-black rounded-xl hover:scale-105 transition-transform duration-300">
                    View Mission Details
                  </Link>
                  {featured.stage !== "launched" && (
                    <JoinMissionButton projectId={featured.id} color={featured.color} variant="primary" />
                  )}
                </div>
              </div>

              {/* Right Metrics (Span 2) */}
              <div className="lg:col-span-2 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl border border-white/10 backdrop-blur-xl -z-10" />
                <div className="p-8">
                  <div className="mb-8">
                    <div className="flex justify-between items-end mb-3">
                      <div>
                        <div className="text-[11px] font-mono text-muted mb-1 flex items-center gap-1.5"><Target size={12}/> CURRENT GOAL</div>
                        <div className="text-white font-medium text-[15px]">{featured.currentGoal}</div>
                      </div>
                      <span className="text-[24px] font-bold font-mono tracking-tighter" style={{ color: featured.color }}>{featured.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5">
                      <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${featured.progress}%`, background: featured.color, boxShadow: `0 0 10px ${featured.color}80` }} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Active Users", value: featured.users, icon: <Users size={14} /> },
                      { label: "Monthly Rev",  value: formatCurrency(featured.mrr), icon: <TrendingUp size={14} /> },
                      { label: "Waitlist",     value: featured.waitlist, icon: <Clock size={14} /> },
                    ].map((m) => (
                      <div key={m.label} className="bg-black/40 rounded-xl p-4 border border-white/5 hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-2 text-[11px] font-mono text-muted mb-2">{m.icon} {m.label}</div>
                        <div className="text-[20px] font-bold text-white tabular tracking-tight">{m.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Rest of Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((project) => {
            const stage = stageConfig(project.stage);
            return (
              <div key={project.id} className="group relative bg-[#0A0A0A] rounded-2xl border border-white/[0.06] overflow-hidden hover:border-white/[0.15] transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 flex flex-col h-full">
                {/* Hover Top Glow */}
                <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }} />
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-5">
                    <h3 className="font-sans font-bold text-[20px] text-white tracking-tight">{project.name}</h3>
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider" style={{ color: stage.color, background: stage.bg, border: `1px solid ${stage.border}` }}>{stage.label}</span>
                  </div>
                  
                  <p className="text-secondary text-[14px] font-inter leading-relaxed mb-6 flex-1">{project.description}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[11px] font-mono text-muted">Progress</span>
                        <span className="text-[12px] font-bold font-mono" style={{ color: project.color }}>{project.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${project.progress}%`, background: project.color }} />
                      </div>
                    </div>
                  </div>

                  {/* Stats Dock */}
                  <div className="grid grid-cols-3 gap-2 p-3 bg-white/[0.02] rounded-xl border border-white/[0.04] mb-6">
                    <div className="text-center">
                      <div className="text-[9px] font-mono text-muted mb-0.5">USERS</div>
                      <div className="text-[14px] font-bold text-white tabular">{project.users}</div>
                    </div>
                    <div className="text-center border-x border-white/[0.04]">
                      <div className="text-[9px] font-mono text-muted mb-0.5">MRR</div>
                      <div className="text-[14px] font-bold text-white tabular">{formatCurrency(project.mrr)}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[9px] font-mono text-muted mb-0.5">WAITLIST</div>
                      <div className="text-[14px] font-bold text-white tabular">{project.waitlist}</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Link href={`/projects/${project.id}`} className="flex-1 py-2.5 text-[12px] font-medium text-center bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-all">
                      View Details
                    </Link>
                    {project.stage !== "launched" && (
                      <div className="flex-1">
                        <JoinMissionButton projectId={project.id} color={project.color} variant="secondary" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
