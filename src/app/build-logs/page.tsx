import { supabase } from "@/lib/supabase/client";
import { Calendar, Hash } from "lucide-react";

export default async function BuildLogsPage() {
  const { data: projects } = await supabase.from('projects').select('*');
  const projectList = projects || [];
  
  const { data: logsData } = await supabase
    .from('build_logs')
    .select('*')
    .order('day', { ascending: false });
  const sorted = logsData || [];
  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16">
          <p className="section-label mb-3">Build Logs</p>
          <h1 className="font-sans font-bold text-4xl md:text-5xl text-white mb-4">Activity Feed</h1>
          <p className="text-secondary font-inter max-w-xl">Day-by-day raw documentation. No polish. Just what happened.</p>
        </div>

        <div className="space-y-4">
          {sorted.map((log, i) => {
            const project = projectList.find((p: any) => p.id === log.project_id);
            return (
              <div key={log.id} className={`card p-6 flex items-start gap-6 hover:border-[rgba(255,255,255,0.1)] transition-colors ${i === 0 ? "border-accent/20" : ""}`}>
                <div className="flex-shrink-0 text-right w-12">
                  <div className="text-[10px] font-mono text-muted">Day</div>
                  <div className="text-[22px] font-bold text-white font-mono tabular leading-tight">{log.day}</div>
                </div>
                <div className="w-px self-stretch bg-[rgba(255,255,255,0.06)]" />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h3 className="font-sans font-semibold text-[15px] text-white mb-1">{log.title}</h3>
                      {project && (
                        <span className="text-[11px] font-mono" style={{ color: project.color }}>{project.name}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-mono text-muted flex-shrink-0">
                      <Calendar size={10} />{log.date}
                    </div>
                  </div>
                  <p className="text-secondary text-[13px] font-inter leading-relaxed mb-4">{log.content}</p>
                  {log.metrics && log.metrics.length > 0 && (
                    <div className="flex gap-2 flex-wrap mb-3">
                      {log.metrics.map((m) => (
                        <span key={m.label} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-bg border border-[rgba(255,255,255,0.06)] rounded text-[11px] font-mono">
                          <span className="text-muted">{m.label}:</span>
                          <span className="text-success font-bold">{m.value}</span>
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-2 flex-wrap">
                    {log.tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 bg-bg border border-[rgba(255,255,255,0.06)] rounded font-mono text-muted">
                        <Hash size={8} />{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
