import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ArrowRight } from "lucide-react";

export async function ProjectsSection() {
  const { data: projects } = await supabase.from('projects').select('*');
  const projectList = projects || [];
  
  return (
    <section id="projects" className="py-24 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="section-label mb-3">Projects</p>
            <h2 className="font-sans font-bold text-3xl text-white">What I'm Building</h2>
            <p className="text-secondary text-sm font-inter mt-2">Every project tracked from idea to revenue, publicly.</p>
          </div>
          <Link href="/projects" className="hidden md:inline-flex items-center gap-1.5 text-[13px] text-secondary hover:text-white transition-colors font-inter">
            All Projects <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projectList.map((p: any) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
}
