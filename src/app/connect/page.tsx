import Link from "next/link";
import { Mail, Linkedin, Instagram, Github, Twitter, ArrowUpRight, Phone } from "lucide-react";

const socials = [
  {
    platform: "LinkedIn",
    handle: "Ayan Gupta",
    url: "https://www.linkedin.com/in/ayan-gupta-924833201/",
    icon: <Linkedin size={22} />,
    color: "#0A66C2",
    desc: "Professional updates, AI insights, product launches, and startup milestones.",
    cta: "Connect on LinkedIn",
  },
  {
    platform: "Email",
    handle: "ayantech111@gmail.com",
    url: "mailto:ayantech111@gmail.com",
    icon: <Mail size={22} />,
    color: "#7C3AED",
    desc: "For collaborations, consulting inquiries, AI product ideas, or startup conversations.",
    cta: "Send an Email",
  },
  {
    platform: "Phone",
    handle: "6376984183",
    url: "tel:6376984183",
    icon: <Phone size={22} />,
    color: "#10B981",
    desc: "For urgent inquiries, collaborations, or quick discussions.",
    cta: "Call Now",
  },
  {
    platform: "Instagram",
    handle: "@ayan.deployed",
    url: "https://instagram.com/ayan.deployed",
    icon: <Instagram size={22} />,
    color: "#E1306C",
    desc: "Behind-the-scenes of the build journey. Raw, unfiltered, real-time progress.",
    cta: "Follow on Instagram",
  },
  {
    platform: "Twitter / X",
    handle: "@ayan_deployed",
    url: "https://twitter.com/ayan_deployed",
    icon: <Twitter size={22} />,
    color: "#1DA1F2",
    desc: "Build logs, experiments, product thoughts, and real-time updates on everything I'm building.",
    cta: "Follow on Twitter",
  },
  {
    platform: "GitHub",
    handle: "Ayan-thecodeking",
    url: "https://github.com/Ayan-thecodeking",
    icon: <Github size={22} />,
    color: "#ffffff",
    desc: "Open source experiments, AI tools, and code from the studio.",
    cta: "View on GitHub",
  },
];

const topics = [
  "AI Product Collaboration",
  "Startup Consulting",
  "Automation & Workflows",
  "Multi-Agent AI Systems",
  "Full-Stack Development",
  "Community Initiatives",
  "Speaking & Podcasts",
  "Technical Partnerships",
];

export default function ConnectPage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="section-label mb-3">Connect</p>
          <h1 className="font-sans font-bold text-4xl md:text-5xl text-white mb-4 leading-tight">
            Let&apos;s build something<br />
            <span className="text-accent">meaningful together.</span>
          </h1>
          <p className="text-secondary font-inter text-[15px] leading-relaxed max-w-xl">
            Feel free to reach out regarding collaborations, AI products, startups, consulting, automation systems, or community initiatives.
          </p>
        </div>

        {/* Topics */}
        <div className="flex flex-wrap gap-2 mb-12">
          {topics.map((t) => (
            <span key={t} className="text-[11px] font-mono px-3 py-1.5 rounded-full bg-surface border border-[rgba(255,255,255,0.08)] text-secondary hover:text-white hover:border-accent/30 transition-colors cursor-default">
              {t}
            </span>
          ))}
        </div>

        {/* Social cards */}
        <div className="space-y-3 mb-16">
          {socials.map((s) => (
            <Link
              key={s.platform}
              href={s.url}
              target={s.platform !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex items-center gap-6 p-6 rounded-xl border border-[rgba(255,255,255,0.06)] bg-surface hover:border-[rgba(255,255,255,0.12)] hover:bg-elevated transition-all duration-200"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 duration-200"
                style={{ background: `${s.color}15`, border: `1px solid ${s.color}25`, color: s.color }}
              >
                {s.icon}
              </div>

              {/* Text */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-sans font-bold text-[16px] text-white">{s.platform}</span>
                  <span className="text-[12px] font-mono text-secondary">{s.handle}</span>
                </div>
                <p className="text-secondary text-[13px] font-inter leading-relaxed">{s.desc}</p>
              </div>

              {/* CTA + Arrow */}
              <div className="hidden md:flex items-center gap-2 flex-shrink-0">
                <span className="text-[12px] font-mono text-muted group-hover:text-white transition-colors">{s.cta}</span>
                <ArrowUpRight size={15} className="text-muted group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
              </div>
            </Link>
          ))}
        </div>

        {/* Community prompt */}
        <div className="card p-8 rounded-2xl text-center border-accent/15">
          <h2 className="font-sans font-bold text-xl text-white mb-2">Prefer a community?</h2>
          <p className="text-secondary font-inter text-[13px] mb-5">Join other builders in Discord or WhatsApp.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/community" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-[13px] font-medium transition-colors">
              Join the Community
            </Link>
            <Link href="#join" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[rgba(255,255,255,0.1)] text-white text-[13px] font-medium hover:bg-white/[0.03] transition-colors">
              Join the Journey
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
