import { notFound } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { stageConfig, formatCurrency } from "@/lib/utils";
import { ArrowLeft, Clock, Users, TrendingUp, Mail, Activity, ExternalLink, Globe, Target } from "lucide-react";
import { JoinMissionButton } from "@/components/ui/JoinMissionButton";

interface Props { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  const { data: projects } = await supabase.from('projects').select('id');
  return (projects || []).map((p: any) => ({ id: p.id }));
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const { data: project } = await supabase.from('projects').select('*').eq('id', resolvedParams.id).single();
  if (!project) notFound();

  const stage = stageConfig(project.stage);
  
  const { data: logsData } = await supabase
    .from('build_logs')
    .select('*')
    .eq('project_id', project.id)
    .order('day', { ascending: false });
  const logs = logsData || [];

  const { data: feedbackData } = await supabase
    .from('feedback_items')
    .select('*')
    .eq('project_id', project.id)
    .order('created_at', { ascending: false });
  const feedback = feedbackData || [];

  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden">
      {/* Background ambient glow matching project color */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] opacity-[0.05] pointer-events-none" style={{ background: `radial-gradient(ellipse at top, ${project.color}, transparent 70%)` }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <Link href="/projects" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[12px] font-medium text-secondary hover:text-white hover:bg-white/10 transition-all mb-12 group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Studio
        </Link>

