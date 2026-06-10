"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

const interests = ["AI", "Startups", "Freelancing", "Products", "All"];

export function JoinJourneySection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("All");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("interest", interest);

      const { joinMissionAction } = await import("@/app/actions");
      const result = await joinMissionAction(formData);

      if (result.error) {
        console.error(result.error);
        alert(result.error);
        return;
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Failed to join. Please try again.");
    }
  };

  return (
    <section id="join" className="py-24 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-xl mx-auto">
          <p className="section-label mb-3 text-center">Join the Journey</p>
          <h2 className="font-sans font-bold text-3xl md:text-4xl text-white mb-3 text-center">Stay close to the build</h2>
          <p className="text-secondary font-inter text-[14px] leading-relaxed mb-10 text-center">
            Monthly updates on what shipped, what failed, and what I'm learning. No noise.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block section-label mb-2">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="w-full bg-surface border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2.5 text-[13px] text-white placeholder:text-muted focus:outline-none focus:border-accent/40 transition-colors font-inter"
                  />
                </div>
                <div>
                  <label className="block section-label mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    required
                    className="w-full bg-surface border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2.5 text-[13px] text-white placeholder:text-muted focus:outline-none focus:border-accent/40 transition-colors font-inter"
                  />
                </div>
              </div>

              <div>
                <label className="block section-label mb-3">Interested in</label>
                <div className="flex flex-wrap gap-2">
                  {interests.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setInterest(item)}
                      className={`px-3 py-1.5 text-[12px] font-mono rounded-md border transition-all ${
                        interest === item
                          ? "bg-accent/10 border-accent/40 text-accent"
                          : "bg-surface border-[rgba(255,255,255,0.08)] text-secondary hover:border-[rgba(255,255,255,0.15)]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-accent hover:bg-accent-hover text-white text-[13px] font-medium rounded-lg transition-colors"
              >
                <Send size={13} />
                Join the Deployment List
              </button>

              <p className="text-[11px] text-muted font-mono text-center">No spam. Unsubscribe anytime.</p>
            </form>
          ) : (
            <div className="p-8 bg-surface border border-success/20 rounded-xl text-center">
              <CheckCircle size={28} className="text-success mx-auto mb-4" />
              <h3 className="font-sans font-bold text-lg text-white mb-2">Welcome to the deployment list.</h3>
              <p className="text-secondary font-inter text-[13px]">You'll hear from me when something ships, fails, or launches. Stay close.</p>
              <div className="mt-4 text-[11px] font-mono text-muted">$ echo "subscriber added" | deploy --list</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
