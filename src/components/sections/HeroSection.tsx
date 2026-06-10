import { supabase } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/utils";
import { HeroClient } from "./HeroClient";

export async function HeroSection() {
  // Fetch projects
  const { data: projects } = await supabase.from('projects').select('*');
  const projectList = projects || [];

  // Calculate stats for Mission Control
  const totalRevenue = projectList.reduce((sum, p) => sum + (p.revenue || 0), 0);
  const waitlistSize = projectList.reduce((sum, p) => sum + (p.waitlist || 0), 0);
  const projectsActive = projectList.filter(p => ["building", "idea", "validation"].includes(p.stage)).length;
  const launches = projectList.filter(p => p.stage === "launched").length;
  const failures = projectList.filter(p => ["archived", "paused"].includes(p.stage)).length;
  const daysBuilding = Math.max(...projectList.map(p => p.buildDays || 0), 0);
  const currentFocus = projectList.find(p => p.featured)?.name || "Building";

  const statsGrid = [
    { label: "Building",  value: currentFocus },
    { label: "Days",      value: daysBuilding.toString() },
    { label: "Projects",  value: projectsActive.toString() },
    { label: "Revenue",   value: formatCurrency(totalRevenue) },
    { label: "Waitlist",  value: waitlistSize.toString() },
    { label: "Launches",  value: launches.toString() },
    { label: "Failures",  value: failures.toString() },
    { label: "Goal",      value: "₹1L MRR" },
  ];

  // Fetch recent logs for Terminal animation
  const { data: logs } = await supabase.from('build_logs').select('*').order('created_at', { ascending: false }).limit(4);
  
  const terminalLines: { text: string, type: string }[] = [];
  
  if (logs && logs.length > 0) {
    logs.forEach(log => {
      terminalLines.push({ text: `$ log --day ${log.day} --project ${log.project_id}`, type: "cmd" });
      terminalLines.push({ text: `  ${log.title}`, type: "info" });
      terminalLines.push({ text: `  ✓ Synced with Supabase`, type: "success" });
    });
  } else {
    // Fallback if no logs exist
    terminalLines.push({ text: "$ deploy --project auralab-ai --env production", type: "cmd" });
    terminalLines.push({ text: "  Building AI recommendation engine...", type: "info" });
    terminalLines.push({ text: "  ✓ Multi-agent pipeline deployed", type: "success" });
  }

  return (
    <HeroClient 
      statsGrid={statsGrid} 
      terminalLines={terminalLines} 
      liveDays={daysBuilding} 
    />
  );
}
