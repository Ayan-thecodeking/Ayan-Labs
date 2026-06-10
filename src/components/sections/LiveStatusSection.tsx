"use client";

import { studioStats } from "@/data";
import { formatCurrency } from "@/lib/utils";
import { Cpu, Target, Zap, DollarSign, Rocket, X } from "lucide-react";

export function LiveStatusSection() {
  const stats = studioStats;

  const statusItems = [
    {
      label: "Current Focus",
      value: stats.currentFocus,
      icon: <Cpu size={14} />,
      highlight: true,
    },
    {
      label: "Current Goal",
      value: stats.currentGoal,
      icon: <Target size={14} />,
    },
    {
      label: "Projects Active",
      value: stats.projectsActive.toString(),
      icon: <Zap size={14} />,
    },
    {
      label: "Revenue",
      value: formatCurrency(stats.totalRevenue),
      icon: <DollarSign size={14} />,
    },
    {
      label: "MRR",
      value: formatCurrency(stats.mrr),
      icon: <DollarSign size={14} />,
    },
    {
      label: "Launches",
      value: stats.launches.toString(),
      icon: <Rocket size={14} />,
    },
    {
      label: "Failures",
      value: stats.failures.toString(),
      icon: <X size={14} />,
      negative: true,
    },
    {
      label: "Waitlist",
      value: stats.waitlistSize.toString(),
      icon: <Zap size={14} />,
    },
  ];

  return (
    <section className="py-16 border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center gap-2">
            <span className="status-dot active" />
            <span className="text-xs font-mono text-muted">STUDIO.STATUS</span>
          </div>
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs font-mono text-muted">
            LIVE — {new Date().toLocaleDateString("en-IN")}
          </span>
        </div>

        {/* Status Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-px bg-border">
          {statusItems.map((item) => (
            <div
              key={item.label}
              className="bg-bg p-4 flex flex-col gap-2 hover:bg-card transition-colors"
            >
              <div
                className={`flex items-center gap-1.5 ${
                  item.highlight
                    ? "text-accent"
                    : item.negative
                    ? "text-[#FF6B6B]"
                    : "text-muted-fg"
                }`}
              >
                {item.icon}
                <span className="text-xs font-mono">{item.label}</span>
              </div>
              <div
                className={`text-lg font-bold tracking-tight ${
                  item.highlight
                    ? "text-accent"
                    : item.negative
                    ? "text-[#FF6B6B]"
                    : "text-white"
                }`}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-4 text-xs font-mono text-muted text-right">
          // All metrics updated from /data/index.ts — transparency is the brand
        </div>
      </div>
    </section>
  );
}
