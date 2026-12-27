import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { CornerBrackets, RoyalButton } from './ui/RoyalPrimitives';
import TechLogo from './ui/TechLogos';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const hasLive = project?.live && project.live !== '#';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} Project Showcase`}
          className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-end justify-center pt-6 sm:pt-10"
          onClick={onClose}
        >
          {/* Slide-Up Full-Width Cinematic Sheet (Exact Match to Reference Sheet) */}
          <motion.div
            data-lenis-prevent
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full overflow-y-auto rounded-t-2xl bg-[#0A0A0A] border-t border-[var(--color-gold)]/55 shadow-[0_-25px_90px_rgba(0,0,0,0.95)] will-change-transform"
          >
            {/* Top Full-Bleed Visual Hero Banner */}
            <div className="relative w-full h-[52vh] sm:h-[64vh] overflow-hidden">
              <img
                src={project.coverImage}
                alt={project.title}
                className={`absolute inset-0 w-full h-full object-cover ${
                  project.id === 'ojas-raksha' ||
                  project.id === 'klef-ieee' ||
                  project.id === 'aicsdf-2026'
                    ? 'object-top'
                    : 'object-center'
                }`}
              />

              {/* Moody Dark Vignette & Bottom Blend into Sheet Body */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/35 to-black/30"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent"
              />

              {/* Top Controls Bar inside Sheet */}
              <div className="relative z-20 flex items-center justify-between px-6 sm:px-12 pt-5 sm:pt-7">
                <span className="px-3 py-1 rounded-sm bg-black/65 backdrop-blur-md border border-[var(--color-gold)]/35 text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[var(--color-gold)]">
                  {project.category}
                </span>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-black/75 backdrop-blur-md border border-[var(--color-gold)]/40 text-xs font-sans font-semibold tracking-[0.18em] uppercase text-[var(--color-parchment)] hover:bg-[var(--color-gold)] hover:text-[var(--color-obsidian)] transition-colors cursor-pointer"
                  aria-label="Close Project Showcase"
                >
                  <span>Close</span>
                  <X size={14} />
                </button>
              </div>

              {/* Signature Left Action Trigger (Matches "▪ WATCH" in Reference) */}
              <div className="absolute left-6 sm:left-12 top-1/2 -translate-y-1/2 z-20">
                <a
                  href={hasLive ? project.live : project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 cursor-pointer"
                >
                  <span className="w-2.5 h-3.5 rounded-[2px] bg-[var(--color-parchment-light)] group-hover:bg-[var(--color-gold)] transition-colors shadow-[0_0_12px_rgba(246,231,193,0.6)]" />
                  <span className="font-display text-2xl sm:text-4xl text-[#E8B154] group-hover:text-[var(--color-parchment-light)] tracking-[-0.02em] uppercase transition-colors drop-shadow-[0_6px_20px_rgba(0,0,0,0.85)]">
                    {hasLive ? 'LAUNCH LIVE' : 'VIEW SOURCE'}
                  </span>
                </a>
              </div>

              {/* Bottom Hero Title & Role */}
              <div className="absolute bottom-6 sm:bottom-10 inset-x-6 sm:inset-x-12 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="block text-xs sm:text-sm font-sans font-semibold tracking-[0.22em] uppercase text-[var(--color-gold)] mb-2">
                    {project.role}
                  </span>
                  <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[var(--color-parchment-light)] leading-[0.94] tracking-[-0.025em] uppercase">
                    {project.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base font-sans text-[var(--color-stone)] max-w-md sm:text-right">
                  {project.subtitle}
                </p>
              </div>
            </div>

            {/* Sheet Editorial Details Content */}
            <div className="max-w-6xl mx-auto px-6 sm:px-12 py-10 sm:py-14 space-y-10">
              {/* Overview */}
              <p className="text-base sm:text-xl font-sans text-[var(--color-parchment)]/90 leading-relaxed max-w-4xl">
                {project.desc}
              </p>

              {/* Challenge & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="royal-card relative p-6 sm:p-7 rounded-sm">
                  <CornerBrackets variant="architectural" size={12} inset={7} hoverExpand={false} />
                  <span className="eyebrow block mb-2.5">The Challenge</span>
                  <p className="body-md text-[var(--color-stone)]">{project.problem}</p>
                </div>

                <div className="royal-card royal-card-elevated relative p-6 sm:p-7 rounded-sm">
                  <CornerBrackets variant="architectural" size={12} inset={7} hoverExpand={false} />
                  <span className="eyebrow block mb-2.5">Architected Solution</span>
                  <p className="body-md text-[var(--color-parchment)]/90">{project.solution}</p>
                </div>
              </div>

              {/* System Architecture Flow */}
              {project.architectureDiagram?.steps && (
                <div className="royal-card relative p-6 sm:p-8 rounded-sm">
                  <CornerBrackets variant="filigree" size={16} inset={8} hoverExpand={false} />
                  <div className="flex items-center gap-2 mb-5">
                    <Layers size={15} className="text-[var(--color-gold)]" />
                    <span className="eyebrow">System Architecture Flow</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {project.architectureDiagram.steps.map((step, idx) => (
                      <div key={step.label} className="flex items-center gap-3">
                        <div className="px-4 py-3 rounded-sm border border-[var(--color-gold)]/30 bg-[var(--color-burgundy-deep)]/40">
                          <div className="text-sm font-sans font-semibold text-[var(--color-parchment)]">
                            {step.label}
                          </div>
                          <div className="text-xs font-sans text-[var(--color-gold)]/85">
                            {step.sub}
                          </div>
                        </div>
                        {idx < project.architectureDiagram.steps.length - 1 && (
                          <ArrowRight size={15} className="text-[var(--color-gold)]/70 flex-shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Research Foundation & Experiment Conditions (e.g., Verdict) */}
              {project.researchMeta && (
                <div className="royal-card relative p-6 sm:p-8 rounded-sm space-y-6">
                  <CornerBrackets variant="architectural" size={12} inset={7} hoverExpand={false} />
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div className="max-w-3xl">
                      <span className="eyebrow block mb-2">Research Foundation &amp; Goal</span>
                      <p className="text-sm sm:text-base font-sans text-[var(--color-parchment)] leading-relaxed mb-2">
                        {project.researchMeta.paper}
                      </p>
                      <p className="text-xs sm:text-sm font-sans text-[var(--color-stone)] leading-relaxed">
                        {project.researchMeta.goal}
                      </p>
                    </div>
                    {project.researchMeta.dataset && (
                      <span className="self-start px-3 py-1 rounded-full border border-[var(--color-gold)]/35 bg-black/55 text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[var(--color-gold)] whitespace-nowrap">
                        Dataset: {project.researchMeta.dataset}
                      </span>
                    )}
                  </div>

                  {project.researchMeta.conditions?.length > 0 && (
                    <div>
                      <span className="eyebrow block mb-3">Experiment Conditions</span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {project.researchMeta.conditions.map((cond, idx) => (
                          <div
                            key={cond.name}
                            className="p-4 rounded-sm border border-[var(--color-gold)]/22 bg-[#120C0E]/80"
                          >
                            <div className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[var(--color-gold)] mb-1">
                              Condition 0{idx + 1}
                            </div>
                            <div className="text-sm font-sans font-semibold text-[var(--color-parchment)] mb-1">
                              {cond.name}
                            </div>
                            <div className="text-xs font-sans text-[var(--color-stone)]">
                              {cond.desc}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Quantitative Benchmark Tables */}
              {project.benchmarks?.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {project.benchmarks.map((table) => (
                    <div
                      key={table.title}
                      className="royal-card relative p-6 sm:p-7 rounded-sm overflow-x-auto"
                    >
                      <CornerBrackets variant="architectural" size={12} inset={7} hoverExpand={false} />
                      <span className="eyebrow block mb-4">{table.title}</span>
                      <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
                        <thead>
                          <tr className="border-b border-[var(--color-gold)]/25 text-[11px] tracking-[0.14em] uppercase text-[var(--color-gold)]">
                            {table.headers.map((header) => (
                              <th key={header} className="py-2.5 pr-3 font-semibold whitespace-nowrap">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/8">
                          {table.rows.map((row, rIdx) => {
                            const isBest = table.highlightRow === rIdx;
                            return (
                              <tr
                                key={row[0]}
                                className={
                                  isBest
                                    ? 'bg-[var(--color-burgundy)]/35 text-[var(--color-parchment-light)] font-semibold'
                                    : 'text-[var(--color-stone)]'
                                }
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={`${row[0]}-${cIdx}`}
                                    className={`py-2.5 pr-3 whitespace-nowrap ${
                                      cIdx === 0 && isBest
                                        ? 'text-[var(--color-gold)]'
                                        : cIdx === 0
                                          ? 'text-[var(--color-parchment)]'
                                          : ''
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              )}

              {/* Engineering Highlights + Tech Stack */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
                {project.engineeringHighlights?.length > 0 && (
                  <div className="lg:col-span-2">
                    <span className="eyebrow block mb-4">Engineering Highlights</span>
                    <ul className="space-y-3">
                      {project.engineeringHighlights.map((hl, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm sm:text-base font-sans text-[var(--color-stone)] leading-relaxed"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-[var(--color-gold)] flex-shrink-0 mt-1"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <span className="eyebrow block mb-4">Technologies</span>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="group/tech inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#120D0E] border border-[var(--color-gold)]/28 text-xs font-sans font-medium tracking-wide text-[var(--color-parchment)]"
                      >
                        <TechLogo id={t} className="w-3.5 h-3.5" />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {project.github && project.github !== '#' && (
                      <RoyalButton
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        showArrow
                      >
                        {project.github === 'https://github.com/pmanojsai'
                          ? 'GitHub Profile'
                          : 'Source Code'}
                      </RoyalButton>
                    )}

                    {hasLive && (
                      <RoyalButton
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                      >
                        <span className="inline-flex items-center gap-2">
                          <span>Launch Live</span>
                          <ExternalLink size={13} className="text-[var(--color-gold)]" />
                        </span>
                      </RoyalButton>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
