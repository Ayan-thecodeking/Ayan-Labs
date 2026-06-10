"use client";

import { useState } from "react";
import { X, Check } from "lucide-react";
import { supabase } from "@/lib/supabase/client";

const roles = ["Founder", "Developer", "AI Engineer", "Designer", "Student", "Creator", "Other"];
const stages = ["Idea", "Planning", "MVP", "Building", "Beta", "Launched"];
const lookingForOptions = ["Co-Founder", "Developer", "AI Engineer", "Designer", "Feedback", "Test Users", "Mentor", "Investors", "General Guidance"];

interface SubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SubmissionModal({ isOpen, onClose }: SubmissionModalProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    full_name: "",
    role: roles[0],
    project_name: "",
    tagline: "",
    description: "",
    stage: stages[0],
    website_url: "",
    github_url: "",
    demo_url: "",
    looking_for: [] as string[],
    email: "",
    linkedin: "",
    twitter: "",
    instagram: "",
    discord: "",
    is_public: false
  });

  if (!isOpen) return null;

  const handleToggleLookingFor = (option: string) => {
    setFormData(prev => ({
      ...prev,
      looking_for: prev.looking_for.includes(option)
        ? prev.looking_for.filter(i => i !== option)
        : [...prev.looking_for, option]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: dbError } = await supabase
        .from('builder_submissions')
        .insert([formData]);

      if (dbError) throw dbError;
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setSuccess(false);
    setStep(1);
    setFormData({
      full_name: "", role: roles[0], project_name: "", tagline: "", description: "", stage: stages[0],
      website_url: "", github_url: "", demo_url: "", looking_for: [],
      email: "", linkedin: "", twitter: "", instagram: "", discord: "", is_public: false
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={resetAndClose} />
      
      <div className="relative bg-[#0A0A0A] border border-white/[0.08] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl">
        <div className="sticky top-0 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/[0.06] p-4 px-6 flex justify-between items-center z-10">
          <h2 className="font-sans font-bold text-lg text-white">Share Your Project</h2>
          <button onClick={resetAndClose} className="p-2 text-muted hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-6">
          {success ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-success/10 border border-success/20 text-success rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={32} />
              </div>
              <h3 className="font-bold text-2xl text-white mb-2">Submission Received!</h3>
              <p className="text-secondary mb-8">Your project is now in the Builder Hub. Our team will review it shortly.</p>
              <button onClick={resetAndClose} className="px-6 py-2.5 bg-white text-black font-bold rounded-lg hover:scale-105 transition-transform">
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {error && (
                <div className="p-4 bg-danger/10 border border-danger/20 text-danger rounded-xl text-sm font-medium">
                  {error}
                </div>
              )}

              {/* Basic Info */}
              <div className="space-y-4">
                <h3 className="text-[14px] font-mono text-accent uppercase tracking-wider mb-2">1. Basic Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-mono text-secondary mb-1">Full Name *</label>
                    <input required value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-mono text-secondary mb-1">Role *</label>
                    <select required value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all appearance-none">
                      {roles.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                <h3 className="text-[14px] font-mono text-accent uppercase tracking-wider mb-2">2. Project Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-[12px] font-mono text-secondary mb-1">Project Name *</label>
                    <input required value={formData.project_name} onChange={e => setFormData({...formData, project_name: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[12px] font-mono text-secondary mb-1">One-line Tagline *</label>
                    <input required value={formData.tagline} onChange={e => setFormData({...formData, tagline: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[12px] font-mono text-secondary mb-1">Description *</label>
                    <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[12px] font-mono text-secondary mb-1">Current Stage *</label>
                    <select required value={formData.stage} onChange={e => setFormData({...formData, stage: e.target.value})} className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all appearance-none">
                      {stages.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                <h3 className="text-[14px] font-mono text-accent uppercase tracking-wider mb-2">3. Links (Optional)</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[12px] font-mono text-secondary mb-1">Website URL</label>
                    <input value={formData.website_url} onChange={e => setFormData({...formData, website_url: e.target.value})} type="url" placeholder="https://" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-mono text-secondary mb-1">GitHub URL</label>
                    <input value={formData.github_url} onChange={e => setFormData({...formData, github_url: e.target.value})} type="url" placeholder="https://" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-mono text-secondary mb-1">Demo URL</label>
                    <input value={formData.demo_url} onChange={e => setFormData({...formData, demo_url: e.target.value})} type="url" placeholder="https://" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all" />
                  </div>
                </div>
              </div>

              {/* Looking For */}
              <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                <h3 className="text-[14px] font-mono text-accent uppercase tracking-wider mb-2">4. Looking For</h3>
                <div className="flex flex-wrap gap-2">
                  {lookingForOptions.map(option => {
                    const isSelected = formData.looking_for.includes(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleToggleLookingFor(option)}
                        className={`px-3 py-1.5 text-[12px] font-mono rounded-lg border transition-all ${
                          isSelected 
                            ? "bg-accent/20 border-accent/50 text-accent" 
                            : "bg-white/5 border-white/10 text-secondary hover:bg-white/10"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                <h3 className="text-[14px] font-mono text-accent uppercase tracking-wider mb-2">5. Contact Info (Optional)</h3>
                <p className="text-[12px] text-muted mb-4">Contact info will never be displayed publicly unless you explicitly mark this submission as public below.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-mono text-secondary mb-1">Email</label>
                    <input value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-mono text-secondary mb-1">X/Twitter</label>
                    <input value={formData.twitter} onChange={e => setFormData({...formData, twitter: e.target.value})} type="text" placeholder="@username" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-mono text-secondary mb-1">LinkedIn URL</label>
                    <input value={formData.linkedin} onChange={e => setFormData({...formData, linkedin: e.target.value})} type="url" placeholder="https://" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-mono text-secondary mb-1">Discord</label>
                    <input value={formData.discord} onChange={e => setFormData({...formData, discord: e.target.value})} type="text" placeholder="username#1234" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-[14px] focus:outline-none focus:border-accent/50 transition-all" />
                  </div>
                </div>
              </div>

              {/* Visibility */}
              <div className="pt-4 border-t border-white/[0.06]">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded border ${formData.is_public ? 'bg-accent border-accent' : 'bg-black border-white/20 group-hover:border-white/40'} flex items-center justify-center transition-all`}>
                    {formData.is_public && <Check size={14} className="text-white" />}
                  </div>
                  <div>
                    <div className="text-[14px] font-medium text-white mb-1">Make my submission publicly visible</div>
                    <div className="text-[12px] text-muted leading-relaxed">
                      If checked, your project will appear in the Builder Showcase for the community to see. Private contact details will remain hidden.
                    </div>
                  </div>
                  <input type="checkbox" className="hidden" checked={formData.is_public} onChange={e => setFormData({...formData, is_public: e.target.checked})} />
                </label>
              </div>

              {/* Submit */}
              <div className="pt-8 sticky bottom-0 bg-[#0A0A0A]/90 backdrop-blur-md pb-4">
                <button type="submit" disabled={loading} className="w-full py-3.5 bg-accent hover:bg-accent-hover disabled:bg-accent/50 disabled:cursor-not-allowed text-white text-[14px] font-bold rounded-xl transition-all flex items-center justify-center gap-2">
                  {loading ? "Submitting..." : "Submit Project"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
