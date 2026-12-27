import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronDown, Sparkles } from 'lucide-react';
import { experienceData, currentlyExploring } from '../data/experience';
import { RoyalChip, SectionHeader } from './ui/RoyalPrimitives';

export default function Experience() {
  const [expandedIdx, setExpandedIdx] = useState(0);
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });
  const spineScale = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-10 lg:pl-0 lg:pr-12 xl:pr-20 pt-44 sm:pt-48 pb-20 lg:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, transparent 44%, rgba(10,10,10,0.45) 60%, rgba(10,10,10,0.85) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.08) 0%, rgba(10,10,10,0.74) 28%, rgba(10,10,10,0.92) 52%, rgba(10,10,10,0.96) 100%)',
        }}
      />

      <div className="w-full lg:w-[50%] lg:max-w-[600px] xl:max-w-[640px] ml-auto relative z-10">
        <SectionHeader
          eyebrow="06 · Leadership & Engineering"
          title="Work &"
          accent="Experience"
          subtitle="My journey through full-stack product development, cybersecurity, applied AI & Web3."
          align="right"
          className="mb-14"
        />

        {/* Right-aligned Royal Vertical Timeline with Live Scroll-Driven Spine */}
        <div ref={timelineRef} className="relative border-r border-[var(--color-gold)]/18 pr-5 sm:pr-9 space-y-6">
          <motion.div
            style={{ scaleY: spineScale }}
            className="absolute top-0 right-0 translate-x-[1px] origin-top w-[2px] h-full bg-gradient-to-b from-[var(--color-gold)] via-[var(--color-gold)]/85 to-[var(--color-burgundy-bright)] shadow-[0_0_12px_rgba(212,175,55,0.45)] pointer-events-none will-change-transform"
          />

          {experienceData.map((exp, idx) => {
            const isExpanded = expandedIdx === idx;
            const isCurrent = exp.status === 'CURRENTLY BUILDING';

            return (
              <motion.div
                key={`${exp.organization}-${exp.role}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.75, delay: idx * 0.06, ease: [0.22, 1, 0.3, 1] }}
                className="relative group"
              >
                {/* Timeline Gold Medallion Node */}
                <div
                  className={`absolute -right-[29px] sm:-right-[45px] top-6 w-4 h-4 rounded-full border bg-[var(--color-obsidian)] flex items-center justify-center transition-transform duration-300 group-hover:scale-125 ${
                    isCurrent
                      ? 'border-[var(--color-gold)] shadow-[0_0_16px_rgba(212,175,55,0.65)]'
                      : 'border-[var(--color-gold)]/65 shadow-[0_0_10px_rgba(212,175,55,0.25)]'
                  }`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      isCurrent ? 'bg-[var(--color-gold)] animate-pulse' : 'bg-[var(--color-gold)]/85'
                    }`}
                  />
                </div>

                <div
                  className={`${
                    isCurrent
                      ? 'royal-card royal-card-elevated'
                      : 'rounded-md border border-white/10 bg-[#0D0A0B]/82 backdrop-blur-xl hover:border-[var(--color-gold)]/45 transition-colors duration-400'
                  } p-5 sm:p-6 relative`}
                >

                  {/* Top Meta Row */}
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-sans tracking-wider uppercase text-[var(--color-gold)]">
                          <Briefcase size={12} />
                          <span>{exp.organization}</span>
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] font-mono tracking-wider uppercase border ${
                            isCurrent
                              ? 'bg-[var(--color-burgundy)]/80 border-[var(--color-gold)] text-[var(--color-parchment)]'
                              : 'bg-[var(--color-obsidian)]/80 border-[var(--color-gold)]/25 text-[var(--color-stone)]'
                          }`}
                        >
                          {exp.status}
                        </span>
                      </div>

                      <h3 className="font-sans text-base sm:text-lg font-semibold tracking-[-0.015em] text-[var(--color-parchment)] group-hover:text-[var(--color-parchment-light)] transition-colors">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 flex-shrink-0">
                      <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-sm bg-[var(--color-obsidian)]/85 border border-[var(--color-gold)]/25 text-[10px] font-mono text-[var(--color-parchment)]/90 tracking-wider whitespace-nowrap">
                        <Calendar size={11} className="text-[var(--color-gold)]" />
                        <span>{exp.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-sans text-[var(--color-stone)] whitespace-nowrap">
                        <MapPin size={11} className="text-[var(--color-gold)]/75" />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  <p className="body-sm text-[var(--color-stone)] mb-4">
                    {exp.desc}
                  </p>

                  {/* Expandable Highlights */}
                  {exp.highlights?.length > 0 && (
                    <div className="mb-4">
                      <button
                        type="button"
                        onClick={() => setExpandedIdx(isExpanded ? -1 : idx)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-[0.18em] uppercase text-[var(--color-gold)] hover:text-[var(--color-gold-hover)] transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Key Impact' : 'View Key Impact'}</span>
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-300 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.42, ease: [0.22, 1, 0.3, 1] }}
                            className="mt-3 space-y-1.5 overflow-hidden border-l border-[var(--color-gold)]/25 pl-3.5"
                          >
                            {exp.highlights.map((hl, hIdx) => (
                              <li
                                key={hIdx}
                                className="text-xs font-sans text-[var(--color-parchment)]/85 leading-relaxed"
                              >
                                {hl}
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  )}

                  {/* Tech Chips */}
                  {exp.tech?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--color-gold)]/12">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-sm bg-[var(--color-obsidian)]/80 border border-[var(--color-gold)]/18 text-[10px] font-mono text-[var(--color-stone)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Currently Exploring Focus Bar */}
        <div className="mt-10 rounded-md border border-[var(--color-gold)]/22 bg-[#0D0A0B]/82 backdrop-blur-xl p-5 relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-[var(--color-gold)] flex-shrink-0">
            <Sparkles size={13} />
            <span>Currently Exploring</span>
          </div>
          <div className="flex flex-wrap justify-start sm:justify-end gap-2">
            {currentlyExploring.map((topic) => (
              <RoyalChip key={topic} label={topic} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
