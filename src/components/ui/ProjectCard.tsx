import Link from "next/link";
import type { Project } from "@/types";
import { stageConfig, formatCurrency } from "@/lib/utils";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { JoinMissionButton } from "@/components/ui/JoinMissionButton";

export function ProjectCard({ project }: { project: Project }) {
  const stage = stageConfig(project.stage);
  
  return (
    <div className="group relative bg-[#0A0A0A] rounded-2xl border border-white/[0.06] overflow-hidden hover:border-white/[0.15] transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 flex flex-col h-full">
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
        <div className="flex gap-2">
          <Link href={`/projects/${project.id}`} className="flex-1 py-2.5 text-[12px] font-medium text-center bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-all flex items-center justify-center gap-1.5">
            <ArrowUpRight size={13} /> Details
          </Link>
          
          {project.stage === "launched" ? (
            <a href={project.url || "#"} target="_blank" rel="noopener noreferrer" className="flex-1 py-2.5 text-[12px] font-medium text-center bg-success/10 hover:bg-success/20 border border-success/20 rounded-xl text-success transition-all flex items-center justify-center gap-1.5">
              <ExternalLink size={13} /> Live App
            </a>
          ) : (
            <div className="flex-1">
              <JoinMissionButton projectId={project.id} color={project.color} variant="secondary" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
