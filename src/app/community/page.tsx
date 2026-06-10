import Link from "next/link";
import { Users, MessageSquare, Lightbulb, Rocket, GitBranch, Lock, CheckCircle, ArrowRight } from "lucide-react";

const benefits = [
  { icon: <Rocket size={16} />,        text: "Early product access",           desc: "Be the first to try new AI tools before public launch",    color: "#7C3AED" },
  { icon: <MessageSquare size={16} />, text: "Startup & AI discussions",       desc: "Deep dives on building AI products, startups, and growth", color: "#10B981" },
  { icon: <Users size={16} />,         text: "Builder networking",             desc: "Connect with developers, founders, and creators like you", color: "#F59E0B" },
  { icon: <GitBranch size={16} />,     text: "Project updates",                desc: "Stay updated as new features ship and products launch",    color: "#8B5CF6" },
  { icon: <Lightbulb size={16} />,     text: "Collaboration opportunities",    desc: "Find co-founders, teammates, or beta testers",             color: "#EF4444" },
  { icon: <Lock size={16} />,          text: "Exclusive community content",    desc: "Resources, templates, and insights only for members",      color: "#06B6D4" },
];

export default function CommunityPage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-[11px] font-mono text-accent mb-6">
            <Users size={11} />
            Growing community of builders
          </div>
          <h1 className="font-sans font-bold text-4xl md:text-5xl text-white mb-4">
            Join the Builder Community
          </h1>
          <p className="text-secondary font-inter text-[15px] leading-relaxed max-w-2xl mx-auto">
            A growing community of developers, founders, creators, and AI enthusiasts building the future with technology.
            Share ideas, collaborate on projects, and stay updated on everything being built.
          </p>
        </div>

        {/* Join cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {/* Discord */}
          <div className="relative overflow-hidden rounded-2xl border border-[rgba(88,101,242,0.25)] bg-surface p-8 hover:border-[rgba(88,101,242,0.4)] transition-all group">
            <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-[60px] opacity-20" style={{ background: "#5865F2" }} />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: "#5865F220", border: "1px solid #5865F230" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#5865F2">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.033.054a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              </div>
              <h3 className="font-sans font-bold text-xl text-white mb-2">Discord Community</h3>
              <p className="text-secondary text-[13px] font-inter leading-relaxed mb-6">
                Real-time conversations, voice rooms, dedicated channels for AI, startups, projects, and collaboration.
                The main hub for builders.
              </p>
              <Link href="https://discord.gg/e9rjVSXec" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-medium text-white group-hover:opacity-90 transition-all"
                style={{ background: "#5865F2" }}>
                Join Discord <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="relative overflow-hidden rounded-2xl border border-[rgba(37,211,102,0.2)] bg-surface p-8 hover:border-[rgba(37,211,102,0.35)] transition-all group">
            <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-[60px] opacity-15" style={{ background: "#25D366" }} />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: "#25D36620", border: "1px solid #25D36630" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
              </div>
              <h3 className="font-sans font-bold text-xl text-white mb-2">WhatsApp Community</h3>
              <p className="text-secondary text-[13px] font-inter leading-relaxed mb-6">
                Quick updates, product launches, and a more casual space to share what you&apos;re building.
                Great for mobile-first builders.
              </p>
              <Link href="https://chat.whatsapp.com/EGM3Sodus9W3Q9CavBKhiM" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-medium text-white transition-all"
                style={{ background: "#25D366" }}>
                Join WhatsApp <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* Benefits grid */}
        <div className="mb-16">
          <h2 className="font-sans font-bold text-2xl text-white mb-8 text-center">What You Get</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((b) => (
              <div key={b.text} className="card p-5 group hover:border-[rgba(255,255,255,0.1)] transition-colors">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-105 duration-200" style={{ background: `${b.color}18`, color: b.color, border: `1px solid ${b.color}25` }}>
                  {b.icon}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-sans font-semibold text-[14px] text-white">{b.text}</h3>
                  <CheckCircle size={12} style={{ color: b.color }} />
                </div>
                <p className="text-secondary text-[12px] font-inter leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center card p-10 rounded-2xl border-accent/15">
          <h2 className="font-sans font-bold text-2xl text-white mb-3">Ready to build together?</h2>
          <p className="text-secondary font-inter text-[14px] mb-6">The community is free. Always.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="https://discord.gg/e9rjVSXec" target="_blank" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-[13px] font-medium text-white" style={{ background: "#5865F2" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.033.054a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
              Join Discord
            </Link>
            <Link href="https://chat.whatsapp.com/EGM3Sodus9W3Q9CavBKhiM" target="_blank" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-[13px] font-medium text-white" style={{ background: "#25D366" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
              Join WhatsApp
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
