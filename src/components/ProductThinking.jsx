import { Eye, ShieldCheck, Zap, Smartphone, Layers } from 'lucide-react';
import DepthCard from './ui/DepthCard';

export default function ProductThinking() {
  const pillars = [
    { 
      num: "I", 
      title: "COGNITIVE CLARITY", 
      desc: "Interfaces that communicate purpose instantly. Clear visual hierarchy that guides user intent within sub-second thresholds.", 
      icon: <Eye size={17} className="text-[var(--color-gold)]" /> 
    },
    { 
      num: "II", 
      title: "ACCESSIBILITY & SEMANTICS", 
      desc: "Full keyboard navigability, WCAG contrast compliance, screen-reader semantic landmarks, and motion reduction support.", 
      icon: <ShieldCheck size={17} className="text-[var(--color-gold)]" /> 
    },
    { 
      num: "III", 
      title: "RUNTIME PERFORMANCE", 
      desc: "Sub-100ms interactions, code splitting, zero layout thrashing, and hardware-accelerated 60fps canvas compositing.", 
      icon: <Zap size={17} className="text-[var(--color-gold)]" /> 
    },
    { 
      num: "IV", 
      title: "RESPONSIVE FLUIDITY", 
      desc: "Ergonomic viewport adaptations tailored specifically for touch gestures, varying screen ratios, and modern devices.", 
      icon: <Smartphone size={17} className="text-[var(--color-gold)]" /> 
    },
    { 
      num: "V", 
      title: "ARCHITECTURAL RIGOR", 
      desc: "Strict type safety, decoupled state management, reusable design tokens, and robust API data contracts.", 
      icon: <Layers size={17} className="text-[var(--color-gold)]" /> 
    }
  ];

  return (
    <section 
      aria-label="Design and Engineering Philosophy"
      className="relative w-full flex flex-col justify-center px-6 sm:px-16 lg:px-28 py-16 select-none overflow-hidden"
    >
      <div className="max-w-3xl w-full ml-auto relative z-10">
        <DepthCard maxRotation={7} glareOpacity={0.25} className="w-full">
          <div className="p-7 sm:p-10 flex flex-col justify-between">
            <div className="flex items-center space-x-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]" />
              <span className="eyebrow text-[10px]">ENGINEERING ETHOS</span>
            </div>

            <h2 className="heading-lg text-[var(--color-parchment)] mb-3">
              HOW I THINK ABOUT SYSTEMS
            </h2>

            <div className="p-4 bg-[var(--color-obsidian)]/80 border-l-2 border-[var(--color-gold)] rounded-r-xs mb-6 shadow-inner">
              <p className="body-md text-[var(--color-parchment)]/90 italic text-sm leading-relaxed">
                "I don't treat visual design and systems engineering as disconnected layers. The interface must communicate clearly, feel effortless to navigate, and remain rock-solid underneath."
              </p>
            </div>

            <div className="space-y-3">
              {pillars.map((p, idx) => (
                <div 
                  key={idx} 
                  className="p-3.5 bg-[var(--color-obsidian)]/70 border border-[var(--color-border)] hover:border-[var(--color-gold)]/40 rounded-xs flex items-start space-x-3.5 transition-colors group"
                >
                  <div className="p-2 bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 rounded-xs flex-shrink-0 text-[var(--color-gold)]">
                    {p.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <h3 className="eyebrow text-[11px] text-[var(--color-parchment)] group-hover:text-[var(--color-gold)] transition-colors font-bold">
                        {p.title}
                      </h3>
                      <span className="technical-label text-[9px] text-[var(--color-text-muted)]">
                        PRINCIPLE // {p.num}
                      </span>
                    </div>
                    <p className="body-sm text-[var(--color-parchment)]/75 text-[11px] leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DepthCard>
      </div>
    </section>
  );
}
