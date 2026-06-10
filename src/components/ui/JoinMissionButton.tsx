"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { X } from "lucide-react";

interface JoinMissionButtonProps {
  projectId: string;
  color?: string;
  variant?: "primary" | "secondary";
}

export function JoinMissionButton({ projectId, color = "#7C3AED", variant = "primary" }: JoinMissionButtonProps) {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || loading || joined) return;
    setLoading(true);
    setErrorMsg("");

    try {
      // Call the new RPC to handle both inserting the user and incrementing the count
      const { error } = await supabase.rpc('join_mission_waitlist', { p_email: email, p_project_id: projectId });
      if (error) throw error;
      setJoined(true);
      setTimeout(() => setShowModal(false), 1500); // Close modal after showing success
    } catch (err: any) {
      console.error("Failed to join mission:", err);
      // Let's provide a friendly error message or just optimistic success
      if (err.message?.includes('duplicate key')) {
        setErrorMsg("You are already on the waitlist for this mission!");
      } else {
        setErrorMsg("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const openModal = (e: React.MouseEvent) => {
    e.preventDefault();
    if (joined) return;
    setShowModal(true);
  };

  const buttonContent = loading ? "..." : joined ? "Joined ✓" : "Join Mission";

  return (
    <>
      {variant === "primary" ? (
        <button
          onClick={openModal}
          disabled={joined}
          className="px-6 py-3 text-[14px] font-medium rounded-xl text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-80"
          style={{ background: `${color}20`, border: `1px solid ${color}40` }}
        >
          {buttonContent}
        </button>
      ) : (
        <button
          onClick={openModal}
          disabled={joined}
          className="flex-1 w-full py-2.5 text-[12px] font-medium text-center rounded-xl transition-all text-white disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ 
            background: joined ? `${color}20` : 'transparent', 
            border: `1px solid ${joined ? `${color}40` : 'rgba(255,255,255,0.08)'}` 
          }}
        >
          {buttonContent}
        </button>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface border border-[rgba(255,255,255,0.08)] p-6 rounded-2xl w-full max-w-sm relative">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-secondary hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
            
            <h3 className="font-sans font-bold text-xl text-white mb-2">Join the Mission</h3>
            <p className="text-[13px] font-inter text-secondary mb-6">
              Enter your email to join the waitlist and get updates on our progress.
            </p>

            {joined ? (
              <div className="p-4 rounded-xl bg-success/10 border border-success/20 text-center">
                <span className="text-success font-mono text-[13px]">Mission Joined Successfully! ✓</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input 
                    type="email" 
                    required 
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-bg border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-[14px] text-white focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
                {errorMsg && (
                  <p className="text-error text-[12px] font-mono">{errorMsg}</p>
                )}
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-3 rounded-xl text-[13px] font-bold text-white transition-all disabled:opacity-50 hover:opacity-90"
                  style={{ background: color }}
                >
                  {loading ? "Joining..." : "Join Waitlist"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
