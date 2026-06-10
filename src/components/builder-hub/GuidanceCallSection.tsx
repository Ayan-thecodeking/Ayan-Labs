import { Calendar } from "lucide-react";

export function GuidanceCallSection() {
  return (
    <section className="py-24 border-t border-[rgba(255,255,255,0.06)] bg-[#0A0A0A]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-sans font-bold text-3xl md:text-4xl text-white tracking-tight mb-6">
          Need Help Building?
        </h2>
        <p className="text-secondary text-[16px] font-inter leading-relaxed max-w-2xl mx-auto mb-10">
          Whether you're validating an idea, planning an MVP, building an AI product, improving your architecture, or figuring out your next step, book a free 15-minute guidance session.
        </p>
        <a 
          href="https://cal.com/ayangupta01"
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black hover:scale-105 text-[15px] font-bold rounded-xl transition-all"
        >
          <Calendar size={18} />
          Book Free 15-Min Call
        </a>
      </div>
    </section>
  );
}
