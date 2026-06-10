import { currentlyThinking } from "@/data";
import { MessageSquare } from "lucide-react";

const categoryColors: Record<string, string> = {
  product:    "#7C3AED",
  team:       "#10B981",
  experiment: "#F59E0B",
};

export function CurrentlyThinking() {
  return (
    <section className="py-20 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-start gap-3 mb-8">
          <MessageSquare size={16} className="text-accent mt-0.5" />
          <div>
            <h2 className="font-sans font-semibold text-[17px] text-white">Currently Thinking About</h2>
            <p className="text-secondary text-[13px] font-inter mt-0.5">What's on my mind right now</p>
          </div>
        </div>

        <div className="space-y-3">
          {currentlyThinking.map((item) => {
            const color = categoryColors[item.category] ?? "#6B7280";
            return (
              <div key={item.id} className="card px-5 py-4 flex items-start gap-4 hover:border-[rgba(255,255,255,0.1)] transition-colors group">
                <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: color }} />
                <div className="flex-1">
                  <p className="text-[14px] text-white/90 font-inter leading-relaxed">{item.text}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[11px] font-mono" style={{ color }}>{item.category}</span>
                    <span className="text-[11px] font-mono text-muted">{item.date}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
