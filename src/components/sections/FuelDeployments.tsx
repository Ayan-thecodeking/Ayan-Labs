"use client";

import { useState } from "react";

const tiers = [
  { emoji: "☕", label: "Coffee",      amount: 99,   description: "Fuel one late-night session",    target: 10, current: 3 },
  { emoji: "☁️", label: "Hosting",     amount: 499,  description: "Keep the servers alive",         target: 5,  current: 1 },
  { emoji: "🤖", label: "AI Credits",  amount: 999,  description: "Train, test, and build smarter", target: 3,  current: 0 },
  { emoji: "🎨", label: "Design",      amount: 1999, description: "Better UI, better product",      target: 2,  current: 0 },
];

export function FuelDeployments() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="py-24 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="section-label mb-3">Support the Build</p>
          <h2 className="font-sans font-bold text-3xl text-white">Fuel Deployments</h2>
          <p className="text-secondary text-sm font-inter mt-2">Every rupee goes directly into building. No middlemen.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {tiers.map((tier) => {
            const pct = Math.round((tier.current / tier.target) * 100);
            const isHovered = hovered === tier.label;
            return (
              <div
                key={tier.label}
                className="card p-5 cursor-pointer transition-all duration-200"
                style={isHovered ? { borderColor: "rgba(124,58,237,0.3)", background: "#141414" } : {}}
                onMouseEnter={() => setHovered(tier.label)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="text-2xl mb-3">{tier.emoji}</div>
                <div className="font-sans font-bold text-[15px] text-white mb-1">{tier.label}</div>
                <div className="text-secondary text-[12px] font-inter mb-4">{tier.description}</div>

                <div className="mb-4">
                  <div className="flex justify-between text-[11px] font-mono mb-1.5">
                    <span className="text-muted">{tier.current}/{tier.target} supporters</span>
                    <span className="text-accent">{pct}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill bg-accent" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <button className="w-full py-2 text-[12px] font-mono rounded-md border border-[rgba(255,255,255,0.08)] text-secondary hover:text-white hover:border-accent/40 hover:bg-accent/5 transition-all">
                  ₹{tier.amount} — Support
                </button>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] font-mono text-muted mt-6 text-center">
          // Connect to Razorpay or Stripe in production · All supporters credited publicly
        </p>
      </div>
    </section>
  );
}
