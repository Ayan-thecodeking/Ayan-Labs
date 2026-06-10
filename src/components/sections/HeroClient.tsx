"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Zap, GitBranch } from "lucide-react";

const roles = [
  "Full-Stack Developer",
  "AI Engineer",
  "Builder of AI Agents",
  "Automation Architect",
  "Agentic Systems Dev",
];

export function HeroClient({ statsGrid, terminalLines, liveDays }: { statsGrid: any[], terminalLines: any[], liveDays: number }) {
  const [lines, setLines] = useState<typeof terminalLines>([]);
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const termRef = useRef<HTMLDivElement>(null);

  // Terminal animation
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i = (i + 1) % terminalLines.length;
      setLines((l) => [...l, terminalLines[i]].slice(-7));
    }, 1400);
    return () => clearInterval(t);
  }, [terminalLines]);

  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight;
  }, [lines]);

  // Typewriter for roles
  useEffect(() => {
    const current = roles[roleIdx];
    let timeout: NodeJS.Timeout;
    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIdx((r) => (r + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIdx]);

  return (
    <section className="relative min-h-screen flex items-center pt-14 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[500px] rounded-full bg-accent/[0.05] blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[300px] rounded-full bg-success/[0.03] blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 w-full">
        {/* Live badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-[rgba(255,255,255,0.06)] mb-8">
          <span className="live-dot" />
          <span className="text-[11px] font-mono text-secondary tracking-wide">
            Day {liveDays} · Building AI products in public
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            {/* Role badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { icon: <Cpu size={10} />, label: "AI Engineer" },
                { icon: <GitBranch size={10} />, label: "Full-Stack Dev" },
                { icon: <Zap size={10} />, label: "Agent Builder" },
              ].map((b) => (
                <span key={b.label} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-[11px] font-mono text-accent">
                  {b.icon}{b.label}
                </span>
              ))}
            </div>

            <h1 className="font-sans font-bold text-[3.2rem] md:text-[4rem] leading-[1.02] tracking-tight text-white mb-3">
              Building AI products<br />
              <span className="text-accent">in public.</span>
            </h1>

            {/* Typewriter role */}
            <div className="flex items-center gap-2 mb-5 h-7">
              <span className="text-[16px] font-mono text-secondary">{displayed}</span>
              <span className="cursor" />
            </div>

            <p className="text-secondary font-inter text-[14px] leading-relaxed mb-8 max-w-lg">
              Building intelligent systems, AI agents, automation workflows, and scalable digital products.
              Combining software engineering with agentic AI to create solutions that help people move faster, think better, and build smarter.
            </p>

            <div className="flex gap-3 flex-wrap mb-12">
              <Link href="/projects" className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-white text-[13px] font-medium rounded-lg transition-colors group">
                Explore Projects <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link href="/community" className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent border border-[rgba(255,255,255,0.1)] text-white text-[13px] font-medium rounded-lg hover:border-[rgba(255,255,255,0.2)] hover:bg-white/[0.03] transition-all">
                Join Community
              </Link>
            </div>

            {/* Mission Control */}
            <div>
              <p className="section-label mb-3">Mission Control</p>
              <div className="grid grid-cols-4 gap-px bg-[rgba(255,255,255,0.06)] rounded-xl overflow-hidden">
                {statsGrid.map((s) => (
                  <div key={s.label} className="bg-surface px-3 py-3 hover:bg-elevated transition-colors">
                    <div className="text-[9px] font-mono text-muted mb-1 uppercase">{s.label}</div>
                    <div className="text-[12px] font-bold text-white tabular truncate">{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Terminal */}
          <div className="hidden lg:block">
            <div className="bg-[#030303] border border-[rgba(255,255,255,0.08)] rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(255,255,255,0.06)] bg-[#070707]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                  <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                  <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                </div>
                <span className="text-[11px] font-mono text-muted mx-auto">ayan@deployed:~/ai-studio</span>
              </div>
              <div ref={termRef} className="p-5 h-72 overflow-hidden font-mono text-[12px] space-y-1.5">
                {lines.map((line, i) => (
                  <div key={i} className={`leading-relaxed ${i === lines.length - 1 ? "opacity-100" : "opacity-50"}`}>
                    <span className={
                      line.type === "cmd"     ? "text-white"   :
                      line.type === "success" ? "text-success" :
                      line.type === "error"   ? "text-danger"  : "text-muted"
                    }>{line.text}</span>
                  </div>
                ))}
                <div className="flex items-center gap-1 pt-1">
                  <span className="text-accent">$</span>
                  <span className="cursor" />
                </div>
              </div>
            </div>

            {/* Focus tags below terminal */}
            <div className="mt-4 flex flex-wrap gap-2">
              {["AI Agents", "Multi-Agent Systems", "Automation", "Full-Stack", "Generative AI"].map((tag) => (
                <span key={tag} className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-surface border border-[rgba(255,255,255,0.06)] text-muted">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
