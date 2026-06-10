"use client";

import { useState, useEffect } from "react";
import { Lock, Plus, RefreshCw, FileText, TrendingUp, AlertCircle, Users, Download, Check, Eye, EyeOff, Star } from "lucide-react";
import { supabase } from "@/lib/supabase/client";

const ADMIN_PASSWORD = "deploy2024";

const tabs = [
  { id: "project", label: "Add Project",      icon: <Plus size={13} /> },
  { id: "log",     label: "Add Build Log",    icon: <FileText size={13} /> },
  { id: "revenue", label: "Update Revenue",   icon: <TrendingUp size={13} /> },
  { id: "status",  label: "Update Status",    icon: <RefreshCw size={13} /> },
  { id: "builder", label: "Builder Hub",      icon: <Users size={13} /> },
];

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [tab, setTab] = useState("project");

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) setAuthed(true);
    else setErr("Incorrect password.");
  };

  if (!authed) {
    return (
      <div className="min-h-screen pt-24 pb-24 flex items-center justify-center">
        <div className="w-full max-w-sm">
          <div className="card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                <Lock size={14} className="text-accent" />
              </div>
              <span className="font-sans font-bold text-[15px] text-white">Admin Access</span>
            </div>
            <form onSubmit={login} className="space-y-4">
              <div>
                <label className="block section-label mb-2">Password</label>
                <input
                  type="password"
                  value={pw}
                  onChange={(e) => { setPw(e.target.value); setErr(""); }}
                  className="w-full bg-bg border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2.5 text-[13px] text-white font-mono focus:outline-none focus:border-accent/40 transition-colors"
                  placeholder="••••••••"
                />
              </div>
              {err && (
                <div className="flex items-center gap-2 text-[12px] text-danger">
                  <AlertCircle size={12} />{err}
                </div>
              )}
              <button type="submit" className="w-full py-2.5 bg-accent hover:bg-accent-hover text-white text-[13px] font-medium rounded-lg transition-colors">
                Access Admin
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="section-label mb-2">Admin</p>
            <h1 className="font-sans font-bold text-3xl text-white">Studio Admin</h1>
          </div>
          <button onClick={() => setAuthed(false)} className="text-[12px] font-mono text-muted hover:text-white transition-colors">
            Logout
          </button>
        </div>

        <div className="card p-4 mb-8 border-accent/20">
          <p className="text-[12px] font-mono text-secondary">
            <span className="text-accent/60">// </span>
            This UI is a scaffold. Edit <code className="text-white/70">/src/data/index.ts</code> directly to update content.
            Connect to Supabase for a real database in production.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-[12px] font-mono rounded-lg border transition-all ${
                tab === t.id
                  ? "bg-accent/10 border-accent/30 text-accent"
                  : "bg-surface border-[rgba(255,255,255,0.08)] text-secondary hover:text-white"
              }`}
            >
              {t.icon}{t.label}
            </button>
          ))}
        </div>

        <div className="card p-8 min-h-[500px]">
          {tab === "builder" ? <BuilderAdminTab /> : (
            <>
              {tab === "project" && (
                <FormSection title="New Project" fields={[
                  { key: "name",      label: "Project Name", placeholder: "GlowUp AI" },
                  { key: "tagline",   label: "Tagline",      placeholder: "One-line description" },
                  { key: "desc",      label: "Description",  placeholder: "Full description" },
                  { key: "startDate", label: "Start Date",   placeholder: "YYYY-MM-DD" },
                ]}>
                  <div>
                    <label className="block section-label mb-2">Stage</label>
                    <select className="w-full bg-bg border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2.5 text-[13px] text-white focus:outline-none focus:border-accent/40 font-mono">
                      {["idea","validation","building","launched","paused","archived"].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </FormSection>
              )}
              {tab === "log" && (
                <FormSection title="New Build Log" fields={[
                  { key: "day",   label: "Day Number", placeholder: "14" },
                  { key: "title", label: "Title",      placeholder: "What happened today?" },
                  { key: "date",  label: "Date",        placeholder: "YYYY-MM-DD" },
                ]}>
                  <div>
                    <label className="block section-label mb-2">Content</label>
                    <textarea rows={4} placeholder="Raw notes from today's build session..." className="w-full bg-bg border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2.5 text-[13px] text-white placeholder:text-muted focus:outline-none focus:border-accent/40 transition-colors font-inter resize-none" />
                  </div>
                </FormSection>
              )}
              {tab === "revenue" && (
                <FormSection title="Update Revenue Metrics" fields={[
                  { key: "mrr",       label: "MRR (₹)",          placeholder: "0" },
                  { key: "revenue",   label: "Total Revenue (₹)", placeholder: "0" },
                  { key: "users",     label: "Total Users",       placeholder: "0" },
                  { key: "waitlist",  label: "Waitlist Size",     placeholder: "0" },
                  { key: "shipped",   label: "Projects Shipped",  placeholder: "0" },
                ]} />
              )}
              {tab === "status" && (
                <FormSection title="Update Mission Status" fields={[
                  { key: "focus", label: "Current Focus",    placeholder: "GlowUp AI" },
                  { key: "goal",  label: "Current Goal",     placeholder: "First 100 Users" },
                  { key: "days",  label: "Days Building",     placeholder: "64" },
                ]} />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function FormSection({ title, fields, children }: any) {
  return (
    <div className="space-y-4 max-w-2xl">
      <h2 className="font-sans font-semibold text-[16px] text-white mb-5">{title}</h2>
      {fields.map((f: any) => (
        <div key={f.key}>
          <label className="block section-label mb-2">{f.label}</label>
          <input type="text" placeholder={f.placeholder} className="w-full bg-bg border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2.5 text-[13px] text-white placeholder:text-muted focus:outline-none focus:border-accent/40 transition-colors font-inter" />
        </div>
      ))}
      {children}
      <button className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white text-[13px] font-medium rounded-lg transition-colors mt-2">
        Save Changes
      </button>
    </div>
  );
}

function BuilderAdminTab() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [stageFilter, setStageFilter] = useState("All");

  useEffect(() => {
    fetchSubmissions();
  }, []);

  async function fetchSubmissions() {
    setLoading(true);
    const { data } = await supabase.from('builder_submissions').select('*').order('created_at', { ascending: false });
    if (data) setSubmissions(data);
    setLoading(false);
  }

  async function toggleField(id: string, field: 'is_public' | 'is_featured', currentVal: boolean) {
    await supabase.from('builder_submissions').update({ [field]: !currentVal }).eq('id', id);
    setSubmissions(submissions.map(s => s.id === id ? { ...s, [field]: !currentVal } : s));
  }

  function exportCSV() {
    const headers = ["full_name", "role", "project_name", "stage", "email", "is_public", "is_featured", "created_at"];
    let csv = headers.join(",") + "\n";
    submissions.forEach(s => {
      csv += headers.map(h => `"${(s[h] || '').toString().replace(/"/g, '""')}"`).join(",") + "\n";
    });
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `builder_submissions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  }

  const filtered = submissions.filter(s => {
    if (roleFilter !== "All" && s.role !== roleFilter) return false;
    if (stageFilter !== "All" && s.stage !== stageFilter) return false;
    if (search && !s.full_name.toLowerCase().includes(search.toLowerCase()) && !s.project_name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  if (loading) return <div className="text-muted text-sm font-mono animate-pulse">Loading submissions...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <h2 className="font-sans font-semibold text-[16px] text-white">Builder Hub Moderation</h2>
        <button onClick={exportCSV} className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-[12px] font-mono rounded-lg transition-colors border border-white/10">
          <Download size={14} /> Export CSV
        </button>
      </div>

      <div className="flex flex-wrap gap-4 p-4 bg-white/[0.02] border border-white/[0.04] rounded-xl">
        <input 
          type="text" 
          placeholder="Search by name or project..." 
          value={search} 
          onChange={e => setSearch(e.target.value)}
          className="flex-1 min-w-[200px] bg-bg border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2 text-[13px] text-white focus:border-accent/40"
        />
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="bg-bg border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2 text-[13px] text-white">
          <option value="All">All Roles</option>
          {Array.from(new Set(submissions.map(s => s.role))).map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <select value={stageFilter} onChange={e => setStageFilter(e.target.value)} className="bg-bg border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-2 text-[13px] text-white">
          <option value="All">All Stages</option>
          {Array.from(new Set(submissions.map(s => s.stage))).map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/[0.06] text-[11px] font-mono text-muted uppercase tracking-wider">
              <th className="py-3 px-4">Builder</th>
              <th className="py-3 px-4">Project</th>
              <th className="py-3 px-4">Stage</th>
              <th className="py-3 px-4">Contact</th>
              <th className="py-3 px-4 text-center">Visibility</th>
              <th className="py-3 px-4 text-center">Featured</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="py-8 text-center text-muted text-[13px]">No submissions found.</td></tr>
            ) : filtered.map(s => (
              <tr key={s.id} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                <td className="py-3 px-4">
                  <div className="text-[13px] font-medium text-white">{s.full_name}</div>
                  <div className="text-[11px] text-muted">{s.role}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-[13px] text-white">{s.project_name}</div>
                  <div className="text-[11px] text-muted truncate max-w-[150px]">{s.tagline}</div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-[10px] font-mono px-2 py-0.5 bg-white/5 border border-white/10 rounded">{s.stage}</span>
                </td>
                <td className="py-3 px-4">
                  <div className="text-[12px] text-secondary">{s.email || "No email"}</div>
                </td>
                <td className="py-3 px-4 text-center">
                  <button onClick={() => toggleField(s.id, 'is_public', s.is_public)} className={`p-1.5 rounded-md ${s.is_public ? 'text-success bg-success/10' : 'text-muted bg-white/5'} hover:bg-white/10 transition-colors`}>
                    {s.is_public ? <Eye size={14} /> : <EyeOff size={14} />}
                  </button>
                </td>
                <td className="py-3 px-4 text-center">
                  <button onClick={() => toggleField(s.id, 'is_featured', s.is_featured)} className={`p-1.5 rounded-md ${s.is_featured ? 'text-warning bg-warning/10' : 'text-muted bg-white/5'} hover:bg-white/10 transition-colors`}>
                    <Star size={14} className={s.is_featured ? "fill-warning" : ""} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
