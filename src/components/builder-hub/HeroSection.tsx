"use client";

import { useState } from "react";
import { ArrowRight, Calendar } from "lucide-react";
import { SubmissionModal } from "./SubmissionModal";

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 mb-6">
          <span className="live-dot" />
          <span className="text-[11px] font-mono text-accent uppercase tracking-wide">Community Hub</span>
        </div>
        
        <h1 className="font-sans font-bold text-4xl md:text-6xl text-white tracking-tight mb-6">
          Building Something <span className="text-accent">Exciting?</span>
        </h1>
        
        <p className="text-secondary text-[16px] md:text-[18px] font-inter leading-relaxed max-w-2xl mx-auto mb-10">
          Share your startup, AI product, SaaS, side project, open-source contribution, or idea. Connect with builders, find collaborators, get feedback, and accelerate your journey.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto px-8 py-3.5 bg-accent hover:bg-accent-hover text-white text-[14px] font-medium rounded-xl transition-all hover:scale-105 flex items-center justify-center gap-2 group"
          >
            Share Your Project
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <a 
            href="https://cal.com/ayangupta01"
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[14px] font-medium rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <Calendar size={16} className="text-muted" />
            Book Free 15-Min Guidance Call
          </a>
        </div>
      </div>

      <SubmissionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
