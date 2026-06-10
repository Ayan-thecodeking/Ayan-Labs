"use client";

import { useState } from "react";
import { decisions as initialDecisions } from "@/data";
import type { Decision } from "@/types";

export function PublicDecisionBoard() {
  const [decisions, setDecisions] = useState<Decision[]>(initialDecisions);
  const [voted, setVoted] = useState<Set<string>>(new Set());

  const vote = (id: string, option: "A" | "B") => {
    if (voted.has(id)) return;
    setDecisions((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, votesA: option === "A" ? d.votesA + 1 : d.votesA, votesB: option === "B" ? d.votesB + 1 : d.votesB }
          : d
      )
    );
    setVoted((prev) => new Set(prev).add(id));
  };

  return (
    <section className="py-24 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <p className="section-label mb-3">Decision Board</p>
          <h2 className="font-sans font-bold text-3xl text-white">Help Me Decide</h2>
          <p className="text-secondary text-sm font-inter mt-2">Real decisions, real votes. Community shapes the direction.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {decisions.map((d) => {
            const total = d.votesA + d.votesB;
            const pctA = total === 0 ? 50 : Math.round((d.votesA / total) * 100);
            const pctB = 100 - pctA;
            const hasVoted = voted.has(d.id);
            const aWins = d.votesA >= d.votesB;

            return (
              <div key={d.id} className="card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="badge text-accent" style={{ background: "rgba(124,58,237,0.08)", borderColor: "rgba(124,58,237,0.2)" }}>
                    {d.status === "active" ? "🗳 Active" : "Closed"}
                  </span>
                  {d.projectId && (
                    <span className="text-[11px] font-mono text-muted">{d.projectId}</span>
                  )}
                </div>

                <h3 className="font-sans font-semibold text-[15px] text-white mb-5">{d.question}</h3>

                <div className="space-y-3">
                  {[
                    { label: d.optionA, votes: d.votesA, pct: pctA, opt: "A" as const, wins: aWins },
                    { label: d.optionB, votes: d.votesB, pct: pctB, opt: "B" as const, wins: !aWins },
                  ].map((o) => (
                    <button
                      key={o.opt}
                      onClick={() => vote(d.id, o.opt)}
                      disabled={hasVoted}
                      className={`w-full text-left rounded-lg border p-3 transition-all group ${
                        hasVoted
                          ? o.wins
                            ? "border-accent/30 bg-accent/5"
                            : "border-[rgba(255,255,255,0.06)]"
                          : "border-[rgba(255,255,255,0.08)] hover:border-accent/30 hover:bg-accent/5 cursor-pointer"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-[13px] font-medium ${o.wins && hasVoted ? "text-white" : "text-secondary"}`}>{o.label}</span>
                        <span className={`text-[12px] font-mono tabular ${o.wins && hasVoted ? "text-accent" : "text-muted"}`}>{o.pct}%</span>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill transition-all duration-700" style={{ width: `${o.pct}%`, background: o.wins && hasVoted ? "#7C3AED" : "rgba(255,255,255,0.15)" }} />
                      </div>
                      <div className="text-[11px] font-mono text-muted mt-1">{o.votes} votes</div>
                    </button>
                  ))}
                </div>

                {!hasVoted && (
                  <p className="text-[11px] text-muted font-mono mt-3 text-center">Click to vote — results revealed after</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
