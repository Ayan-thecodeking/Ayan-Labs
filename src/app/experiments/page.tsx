import { experiments } from "@/data";
import { categoryConfig } from "@/lib/utils";
import { CheckCircle, XCircle, Loader } from "lucide-react";

export default function ExperimentsPage() {
  const running   = experiments.filter((e) => e.status === "running");
  const completed = experiments.filter((e) => e.status === "completed");
  const failed    = experiments.filter((e) => e.status === "failed");

  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-16">
          <p className="section-label mb-3">Experiments Lab</p>
          <h1 className="font-sans font-bold text-4xl md:text-5xl text-white mb-4">The Lab</h1>
          <p className="text-secondary font-inter max-w-xl">
            AI experiments, growth hacks, automation systems, prompt engineering. Public lab, real results.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-12">
          {[
            { label: "Running",   count: running.length,   color: "#7C3AED" },
            { label: "Completed", count: completed.length, color: "#10B981" },
            { label: "Failed",    count: failed.length,    color: "#EF4444" },
          ].map((s) => (
            <div key={s.label} className="card p-4 text-center">
              <div className="font-sans font-bold text-2xl mb-1 tabular" style={{ color: s.color }}>{s.count}</div>
              <div className="section-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Running */}
        {running.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-5">
              <span className="live-dot" />
              <h2 className="font-sans font-semibold text-[16px] text-white">Running Now</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {running.map((exp) => <ExperimentCard key={exp.id} exp={exp} />)}
            </div>
          </div>
        )}

        {/* Completed */}
        {completed.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle size={14} className="text-success" />
              <h2 className="font-sans font-semibold text-[16px] text-white">Completed</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {completed.map((exp) => <ExperimentCard key={exp.id} exp={exp} />)}
            </div>
          </div>
        )}

        {/* Failed */}
        {failed.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-5">
              <XCircle size={14} className="text-danger" />
              <h2 className="font-sans font-semibold text-[16px] text-white">Failed</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {failed.map((exp) => <ExperimentCard key={exp.id} exp={exp} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ExperimentCard({ exp }: { exp: (typeof experiments)[0] }) {
  const cat = categoryConfig(exp.category);
  return (
    <div className="card p-5 hover:border-[rgba(255,255,255,0.1)] transition-colors">
      <div className="flex items-center justify-between mb-3">
        <span className="badge text-[10px]" style={{ color: cat.color, background: `${cat.color}15`, borderColor: `${cat.color}30` }}>
          {cat.label}
        </span>
        <div className="flex items-center gap-1.5">
          {exp.status === "running"   && <Loader size={11} className="text-accent animate-spin" />}
          {exp.status === "completed" && <CheckCircle size={11} className="text-success" />}
          {exp.status === "failed"    && <XCircle size={11} className="text-danger" />}
          <span className={`text-[11px] font-mono ${
            exp.status === "running"   ? "text-accent"  :
            exp.status === "completed" ? "text-success" : "text-danger"
          }`}>{exp.status}</span>
        </div>
      </div>
      <h3 className="font-sans font-semibold text-[14px] text-white mb-2">{exp.name}</h3>
      <p className="text-secondary text-[12px] font-inter leading-relaxed mb-3">{exp.description}</p>
      {exp.result && (
        <div className="p-3 bg-bg border border-[rgba(255,255,255,0.06)] rounded-lg">
          <p className="section-label mb-1.5 text-success/70">Result</p>
          <p className="text-[12px] text-secondary font-inter">{exp.result}</p>
        </div>
      )}
      <div className="mt-3 text-[11px] font-mono text-muted">{exp.date}</div>
    </div>
  );
}
