import { deploymentTimeline } from "@/data";
import { cn } from "@/lib/utils";

const typeConfig = {
  start:     { color: "#7C3AED", label: "START" },
  milestone: { color: "#10B981", label: "MILESTONE" },
  failure:   { color: "#EF4444", label: "FAILURE" },
  revenue:   { color: "#F59E0B", label: "REVENUE" },
  launch:    { color: "#8B5CF6", label: "LAUNCH" },
};

export function DeploymentTimeline() {
  return (
    <section className="py-24 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="section-label mb-3">Deployment Timeline</p>
          <h2 className="font-sans font-bold text-3xl text-white">The Journey So Far</h2>
          <p className="text-secondary text-sm font-inter mt-2">Every significant moment, documented.</p>
        </div>

        {/* Horizontal scroll timeline */}
        <div className="relative overflow-x-auto pb-4">
          <div className="flex gap-0 min-w-max">
            {deploymentTimeline.map((entry, i) => {
              const cfg = typeConfig[entry.type];
              const isLast = i === deploymentTimeline.length - 1;
              return (
                <div key={entry.day} className="flex items-start gap-0">
                  <div className="flex flex-col items-center w-56">
                    {/* Top label */}
                    <div className="mb-3 text-center px-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded border" style={{ color: cfg.color, borderColor: `${cfg.color}30`, background: `${cfg.color}10` }}>
                        {cfg.label}
                      </span>
                    </div>

                    {/* Dot + line */}
                    <div className="flex items-center w-full relative">
                      {i > 0 && <div className="flex-1 h-px bg-[rgba(255,255,255,0.06)]" />}
                      <div className="w-3 h-3 rounded-full border-2 flex-shrink-0 z-10" style={{ borderColor: cfg.color, background: `${cfg.color}20` }} />
                      {!isLast && <div className="flex-1 h-px bg-[rgba(255,255,255,0.06)]" />}
                    </div>

                    {/* Content */}
                    <div className="mt-3 px-2 text-center">
                      <div className="text-[11px] font-mono text-muted mb-1">Day {entry.day}</div>
                      <div className="text-[13px] font-semibold text-white mb-1 leading-tight">{entry.title}</div>
                      <div className="text-[12px] text-secondary font-inter leading-relaxed">{entry.description}</div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Future */}
            <div className="flex flex-col items-center w-40">
              <div className="mb-3">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[rgba(255,255,255,0.08)] text-muted">NEXT</span>
              </div>
              <div className="flex items-center w-full">
                <div className="flex-1 h-px border-t border-dashed border-[rgba(255,255,255,0.08)]" />
                <div className="w-3 h-3 rounded-full border-2 border-dashed border-[rgba(255,255,255,0.15)] flex-shrink-0" />
              </div>
              <div className="mt-3 px-2 text-center">
                <div className="text-[13px] font-semibold text-muted">First Revenue</div>
                <div className="text-[12px] text-muted font-inter mt-1">Coming soon...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
