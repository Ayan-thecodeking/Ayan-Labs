import { failedExperiments } from "@/data";
import { AlertTriangle, Lightbulb } from "lucide-react";

export function GraveyardSection() {
  return (
    <section className="py-24 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="section-label mb-3">Startup Graveyard</p>
          <h2 className="font-sans font-bold text-3xl text-white">Failed Experiments</h2>
          <p className="text-secondary text-sm font-inter mt-2">Every failure is a lesson. Documented publicly.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {failedExperiments.map((exp) => (
            <div key={exp.id} className="card p-6 hover:border-danger/20 transition-colors">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-lg bg-danger/10 border border-danger/20 flex items-center justify-center text-sm">💀</div>
                <div>
                  <h3 className="font-sans font-semibold text-[15px] text-white">{exp.name}</h3>
                  <p className="text-[11px] font-mono text-muted">{exp.builtDate} → {exp.failedDate}</p>
                </div>
                <span className="ml-auto badge text-danger" style={{ background: "rgba(239,68,68,0.08)", borderColor: "rgba(239,68,68,0.2)" }}>RIP</span>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="section-label mb-2">What I Built</p>
                  <p className="text-secondary text-[13px] font-inter leading-relaxed">{exp.whatIBuilt}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <AlertTriangle size={10} className="text-danger" />
                    <p className="section-label text-danger/70">Why It Failed</p>
                  </div>
                  <p className="text-secondary text-[13px] font-inter leading-relaxed">{exp.whyItFailed}</p>
                </div>
                <div className="p-3 bg-success/5 border border-success/15 rounded-lg">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Lightbulb size={10} className="text-success" />
                    <p className="section-label text-success/70">Lesson Learned</p>
                  </div>
                  <p className="text-white/80 text-[13px] font-inter leading-relaxed">{exp.whatILearned}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="card p-6 flex flex-col items-center justify-center gap-3 border-dashed text-center min-h-[200px]">
            <div className="text-2xl opacity-30">💀</div>
            <p className="text-[13px] text-muted font-inter">More failures coming soon</p>
            <p className="section-label">Every experiment documented</p>
          </div>
        </div>
      </div>
    </section>
  );
}
