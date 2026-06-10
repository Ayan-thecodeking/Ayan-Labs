import { changelog } from "@/data";

const tagColors: Record<string, string> = {
  launch:   "#10B981",
  feature:  "#7C3AED",
  major:    "#F59E0B",
  redesign: "#8B5CF6",
  fix:      "#EF4444",
};

export default function ChangelogPage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-16">
          <p className="section-label mb-3">Changelog</p>
          <h1 className="font-sans font-bold text-4xl md:text-5xl text-white mb-3">
            What&apos;s Changed
          </h1>
          <p className="text-secondary font-inter">
            Every update to this site and its projects, documented publicly.
          </p>
        </div>

        <div className="space-y-6">
          {[...changelog].reverse().map((entry, i) => (
            <div
              key={entry.version}
              className={`card p-6 ${i === 0 ? "border-accent/20" : ""}`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[13px] font-bold text-white bg-elevated px-2.5 py-1 rounded-md border border-[rgba(255,255,255,0.08)]">
                    v{entry.version}
                  </span>
                  {i === 0 && (
                    <span className="flex items-center gap-1.5 text-[11px] font-mono text-success">
                      <span className="live-dot" style={{ background: "#10B981", boxShadow: "0 0 0 0 rgba(16,185,129,0.4)" }} />
                      Latest
                    </span>
                  )}
                </div>
                <span className="text-[12px] font-mono text-muted">{entry.date}</span>
              </div>

              <h2 className="font-sans font-semibold text-[17px] text-white mb-2">
                {entry.title}
              </h2>
              <p className="text-secondary text-[13px] font-inter leading-relaxed mb-4">
                {entry.description}
              </p>

              <div className="flex gap-2 flex-wrap">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="badge text-[11px]"
                    style={{
                      color: tagColors[tag] ?? "#6B7280",
                      background: `${tagColors[tag] ?? "#6B7280"}15`,
                      borderColor: `${tagColors[tag] ?? "#6B7280"}30`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
