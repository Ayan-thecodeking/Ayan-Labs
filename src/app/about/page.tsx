import Link from "next/link";
import { Code2, Rocket, BookOpen, Target, Cpu, GitBranch, Zap, ArrowRight } from "lucide-react";

const focuses = [
  "AI Agents",
  "Multi-Agent Systems",
  "Automation Workflows",
  "Full-Stack Product Development",
  "Generative AI Applications",
  "Startup & Product Building",
];

const roles = [
  { icon: <Cpu size={14} />,      label: "AI Engineer",              color: "#7C3AED" },
  { icon: <Code2 size={14} />,    label: "Full-Stack Developer",      color: "#10B981" },
  { icon: <GitBranch size={14} />, label: "Builder of AI Agents",    color: "#F59E0B" },
  { icon: <Zap size={14} />,      label: "Automation Architect",      color: "#8B5CF6" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16">
          <p className="section-label mb-3">About</p>
          <h1 className="font-sans font-bold text-4xl md:text-5xl text-white mb-6 leading-tight">
            Full-Stack Developer<br /><span className="text-accent">& AI Engineer.</span>
          </h1>
          {/* Role badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {roles.map((r) => (
              <span key={r.label} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-mono border"
                style={{ color: r.color, background: `${r.color}12`, borderColor: `${r.color}25` }}>
                {r.icon}{r.label}
              </span>
            ))}
          </div>
        </div>

        {/* Bio + Photo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          <div className="flex flex-col items-center gap-4">
            <div className="w-36 h-36 rounded-2xl bg-surface border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-5xl">
              👨‍💻
            </div>
            <div className="text-center">
              <div className="font-sans font-bold text-[15px] text-white">Ayan</div>
              <div className="text-[12px] font-mono text-muted mt-0.5">@ayan_deployed</div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="live-dot" />
              <span className="text-[11px] font-mono text-secondary">Building · Day 64</span>
            </div>
            <Link href="/connect" className="inline-flex items-center gap-1.5 text-[12px] font-mono text-accent hover:text-accent-hover transition-colors">
              Connect <ArrowRight size={11} />
            </Link>
          </div>

          <div className="md:col-span-2 space-y-4">
            <p className="text-secondary font-inter leading-relaxed text-[14px]">
              I&apos;m a Full-Stack Developer and AI Engineer passionate about building intelligent systems, AI agents, automation workflows, and scalable digital products.
            </p>
            <p className="text-secondary font-inter leading-relaxed text-[14px]">
              My work combines software engineering, agentic AI architectures, workflow automation, and product development to transform ideas into practical solutions.
            </p>
            <p className="text-secondary font-inter leading-relaxed text-[14px]">
              From AI-powered assistants and debugging systems to planning engines and autonomous workflows — I create products that help people move faster, think better, and build smarter.
            </p>

            {/* Currently focused on */}
            <div className="pt-4">
              <p className="section-label mb-3">Currently Focused On</p>
              <div className="flex flex-wrap gap-2">
                {focuses.map((f) => (
                  <span key={f} className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-surface border border-[rgba(255,255,255,0.08)] text-secondary">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {[
            { icon: <Rocket size={15} className="text-accent" />,         title: "Why I'm Building",   content: "Financial freedom. Creative ownership. Building AI products that solve real problems — not just building for others forever." },
            { icon: <BookOpen size={15} className="text-success" />,      title: "What I'm Learning",  content: "Distribution > product. Validate before building. Ship ugly. Learn fast. Agentic AI changes everything about how software is built." },
            { icon: <Target size={15} className="text-warning" />,        title: "What Success Means", content: "₹1L MRR from products I built. Working on my own terms. A community of 1000+ builders who are growing together." },
            { icon: <Code2 size={15} className="text-accent-hover" />,    title: "The Stack",          content: "Next.js · TypeScript · Tailwind · Supabase · OpenAI API · LangChain · n8n · Framer Motion · Vercel." },
          ].map((item) => (
            <div key={item.title} className="card p-5">
              <div className="flex items-center gap-2 mb-3">
                {item.icon}
                <span className="font-sans font-semibold text-[14px] text-white">{item.title}</span>
              </div>
              <p className="text-secondary text-[13px] font-inter leading-relaxed">{item.content}</p>
            </div>
          ))}
        </div>

        {/* Terminal */}
        <div className="bg-[#030303] border border-[rgba(255,255,255,0.08)] rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(255,255,255,0.06)] bg-[#070707]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <div className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <span className="text-[11px] font-mono text-muted mx-auto">ayan ~ whoami</span>
          </div>
          <div className="p-6 font-mono text-[13px] space-y-2">
            <div><span className="text-accent">$</span> <span className="text-white">whoami</span></div>
            <div className="text-secondary">Full-Stack Developer · AI Engineer · Builder of AI Agents</div>
            <div className="mt-2"><span className="text-accent">$</span> <span className="text-white">cat ./goals.txt</span></div>
            <div className="text-secondary leading-relaxed">
              - Build intelligent AI products publicly<br />
              - Hit ₹1L MRR from AI tools<br />
              - Grow a community of 1000+ builders<br />
              - Document everything — wins and failures<br />
              - Help developers build with AI faster
            </div>
            <div className="mt-2"><span className="text-accent">$</span> <span className="text-white">echo $CURRENT_STACK</span></div>
            <div className="text-secondary">Next.js · TypeScript · OpenAI · LangChain · Supabase · n8n</div>
            <div className="mt-2"><span className="text-accent">$</span> <span className="text-white">echo $STATUS</span></div>
            <div className="text-success">building AI agents in public 🤖 · day 64 · no days off</div>
            <div className="flex items-center gap-1 mt-2">
              <span className="text-accent">$</span>
              <span className="cursor" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
