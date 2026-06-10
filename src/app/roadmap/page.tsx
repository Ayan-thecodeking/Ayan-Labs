import { supabase } from "@/lib/supabase/client";
import { roadmapItems } from "@/data";
import { CheckCircle, Circle, Clock } from "lucide-react";

const quarters = ["Q3 2024", "Q4 2024", "Q1 2025", "Q2 2025"];

export default async function RoadmapPage() {
  const { data: projects } = await supabase.from('projects').select('*');
  const projectList = projects || [];
  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-16">
          <p className="section-label mb-3">Roadmap</p>
          <h1 className="font-sans font-bold text-4xl md:text-5xl text-white mb-4">Public Roadmap</h1>
          <p className="text-secondary font-inter max-w-xl">Everything planned. All public. Community accountability.</p>
        </div>

        <div className="space-y-16">
          {quarters.map((quarter) => {
            const items = roadmapItems.filter((r) => r.quarter === quarter);
            if (!items.length) return null;
            const isCurrent = quarter === "Q3 2024";
            return (
              <div key={quarter}>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[12px] font-mono font-bold ${
                    isCurrent
                      ? "bg-accent/10 border-accent/30 text-accent"
                      : "bg-surface border-[rgba(255,255,255,0.08)] text-muted"
                  }`}>
                    {isCurrent && <span className="live-dot" />}
                    {quarter}{isCurrent && " · NOW"}
                  </div>
                  <div className="flex-1 h-px bg-[rgba(255,255,255,0.06)]" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items.map((item) => {
                    const project = item.projectId ? projectList.find((p: any) => p.id === item.projectId) : null;
                    return (
                      <div key={item.id} className={`card p-5 transition-colors ${
                        item.status === "in-progress" ? "border-accent/20" :
                        item.status === "completed"   ? "border-success/20" : ""
                      }`}>
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            {item.status === "completed"   && <CheckCircle size={14} className="text-success" />}
                            {item.status === "in-progress" && <Clock size={14} className="text-accent" />}
                            {item.status === "planned"     && <Circle size={14} className="text-muted" />}
                            <span className={`text-[11px] font-mono ${
                              item.status === "completed"   ? "text-success" :
                              item.status === "in-progress" ? "text-accent"  : "text-muted"
                            }`}>{item.status === "in-progress" ? "IN PROGRESS" : item.status.toUpperCase()}</span>
                          </div>
                          {project && (
                            <span className="text-[10px] font-mono text-muted px-2 py-0.5 bg-bg border border-[rgba(255,255,255,0.06)] rounded">
                              {project.name}
                            </span>
                          )}
                        </div>
                        <h3 className="font-sans font-semibold text-[15px] text-white mb-1.5">{item.title}</h3>
                        <p className="text-secondary text-[13px] font-inter leading-relaxed">{item.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 card p-4">
          <p className="text-[12px] font-mono text-muted">
            <span className="text-accent/60">// </span>
            Roadmap is aspirational. Reality often has other plans. Documented publicly for accountability.
          </p>
        </div>
      </div>
    </div>
  );
}