        {/* Project Hero */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-10">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <span className="px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider" style={{ color: stage.color, background: stage.bg, border: `1px solid ${stage.border}` }}>
                  {stage.label}
                </span>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-md text-[11px] font-mono text-muted">
                  <Clock size={12} /> Last updated {project.lastUpdated}
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-1.5 h-16 rounded-full flex-shrink-0 mt-1" style={{ background: project.color, boxShadow: `0 0 15px ${project.color}80` }} />
                <div>
                  <h1 className="font-sans font-extrabold text-5xl md:text-6xl text-white leading-tight tracking-tight mb-3">{project.name}</h1>
                  <p className="text-secondary text-[16px] md:text-[18px] font-inter max-w-2xl leading-relaxed">{project.tagline}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 min-w-[200px]">
              {project.stage !== "launched" && (
                <JoinMissionButton projectId={project.id} color={project.color} variant="primary" />
              )}
              {project.stage === "launched" && (
                <a href={project.url || "#"} target="_blank" rel="noopener noreferrer" className="px-5 py-3 text-[13px] font-bold text-center bg-success/10 hover:bg-success/20 border border-success/20 rounded-xl text-success transition-all flex items-center justify-center gap-2">
                  <Globe size={14} /> Visit Live App
                </a>
              )}
            </div>
          </div>

          {/* Top metrics Glassmorphism */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-md p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
              {[
                { label: "Mission Progress",  value: `${project.progress}%`,       icon: <Activity size={14} />, color: project.color },
                { label: "Active Users",      value: project.users.toString(),       icon: <Users size={14} />, color: "inherit" },
                { label: "Monthly Rev",       value: formatCurrency(project.mrr),    icon: <TrendingUp size={14} />, color: "inherit" },
                { label: "Waitlist",          value: project.waitlist.toString(),     icon: <Mail size={14} />, color: "inherit" },
              ].map((m) => (
                <div key={m.label} className="flex flex-col">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted mb-2 uppercase tracking-widest">{m.icon}{m.label}</div>
                  <div className="font-sans font-bold text-3xl md:text-4xl tabular tracking-tighter" style={{ color: m.color === "inherit" ? "white" : m.color }}>{m.value}</div>
                </div>
              ))}
            </div>
            {/* Progress bar underneath */}
            <div className="mt-6 pt-6 border-t border-white/[0.04]">
              <div className="flex justify-between text-[11px] font-mono text-muted mb-2">
                <span>Progress</span>
                <span style={{ color: project.color }}>{project.progress}%</span>
              </div>
              <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5">
                <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${project.progress}%`, background: project.color, boxShadow: `0 0 10px ${project.color}50` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Bento Box Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Mission Intel (Bento side) */}
          <div className="space-y-6">
            <div className="bg-[#0A0A0A] rounded-2xl border border-white/[0.06] p-6 hover:border-white/[0.12] transition-colors">
              <div className="flex items-center gap-2 mb-6">
                <Target size={16} className="text-muted" />
                <h3 className="font-sans font-bold text-[16px] text-white tracking-tight">Mission Intelligence</h3>
              </div>
              <div className="space-y-5">
                <div>
                  <div className="text-[11px] font-mono text-muted uppercase tracking-widest mb-1.5">Current Goal</div>
                  <p className="text-white text-[14px] font-medium leading-relaxed">{project.currentGoal}</p>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-muted uppercase tracking-widest mb-1.5">Next Milestone</div>
                  <p className="text-white text-[14px] font-medium leading-relaxed">{project.nextMilestone}</p>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-muted uppercase tracking-widest mb-1.5">Build Days</div>
                  <p className="text-white text-[24px] font-bold tabular tracking-tighter">{project.buildDays}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#0A0A0A] rounded-2xl border border-white/[0.06] p-6 hover:border-white/[0.12] transition-colors">
              <h3 className="font-sans font-bold text-[16px] text-white tracking-tight mb-3">Vision</h3>
              <p className="text-secondary text-[14px] font-inter leading-relaxed">{project.vision}</p>
            </div>

            <div className="bg-[#0A0A0A] rounded-2xl border border-white/[0.06] p-6 hover:border-white/[0.12] transition-colors">
              <h3 className="font-sans font-bold text-[16px] text-white tracking-tight mb-3">Problem</h3>
              <p className="text-secondary text-[14px] font-inter leading-relaxed">{project.problem}</p>
            </div>

            {project.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span key={t} className="text-[11px] px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg font-mono text-secondary">{t}</span>
                ))}
              </div>
            )}
          </div>

          {/* Center/Right: Activity Feed & Roadmap */}
          <div className="lg:col-span-2 space-y-6">
            {/* Activity Feed */}
            <div className="bg-[#0A0A0A] rounded-2xl border border-white/[0.06] p-6 hover:border-white/[0.12] transition-colors">
              <div className="flex items-center gap-2 mb-8 pb-4 border-b border-white/[0.04]">
                <Activity size={16} className="text-muted" />
                <h3 className="font-sans font-bold text-[16px] text-white tracking-tight">Activity Feed</h3>
              </div>
              {logs.length > 0 ? (
                <div className="space-y-6">
                  {logs.map((log, i) => (
                    <div key={log.id} className={`flex gap-5 pb-6 ${i < logs.length - 1 ? "border-b border-[rgba(255,255,255,0.04)]" : ""}`}>
                      <div className="flex-shrink-0 w-12 text-right">
                        <div className="text-[10px] font-mono text-muted uppercase">Day</div>
                        <div className="text-[18px] font-bold text-white font-mono tabular">{log.day}</div>
                      </div>
                      <div className="flex-1 pt-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <h4 className="text-[15px] font-semibold text-white">{log.title}</h4>
                          <span className="text-[11px] font-mono text-muted">{log.date}</span>
                        </div>
                        <p className="text-secondary text-[14px] font-inter leading-relaxed mb-3">{log.content}</p>
                        {log.metrics && log.metrics.filter(m => !['DMs', 'Visitors'].includes(m.label)).length > 0 && (
                          <div className="flex gap-2 flex-wrap">
                            {log.metrics.filter(m => !['DMs', 'Visitors'].includes(m.label)).map((m) => (
                              <span key={m.label} className="text-[11px] font-mono px-2.5 py-1 bg-white/5 border border-white/10 rounded-md">
                                <span className="text-muted">{m.label}: </span>
                                <span className="text-success font-bold">{m.label === 'Waitlist' ? project.waitlist : m.value}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <p className="text-muted text-[13px] font-mono">// No logs yet. Building starts here.</p>
                </div>
              )}
            </div>

            {/* Roadmap */}
            {project.roadmap.length > 0 && (
              <div className="bg-[#0A0A0A] rounded-2xl border border-white/[0.06] p-6 hover:border-white/[0.12] transition-colors">
                <h3 className="font-sans font-bold text-[16px] text-white tracking-tight mb-6">Roadmap</h3>
                <div className="space-y-3">
                  {project.roadmap.map((r) => (
                    <div key={r.id} className="flex items-start gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/[0.04]">
                      <span className="text-[11px] font-mono text-muted w-16 flex-shrink-0 pt-0.5">{r.quarter.replace(/2024|2025/g, '2026')}</span>
                      <div className="flex-1">
                        <div className="text-[14px] font-semibold text-white mb-1">{r.title}</div>
                        <div className="text-[13px] text-secondary font-inter leading-relaxed">{r.description}</div>
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${
                        r.status === "completed" ? "text-success border-success/30 bg-success/10" :
                        r.status === "in-progress" ? "text-accent border-accent/30 bg-accent/10" :
                        "text-muted border-white/[0.08]"
                      }`}>{r.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Feedback */}
            {feedback.length > 0 && (
              <div className="bg-[#0A0A0A] rounded-2xl border border-white/[0.06] p-6 hover:border-white/[0.12] transition-colors">
                <h3 className="font-sans font-bold text-[16px] text-white tracking-tight mb-6">Feedback Wall</h3>
                <div className="space-y-3">
                  {feedback.map((f) => (
                    <div key={f.id} className="p-4 bg-white/[0.02] rounded-xl border border-white/[0.04] flex items-start gap-4">
                      <div className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-center flex-shrink-0">
                        <span className="text-[10px] text-muted">▲</span>
                        <span className="text-[14px] font-bold font-mono text-white tabular">{f.votes}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1.5">
                          <span className="text-[14px] font-semibold text-white">{f.title}</span>
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            f.status === "accepted" ? "text-success border-success/30 bg-success/10" :
                            f.status === "planned"  ? "text-accent border-accent/30 bg-accent/10"  :
                            f.status === "completed" ? "text-success border-success/30 bg-success/10" :
                            "text-muted border-white/[0.08]"
                          }`}>{f.status}</span>
                        </div>
                        <p className="text-secondary text-[13px] font-inter leading-relaxed">{f.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
