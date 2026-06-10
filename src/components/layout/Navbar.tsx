"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/build-logs", label: "Build Logs" },
  // { href: "/roadmap",     label: "Roadmap"     },
  { href: "/experiments", label: "Experiments" },
  { href: "/builder-hub", label: "Builder Hub" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-bg/80 backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]" : "bg-transparent"
    )}>
      <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <span className="live-dot" />
          <span className="font-mono text-xs font-bold tracking-widest text-white/90 group-hover:text-white transition-colors uppercase">
            Ayan, Deployed
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-0.5">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href}
              className={cn(
                "px-3 py-1.5 text-[12px] rounded-md transition-colors font-inter whitespace-nowrap",
                pathname === l.href
                  ? "text-white bg-white/[0.06]"
                  : "text-secondary hover:text-white hover:bg-white/[0.04]"
              )}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2 flex-shrink-0">
          <Link href="/connect" className="px-3 py-1.5 text-[12px] rounded-md text-secondary hover:text-white hover:bg-white/[0.04] transition-colors font-inter">
            Connect
          </Link>
          <Link href="#join" className="px-4 py-1.5 text-[12px] font-medium rounded-lg bg-accent hover:bg-accent-hover text-white transition-colors">
            Join Journey
          </Link>
        </div>

        <button className="md:hidden text-secondary hover:text-white transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href}
                className={cn("px-3 py-2 text-sm rounded-md transition-colors", pathname === l.href ? "text-white bg-white/[0.06]" : "text-secondary")}
                onClick={() => setMobileOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div className="flex gap-2 mt-2">
              <Link href="/connect" className="flex-1 px-4 py-2 text-sm text-center border border-[rgba(255,255,255,0.08)] rounded-lg text-secondary" onClick={() => setMobileOpen(false)}>Connect</Link>
              <Link href="#join" className="flex-1 px-4 py-2 text-sm font-medium text-center rounded-lg bg-accent text-white" onClick={() => setMobileOpen(false)}>Join Journey</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
