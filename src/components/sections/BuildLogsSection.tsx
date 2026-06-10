import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { ArrowRight, Calendar } from "lucide-react";

export async function BuildLogsSection() {
  const { data: projects } = await supabase.from('projects').select('*');
  const projectList = projects || [];
  
  const { data: logsData } = await supabase
    .from('build_logs')
    .select('*')
    .order('day', { ascending: false })
    .limit(4);
  const recent = logsData || [];
  return (
    <section className="py-24 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-label mb-3">Build Logs</p>
            <h2 className="font-sans font-bold text-3xl text-white">The Activity Feed</h2>
            <p className="text-secondary text-sm font-inter mt-2">Day-by-day documentation of what I'm building.</p>
          </div>
          <Link href="/build-logs" className="hidden md:inline-flex items-center gap-1.5 text-[13px] text-secondary hover:text-white transition-colors font-inter">
            All Logs <ArrowRight size={13} />
          </Link>
        </div>

        <div className="space-y-3">
          {recent.map((log, i) => {
            const project = projectList.find((p: any) => p.id === log.project_id);
            return (
              <div key={log.id} className={`card px-5 py-4 flex items-start gap-5 group hover:border-[rgba(255,255,255,0.1)] ${i === 0 ? "border-accent/20" : ""}`}>
                <div className="flex-shrink-0 text-right w-12">
                  <div className="text-[10px] font-mono text-muted leading-none">Day</div>
                  <div className="text-[18px] font-bold text-white font-mono leading-tight tabular">{log.day}</div>
                </div>
                <div className="w-px self-stretch bg-[rgba(255,255,255,0.06)]" />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-1.5">
                    <h3 className="text-[14px] font-semibold text-white group-hover:text-accent transition-colors">{log.title}</h3>
                    <div className="flex items-center gap-1 text-[11px] font-mono text-muted flex-shrink-0">
                      <Calendar size={10} />
                      {log.date}
                    </div>
                  </div>
                  {project && <span className="text-[11px] font-mono text-accent/60 mb-2 block">{project.name}</span>}
                  <p className="text-secondary text-[13px] font-inter leading-relaxed mb-3">{log.content}</p>
                  {log.metrics && log.metrics.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {log.metrics.map((m) => (
                        <span key={m.label} className="inline-flex items-center gap-1.5 px-2 py-1 bg-bg border border-[rgba(255,255,255,0.06)] rounded text-[11px] font-mono">
                          <span className="text-muted">{m.label}:</span>
                          <span className="text-success font-bold">{m.value}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
