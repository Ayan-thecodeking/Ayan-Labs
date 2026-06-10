import Link from "next/link";
import { Mail, Linkedin, Instagram, ArrowUpRight } from "lucide-react";

const socials = [
  {
    platform: "LinkedIn",
    handle: "Ayan",
    url: "https://linkedin.com/in/your-handle",
    icon: <Linkedin size={20} />,
    color: "#0A66C2",
    desc: "Professional updates & AI insights",
  },
  {
    platform: "Email",
    handle: "hello@ayandeployed.com",
    url: "mailto:hello@ayandeployed.com",
    icon: <Mail size={20} />,
    color: "#7C3AED",
    desc: "For collaborations & consulting",
  },
  {
    platform: "Instagram",
    handle: "@ayan.deployed",
    url: "https://instagram.com/ayan.deployed",
    icon: <Instagram size={20} />,
    color: "#E1306C",
    desc: "Behind-the-scenes build journey",
  },
];

export function ConnectSection() {
  return (
    <section id="connect" className="py-24 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="section-label mb-3">Connect</p>
            <h2 className="font-sans font-bold text-3xl md:text-4xl text-white mb-4 leading-tight">
              Let&apos;s build something<br />
              <span className="text-accent">meaningful together.</span>
            </h2>
            <p className="text-secondary font-inter text-[14px] leading-relaxed mb-6 max-w-md">
              Feel free to reach out regarding collaborations, AI products, startups, consulting, automation systems, or community initiatives.
            </p>
            <div className="flex flex-wrap gap-2">
              {["AI Products", "Startups", "Consulting", "Automation", "Collaboration"].map((tag) => (
                <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-surface border border-[rgba(255,255,255,0.08)] text-muted">{tag}</span>
              ))}
            </div>
          </div>

          {/* Right — Social cards */}
          <div className="flex flex-col gap-3">
            {socials.map((s) => (
              <Link
                key={s.platform}
                href={s.url}
                target={s.platform !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-5 p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-surface hover:border-[rgba(255,255,255,0.12)] hover:bg-elevated transition-all duration-200"
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 duration-200"
                  style={{ background: `${s.color}18`, border: `1px solid ${s.color}30`, color: s.color }}
                >
                  {s.icon}
                </div>

                {/* Text */}
                <div className="flex-1">
                  <div className="font-sans font-semibold text-[14px] text-white mb-0.5">{s.platform}</div>
                  <div className="text-[12px] font-mono text-secondary">{s.handle}</div>
                  <div className="text-[12px] text-muted font-inter mt-0.5">{s.desc}</div>
                </div>

                {/* Arrow */}
                <ArrowUpRight
                  size={16}
                  className="text-muted group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 flex-shrink-0"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
