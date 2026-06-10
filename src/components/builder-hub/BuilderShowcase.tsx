import { supabase } from "@/lib/supabase/client";
import { Github, Globe } from "lucide-react";

export async function BuilderShowcase() {
  const { data: submissions } = await supabase
    .from('builder_submissions')
    .select('*')
    .eq('is_public', true)
    .order('created_at', { ascending: false });

  if (!submissions || submissions.length === 0) {
    return (
      <div className="py-24 text-center border-t border-[rgba(255,255,255,0.06)] max-w-7xl mx-auto px-6">
        <p className="text-muted font-mono text-[13px]">// No public projects yet. Be the first to share yours!</p>
      </div>
    );
  }

  return (
    <section className="py-12 px-6 max-w-7xl mx-auto border-t border-[rgba(255,255,255,0.06)]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {submissions.map((sub) => (
          <div key={sub.id} className="bg-[#0A0A0A] border border-white/[0.06] hover:border-white/[0.15] p-6 rounded-2xl transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/5 group flex flex-col h-full relative overflow-hidden">
            
            {sub.is_featured && (
              <div className="absolute top-0 right-0 px-3 py-1 bg-accent/20 border-b border-l border-accent/20 rounded-bl-xl text-[10px] font-bold text-accent uppercase tracking-widest z-10">
                Featured
              </div>
            )}
            
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="pr-16">
                <h3 className="font-sans font-bold text-xl text-white mb-1 group-hover:text-accent transition-colors">{sub.project_name}</h3>
                <p className="text-[12px] text-secondary font-medium leading-relaxed">{sub.tagline}</p>
              </div>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-muted whitespace-nowrap">
                {sub.stage}
              </span>
            </div>

            <p className="text-[13px] text-secondary font-inter leading-relaxed flex-1 mb-6 relative z-10">
              {sub.description}
            </p>

            <div className="mt-auto space-y-4 relative z-10">
              {/* Looking for */}
              {sub.looking_for && sub.looking_for.length > 0 && (
                <div>
                  <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-2">Looking For</div>
                  <div className="flex flex-wrap gap-1.5">
                    {sub.looking_for.map((tag: string) => (
                      <span key={tag} className="text-[10px] font-mono px-2 py-0.5 bg-accent/10 text-accent rounded border border-accent/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Builder Info & Actions */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-0.5">Built By</div>
                  <div className="text-[13px] font-medium text-white">{sub.full_name} <span className="text-secondary font-normal">({sub.role})</span></div>
                </div>
                <div className="flex gap-2">
                  {sub.github_url && (
                    <a href={sub.github_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-secondary hover:text-white transition-colors">
                      <Github size={14} />
                    </a>
                  )}
                  {sub.website_url && (
                    <a href={sub.website_url} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-secondary hover:text-white transition-colors">
                      <Globe size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
