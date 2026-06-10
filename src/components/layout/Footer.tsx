import Link from "next/link";
import { Github, Twitter, Linkedin, Instagram, Mail } from "lucide-react";

const socials = [
  { icon: <Twitter size={14} />, href: "https://twitter.com/ayan_deployed", label: "Twitter" },
  { icon: <Linkedin size={14} />, href: "https://www.linkedin.com/in/ayan-gupta-924833201/", label: "LinkedIn" },
  { icon: <Instagram size={14} />, href: "https://instagram.com/ayan.deployed", label: "Instagram" },
  { icon: <Github size={14} />, href: "https://github.com/Ayan-thecodeking", label: "GitHub" },
  { icon: <Mail size={14} />, href: "mailto:ayantech111@gmail.com", label: "Email" },
];

const footerLinks = [
  { label: "Projects", href: "/projects" },
  { label: "Build Logs", href: "/build-logs" },
  { label: "Experiments", href: "/experiments" },
  // { label: "Roadmap",    href: "/roadmap"    },
  { label: "Builder Hub", href: "/builder-hub" },
  { label: "Changelog", href: "/changelog" },
  { label: "Ask Ayan", href: "/ask-ayan" },
  { label: "Community", href: "/community" },
  { label: "Revenue", href: "/revenue" },
  { label: "About", href: "/about" },
];

export function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.06)] pt-12 pb-8 mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="live-dot" />
              <span className="font-mono text-xs font-bold tracking-widest text-white/80 uppercase">Ayan, Deployed</span>
            </div>
            <p className="text-secondary text-[12px] font-inter leading-relaxed mb-4 max-w-xs">
              Full-Stack Developer · AI Engineer · Builder of AI Agents.
              Building intelligent products publicly and documenting everything.
            </p>

            {/* Connect CTA */}
            <div className="p-4 rounded-xl bg-surface border border-[rgba(255,255,255,0.06)] mb-4">
              <p className="text-[11px] font-mono text-accent mb-2">Let&apos;s build something meaningful together.</p>
              <Link href="mailto:ayantech111@gmail.com" className="text-[12px] text-secondary hover:text-white transition-colors font-inter">
                ayantech111@gmail.com
              </Link>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target={s.label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-secondary hover:text-white hover:bg-white/[0.06] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)] transition-all duration-200"
                >
                  {s.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <p className="section-label mb-4">Navigate</p>
              <div className="flex flex-col gap-2">
                {footerLinks.slice(0, 5).map((l) => (
                  <Link key={l.href} href={l.href} className="text-[13px] text-secondary hover:text-white transition-colors font-inter">{l.label}</Link>
                ))}
              </div>
            </div>
            <div>
              <p className="section-label mb-4">More</p>
              <div className="flex flex-col gap-2">
                {footerLinks.slice(5).map((l) => (
                  <Link key={l.href} href={l.href} className="text-[13px] text-secondary hover:text-white transition-colors font-inter">{l.label}</Link>
                ))}
              </div>
            </div>
            <div>
              <p className="section-label mb-4">Community</p>
              <div className="flex flex-col gap-2">
                <Link href="https://discord.gg/e9rjVSXec" target="_blank" className="text-[13px] text-secondary hover:text-white transition-colors font-inter flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm inline-block" style={{ background: "#5865F2" }} />Discord
                </Link>
                <Link href="https://chat.whatsapp.com/EGM3Sodus9W3Q9CavBKhiM" target="_blank" className="text-[13px] text-secondary hover:text-white transition-colors font-inter flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm inline-block" style={{ background: "#25D366" }} />WhatsApp
                </Link>
                <Link href="https://www.linkedin.com/in/ayan-gupta-924833201/" target="_blank" className="text-[13px] text-secondary hover:text-white transition-colors font-inter flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm inline-block" style={{ background: "#0A66C2" }} />LinkedIn
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[rgba(255,255,255,0.06)] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="live-dot" style={{ width: "5px", height: "5px" }} />
            <span className="text-[11px] font-mono text-muted">All systems operational</span>
          </div>
          <p className="text-[11px] font-mono text-muted">© 2024 Ayan, Deployed. Building in public.</p>
          <p className="text-[11px] font-mono text-muted">Last updated: {new Date().toLocaleDateString("en-IN")}</p>
        </div>
      </div>
    </footer>
  );
}
