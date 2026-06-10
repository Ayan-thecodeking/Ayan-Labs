import { supabase } from "@/lib/supabase/client";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Layers } from "lucide-react";

export default async function ProjectsPage() {
  const { data: projects } = await supabase.from('projects').select('*');
  const projectList = projects || [];

  const byStage = {
    building:   projectList.filter((p: any) => p.stage === "building"),
    validation: projectList.filter((p: any) => p.stage === "validation"),
    idea:       projectList.filter((p: any) => p.stage === "idea"),
    launched:   projectList.filter((p: any) => p.stage === "launched"),
    paused:     projectList.filter((p: any) => p.stage === "paused"),
    archived:   projectList.filter((p: any) => p.stage === "archived"),
  };

  const stageOrder = ["building","validation","idea","launched","paused","archived"] as const;

  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-[0.03] pointer-events-none" style={{ background: 'radial-gradient(ellipse at top, #ffffff, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
            <Layers size={12} className="text-secondary" />
            <span className="text-[11px] font-mono text-secondary uppercase tracking-widest">Project Directory</span>
          </div>
          <h1 className="font-sans font-extrabold text-5xl md:text-6xl text-white mb-6 tracking-tight">The Studio</h1>
          <p className="text-secondary font-inter text-[16px] leading-relaxed">
            Every project tracked from idea to revenue. All public. No filters, no spin.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-12">
          {stageOrder.map((stage) => {
            const count = byStage[stage].length;
            if (!count) return null;
            return (
              <span key={stage} className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[12px] font-medium text-white hover:bg-white/10 transition-colors cursor-default">
                <span className="capitalize text-secondary">{stage}</span> 
                <span className="bg-white/10 px-2 py-0.5 rounded-md font-mono text-[11px]">{count}</span>
              </span>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectList.map((p: any) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </div>
  );
}
