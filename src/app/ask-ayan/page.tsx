"use client";

import { useState } from "react";
import { askAyan as initialItems } from "@/data";
import type { AskAyanItem } from "@/types";
import { ThumbsUp, CheckCircle, Clock } from "lucide-react";

const categoryConfig: Record<AskAyanItem["category"], { label: string; color: string }> = {
  "startup-review":  { label: "Startup Review",      color: "#7C3AED" },
  "mvp":             { label: "MVP Planning",         color: "#10B981" },
  "architecture":    { label: "Tech Architecture",   color: "#F59E0B" },
  "frontend":        { label: "Frontend",             color: "#8B5CF6" },
  "product":         { label: "Product Strategy",    color: "#EF4444" },
  "ai-validation":   { label: "AI Validation",       color: "#06B6D4" },
};

export default function AskAyanPage() {
  const [items, setItems] = useState<AskAyanItem[]>(initialItems);
  const [voted, setVoted] = useState<Set<string>>(new Set());
  const [form, setForm] = useState({ question: "", author: "", category: "startup-review" as AskAyanItem["category"] });
  const [submitted, setSubmitted] = useState(false);

  const upvote = (id: string) => {
    if (voted.has(id)) return;
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, votes: i.votes + 1 } : i));
    setVoted((prev) => new Set(prev).add(id));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: AskAyanItem = {
      id: `ask-${Date.now()}`,
      ...form,
      date: new Date().toISOString().split("T")[0],
      answered: false,
      votes: 0,
    };
    setItems((prev) => [newItem, ...prev]);
    setSubmitted(true);
    setForm({ question: "", author: "", category: "startup-review" });
  };

  const answered = items.filter((i) => i.answered).sort((a, b) => b.votes - a.votes);
  const pending  = items.filter((i) => !i.answered).sort((a, b) => b.votes - a.votes);

  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16">
          <p className="section-label mb-3">Ask Ayan</p>
          <h1 className="font-sans font-bold text-4xl md:text-5xl text-white mb-3">
            Public Advisory Hub
          </h1>
          <p className="text-secondary font-inter max-w-xl">
            Ask questions about startups, MVPs, frontend, AI products. Answers become public content.
          </p>
        </div>

        {/* Submit form */}
        {!submitted ? (
          <form onSubmit={submit} className="card p-6 mb-12">
            <h2 className="font-sans font-semibold text-[16px] text-white mb-5">Ask a Question</h2>
            <div className="space-y-4">
              <div>
                <label className="block section-label mb-2">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as AskAyanItem["category"] })}
                  className="w-full bg-bg border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-accent/40 font-mono"
                >
                  {Object.entries(categoryConfig).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block section-label mb-2">Your Question</label>
                <textarea
                  value={form.question}
                  onChange={(e) => setForm({ ...form, question: e.target.value })}
                  placeholder="Be specific. The more context, the better the answer."
                  rows={3}
                  required
                  className="w-full bg-bg border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2.5 text-[13px] text-white placeholder:text-muted focus:outline-none focus:border-accent/40 transition-colors font-inter resize-none"
                />
              </div>
              <div>
                <label className="block section-label mb-2">Name (optional)</label>
                <input
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                  placeholder="Anonymous"
                  className="w-full bg-bg border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2.5 text-[13px] text-white placeholder:text-muted focus:outline-none focus:border-accent/40 transition-colors font-inter"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white text-[13px] font-medium rounded-lg transition-colors"
              >
                Submit Question
              </button>
            </div>
          </form>
        ) : (
          <div className="card p-6 mb-12 border-success/20">
            <div className="flex items-center gap-3">
              <CheckCircle size={18} className="text-success" />
              <p className="text-[14px] text-white font-medium">Question submitted. Upvote it to push it to the top.</p>
            </div>
          </div>
        )}

        {/* Answered */}
        {answered.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle size={14} className="text-success" />
              <h2 className="font-sans font-semibold text-[16px] text-white">Answered</h2>
            </div>
            <div className="space-y-4">
              {answered.map((item) => {
                const cat = categoryConfig[item.category];
                return (
                  <div key={item.id} className="card p-5 border-success/10">
                    <div className="flex items-start gap-4">
                      <button
                        onClick={() => upvote(item.id)}
                        className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-all flex-shrink-0 ${
                          voted.has(item.id) ? "border-accent/40 bg-accent/5 text-accent" : "border-[rgba(255,255,255,0.08)] text-muted hover:text-accent hover:border-accent/30"
                        }`}
                      >
                        <ThumbsUp size={12} />
                        <span className="text-[10px] font-mono">{item.votes}</span>
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="badge text-[10px]" style={{ color: cat.color, background: `${cat.color}15`, borderColor: `${cat.color}30` }}>{cat.label}</span>
                          <span className="text-[11px] font-mono text-muted">{item.author}</span>
                          <span className="text-[11px] font-mono text-muted ml-auto">{item.date}</span>
                        </div>
                        <p className="text-[14px] font-semibold text-white mb-3">{item.question}</p>
                        {item.answer && (
                          <div className="p-3 bg-elevated rounded-lg border border-[rgba(255,255,255,0.06)]">
                            <p className="section-label mb-2 text-success/70">Answer</p>
                            <p className="text-[13px] text-secondary font-inter leading-relaxed">{item.answer}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Pending */}
        {pending.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-5">
              <Clock size={14} className="text-muted" />
              <h2 className="font-sans font-semibold text-[16px] text-white">Pending</h2>
            </div>
            <div className="space-y-3">
              {pending.map((item) => {
                const cat = categoryConfig[item.category];
                return (
                  <div key={item.id} className="card p-5 flex items-start gap-4">
                    <button
                      onClick={() => upvote(item.id)}
                      className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-all flex-shrink-0 ${
                        voted.has(item.id) ? "border-accent/40 bg-accent/5 text-accent" : "border-[rgba(255,255,255,0.08)] text-muted hover:text-accent hover:border-accent/30"
                      }`}
                    >
                      <ThumbsUp size={12} />
                      <span className="text-[10px] font-mono">{item.votes}</span>
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="badge text-[10px]" style={{ color: cat.color, background: `${cat.color}15`, borderColor: `${cat.color}30` }}>{cat.label}</span>
                        <span className="text-[11px] font-mono text-muted">{item.author || "Anonymous"}</span>
                      </div>
                      <p className="text-[14px] text-white/90 font-inter">{item.question}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
