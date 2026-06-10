import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ProjectStage } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  if (amount === 0) return "₹0";
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function stageConfig(stage: ProjectStage): {
  label: string;
  color: string;
  bg: string;
  border: string;
} {
  const configs: Record<ProjectStage, { label: string; color: string; bg: string; border: string }> = {
    idea:       { label: "Idea",       color: "#6B7280", bg: "rgba(107,114,128,0.08)", border: "rgba(107,114,128,0.2)" },
    validation: { label: "Validation", color: "#F59E0B", bg: "rgba(245,158,11,0.08)",  border: "rgba(245,158,11,0.2)" },
    building:   { label: "Building",   color: "#7C3AED", bg: "rgba(124,58,237,0.08)",  border: "rgba(124,58,237,0.2)" },
    launched:   { label: "Launched",   color: "#10B981", bg: "rgba(16,185,129,0.08)",  border: "rgba(16,185,129,0.2)" },
    paused:     { label: "Paused",     color: "#EF4444", bg: "rgba(239,68,68,0.08)",   border: "rgba(239,68,68,0.2)" },
    archived:   { label: "Archived",   color: "#374151", bg: "rgba(55,65,81,0.08)",    border: "rgba(55,65,81,0.2)" },
  };
  return configs[stage];
}

export function categoryConfig(cat: string): { label: string; color: string } {
  const m: Record<string, { label: string; color: string }> = {
    ai:         { label: "AI",           color: "#7C3AED" },
    marketing:  { label: "Marketing",    color: "#EF4444" },
    growth:     { label: "Growth",       color: "#F59E0B" },
    automation: { label: "Automation",   color: "#10B981" },
    prompt:     { label: "Prompt Eng.", color: "#8B5CF6" },
    tool:       { label: "Mini Tool",   color: "#F59E0B" },
  };
  return m[cat] ?? { label: cat, color: "#6B7280" };
}

export function relativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
